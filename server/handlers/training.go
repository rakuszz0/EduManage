package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"teach/dto/training"
	"teach/models"
	"teach/repositories"
)

type TrainingHandler struct {
	repo repositories.TrainingRepository
}

func NewTrainingHandler(repo repositories.TrainingRepository) *TrainingHandler {
	return &TrainingHandler{repo: repo}
}

func (h *TrainingHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	prefix := "/api/training/"
	path := strings.TrimPrefix(r.URL.Path, prefix)
	if path == "" || path == "/" {
		if r.Method == http.MethodGet {
			h.list(w, r)
			return
		}
		if r.Method == http.MethodPost {
			h.create(w, r)
			return
		}
		http.NotFound(w, r)
		return
	}
	parts := strings.Split(strings.Trim(path, "/"), "/")
	id64, _ := strconv.ParseUint(parts[0], 10, 64)
	id := uint(id64)
	if r.Method == http.MethodGet {
		h.get(w, r, id)
		return
	}
	if r.Method == http.MethodPut {
		h.update(w, r, id)
		return
	}
	if r.Method == http.MethodDelete {
		h.delete(w, r, id)
		return
	}
	http.NotFound(w, r)
}

func (h *TrainingHandler) list(w http.ResponseWriter, r *http.Request) {
	items, err := h.repo.GetAllTrainings()
	if err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toTrainingResponses(items))
}

func (h *TrainingHandler) get(w http.ResponseWriter, r *http.Request, id uint) {
	item, err := h.repo.GetByID(id)
	if err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	if item == nil {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toTrainingResponse(*item))
}

func (h *TrainingHandler) create(w http.ResponseWriter, r *http.Request) {
	var req training.CreateTrainingRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	item := models.Training{
		TeacherID:      req.TeacherID,
		Title:          req.Title,
		Organizer:      req.Organizer,
		StartDate:      req.StartDate,
		EndDate:        req.EndDate,
		Hours:          req.Hours,
		CertificateURL: req.CertificateURL,
		Notes:          req.Notes,
	}
	if err := h.repo.CreateTraining(&item); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toTrainingResponse(item))
}

func (h *TrainingHandler) update(w http.ResponseWriter, r *http.Request, id uint) {
	curr, err := h.repo.GetByID(id)
	if err != nil || curr == nil {
		http.NotFound(w, r)
		return
	}
	var req training.UpdateTrainingRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	if req.Title != "" {
		curr.Title = req.Title
	}
	if req.Organizer != "" {
		curr.Organizer = req.Organizer
	}
	if req.StartDate != "" {
		curr.StartDate = req.StartDate
	}
	if req.EndDate != "" {
		curr.EndDate = req.EndDate
	}
	if req.Hours != 0 {
		curr.Hours = req.Hours
	}
	if req.CertificateURL != "" {
		curr.CertificateURL = req.CertificateURL
	}
	if req.Notes != "" {
		curr.Notes = req.Notes
	}
	if err := h.repo.Update(curr); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toTrainingResponse(*curr))
}

func (h *TrainingHandler) delete(w http.ResponseWriter, r *http.Request, id uint) {
	if err := h.repo.Delete(id); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func toTrainingResponse(m models.Training) training.TrainingResponse {
	return training.TrainingResponse{
		ID:             m.ID,
		Title:          m.Title,
		Organizer:      m.Organizer,
		Period:         fmt.Sprintf("%s - %s", m.StartDate, m.EndDate),
		Hours:          m.Hours,
		CertificateURL: m.CertificateURL,
		TeacherID:      m.TeacherID,
	}
}

func toTrainingResponses(items []models.Training) []training.TrainingResponse {
	out := make([]training.TrainingResponse, 0, len(items))
	for _, it := range items {
		out = append(out, toTrainingResponse(it))
	}
	return out
}
