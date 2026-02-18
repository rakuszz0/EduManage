package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"teach/dto/schedule"
	"teach/models"
	"teach/repositories"
)

type ScheduleHandler struct {
	repo repositories.ScheduleRepository
}

func NewScheduleHandler(repo repositories.ScheduleRepository) *ScheduleHandler {
	return &ScheduleHandler{repo: repo}
}

func (h *ScheduleHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	prefix := "/api/schedule/"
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

func (h *ScheduleHandler) list(w http.ResponseWriter, r *http.Request) {
	items, err := h.repo.GetAll()
	if err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toScheduleResponses(items))
}

func (h *ScheduleHandler) get(w http.ResponseWriter, r *http.Request, id uint) {
	item, err := h.repo.GetByID(id)
	if err != nil || item == nil {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toScheduleResponse(*item))
}

func (h *ScheduleHandler) create(w http.ResponseWriter, r *http.Request) {
	var req schedule.CreateScheduleRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	item := models.Schedule{
		TeacherID:    req.TeacherID,
		Day:          req.Day,
		StartTime:    req.StartTime,
		EndTime:      req.EndTime,
		Subject:      req.Subject,
		Class:        req.Class,
		Room:         req.Room,
		AcademicYear: req.AcademicYear,
	}
	if err := h.repo.Create(&item); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toScheduleResponse(item))
}

func (h *ScheduleHandler) update(w http.ResponseWriter, r *http.Request, id uint) {
	curr, err := h.repo.GetByID(id)
	if err != nil || curr == nil {
		http.NotFound(w, r)
		return
	}
	var req schedule.UpdateScheduleRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	if req.Day != "" {
		curr.Day = req.Day
	}
	if req.StartTime != "" {
		curr.StartTime = req.StartTime
	}
	if req.EndTime != "" {
		curr.EndTime = req.EndTime
	}
	if req.Subject != "" {
		curr.Subject = req.Subject
	}
	if req.Room != "" {
		curr.Room = req.Room
	}
	if err := h.repo.Update(curr); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toScheduleResponse(*curr))
}

func (h *ScheduleHandler) delete(w http.ResponseWriter, r *http.Request, id uint) {
	if err := h.repo.Delete(id); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func toScheduleResponse(m models.Schedule) schedule.ScheduleResponse {
	return schedule.ScheduleResponse{
		ID:           m.ID,
		Day:          m.Day,
		TimeRange:    m.StartTime + " - " + m.EndTime,
		Subject:      m.Subject,
		Class:        m.Class,
		Room:         m.Room,
		AcademicYear: m.AcademicYear,
		TeacherID:    m.TeacherID,
	}
}

func toScheduleResponses(items []models.Schedule) []schedule.ScheduleResponse {
	out := make([]schedule.ScheduleResponse, 0, len(items))
	for _, it := range items {
		out = append(out, toScheduleResponse(it))
	}
	return out
}
