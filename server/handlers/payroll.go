package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"teach/dto/payroll"
	"teach/models"
	"teach/repositories"
)

type PayrollHandler struct {
	repo repositories.PayrollRepository
}

func NewPayrollHandler(repo repositories.PayrollRepository) *PayrollHandler {
	return &PayrollHandler{repo: repo}
}

func (h *PayrollHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	prefix := "/api/payroll/"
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

func (h *PayrollHandler) list(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	var teacherIDPtr *uint
	var yearPtr *int
	var monthPtr *int
	if t := q.Get("teacher_id"); t != "" {
		if v, err := strconv.ParseUint(t, 10, 64); err == nil {
			val := uint(v)
			teacherIDPtr = &val
		}
	}
	if y := q.Get("year"); y != "" {
		if v, err := strconv.Atoi(y); err == nil {
			yearPtr = &v
		}
	}
	if m := q.Get("month"); m != "" {
		if v, err := strconv.Atoi(m); err == nil {
			monthPtr = &v
		}
	}
	items, err := h.repo.ListFiltered(teacherIDPtr, yearPtr, monthPtr)
	if err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(items)
}

func (h *PayrollHandler) get(w http.ResponseWriter, r *http.Request, id uint) {
	item, err := h.repo.GetByID(id)
	if err != nil || item == nil {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(item)
}

func (h *PayrollHandler) create(w http.ResponseWriter, r *http.Request) {
	var req payroll.GeneratePayrollRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	item := models.Payroll{
		TeacherID:     req.TeacherID,
		Month:         req.Month,
		Year:          req.Year,
		BasicSalary:   req.BasicSalary,
		Allowance:     req.Allowance,
		Sertification: req.Sertification,
		Total:         req.BasicSalary + req.Allowance + req.Sertification,
	}
	if err := h.repo.Create(&item); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(item)
}

func (h *PayrollHandler) update(w http.ResponseWriter, r *http.Request, id uint) {
	curr, err := h.repo.GetByID(id)
	if err != nil || curr == nil {
		http.NotFound(w, r)
		return
	}
	var req payroll.UpdatePayrollRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	curr.Allowance = req.Allowance
	curr.Tax = req.Tax
	curr.Bonus = req.Bonus
	curr.Deduction = req.Deduction
	curr.Total = curr.BasicSalary + curr.Allowance + curr.Sertification + curr.Bonus - curr.Tax - curr.Deduction
	curr.PaymentDate = req.PaymentDate
	curr.Status = req.Status
	if err := h.repo.Update(curr); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(curr)
}

func (h *PayrollHandler) delete(w http.ResponseWriter, r *http.Request, id uint) {
	if err := h.repo.Delete(id); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}
