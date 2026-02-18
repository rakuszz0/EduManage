package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"teach/dto/performance"
	"teach/models"
	"teach/repositories"
)

type PerformanceHandler struct {
	repo repositories.PerformanceRepository
}

func NewPerformanceHandler(repo repositories.PerformanceRepository) *PerformanceHandler {
	return &PerformanceHandler{repo: repo}
}

func (h *PerformanceHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	prefix := "/api/performance/"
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

func (h *PerformanceHandler) list(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	var teacherIDPtr *uint
	var yearPtr *string
	var monthPtr *string
	if t := q.Get("teacher_id"); t != "" {
		if v, err := strconv.ParseUint(t, 10, 64); err == nil {
			val := uint(v)
			teacherIDPtr = &val
		}
	}
	if y := q.Get("year"); y != "" {
		yearPtr = &y
	}
	if m := q.Get("month"); m != "" {
		monthPtr = &m
	}
	items, err := h.repo.ListFiltered(teacherIDPtr, yearPtr, monthPtr)
	if err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toPerformanceResponses(items))
}

func (h *PerformanceHandler) get(w http.ResponseWriter, r *http.Request, id uint) {
	item, err := h.repo.GetByID(id)
	if err != nil || item == nil {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toPerformanceResponse(*item))
}

func (h *PerformanceHandler) create(w http.ResponseWriter, r *http.Request) {
	var req performance.CreatePerformanceRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	item := models.Performance{
		TeacherID:    req.TeacherID,
		Year:         req.Year,
		Month:        req.Month,
		Attendance:   req.Attendance,
		TeachingLoad: req.TeachingLoad,
		Score:        req.Score,
		Notes:        req.Notes,
	}
	if err := h.repo.Create(&item); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toPerformanceResponse(item))
}

func (h *PerformanceHandler) update(w http.ResponseWriter, r *http.Request, id uint) {
	curr, err := h.repo.GetByID(id)
	if err != nil || curr == nil {
		http.NotFound(w, r)
		return
	}
	var req performance.UpdatePerformanceRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	if req.Attendance != 0 {
		curr.Attendance = req.Attendance
	}
	if req.TeachingLoad != 0 {
		curr.TeachingLoad = req.TeachingLoad
	}
	if req.Score != 0 {
		curr.Score = req.Score
	}
	if req.Notes != "" {
		curr.Notes = req.Notes
	}
	if err := h.repo.Update(curr); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toPerformanceResponse(*curr))
}

func (h *PerformanceHandler) delete(w http.ResponseWriter, r *http.Request, id uint) {
	if err := h.repo.Delete(id); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func toPerformanceResponse(m models.Performance) performance.PerformanceResponse {
	return performance.PerformanceResponse{
		ID:           m.ID,
		Period:       m.Month + " " + m.Year,
		Year:         m.Year,
		Month:        m.Month,
		Attendance:   m.Attendance,
		TeachingLoad: m.TeachingLoad,
		Score:        m.Score,
		Grade:        scoreToGrade(m.Score),
		Notes:        m.Notes,
		TeacherID:    m.TeacherID,
	}
}

func toPerformanceResponses(items []models.Performance) []performance.PerformanceResponse {
	out := make([]performance.PerformanceResponse, 0, len(items))
	for _, it := range items {
		out = append(out, toPerformanceResponse(it))
	}
	return out
}

func scoreToGrade(score int) string {
	switch {
	case score >= 85:
		return "A"
	case score >= 70:
		return "B"
	case score >= 55:
		return "C"
	case score >= 40:
		return "D"
	default:
		return "E"
	}
}
