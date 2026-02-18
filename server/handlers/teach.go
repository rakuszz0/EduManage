package handlers

import (
	"encoding/json"
	"net/http"
	"os"
	"strconv"
	"strings"
	"teach/dto/teach"
	"teach/models"
	"teach/repositories"
)

type TeachHandler struct {
	repo repositories.TeachRepository
}

func NewTeachHandler(repo repositories.TeachRepository) *TeachHandler {
	return &TeachHandler{repo: repo}
}

func (h *TeachHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	prefix := "/api/teach/"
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

func (h *TeachHandler) list(w http.ResponseWriter, r *http.Request) {
	items, err := h.repo.GetAllTeachers()
	if err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toTeacherResponses(items))
}

func (h *TeachHandler) get(w http.ResponseWriter, r *http.Request, id uint) {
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
	json.NewEncoder(w).Encode(toTeacherResponse(*item))
}

func (h *TeachHandler) create(w http.ResponseWriter, r *http.Request) {
	var req teach.CreateTeacherRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	item := models.Teacher{
		NIP:           req.NIP,
		Name:          req.Name,
		Gender:        req.Gender,
		BirthDate:     req.BirthDate,
		Address:       req.Address,
		Phone:         req.Phone,
		Email:         req.Email,
		Education:     req.Education,
		Subjects:      req.Subjects,
		JoinDate:      req.JoinDate,
		Status:        req.Status,
		Sertification: req.Sertification,
		BankAccount:   req.BankAccount,
		BankName:      req.BankName,
		AccountHolder: req.AccountHolder,
	}
	if err := h.repo.CreateTeach(&item); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toTeacherResponse(item))
}

func (h *TeachHandler) update(w http.ResponseWriter, r *http.Request, id uint) {
	curr, err := h.repo.GetByID(id)
	if err != nil || curr == nil {
		http.NotFound(w, r)
		return
	}
	var req teach.UpdateTeacherRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	if req.Name != "" {
		curr.Name = req.Name
	}
	if req.Gender != "" {
		curr.Gender = req.Gender
	}
	if req.BirthDate != "" {
		curr.BirthDate = req.BirthDate
	}
	if req.Address != "" {
		curr.Address = req.Address
	}
	if req.Phone != "" {
		curr.Phone = req.Phone
	}
	if req.Email != "" {
		curr.Email = req.Email
	}
	if req.Education != "" {
		curr.Education = req.Education
	}
	if req.Subjects != "" {
		curr.Subjects = req.Subjects
	}
	if req.Status != "" {
		curr.Status = req.Status
	}
	if req.Sertification != nil {
		curr.Sertification = *req.Sertification
	}
	if req.BankAccount != "" {
		curr.BankAccount = req.BankAccount
	}
	if req.BankName != "" {
		curr.BankName = req.BankName
	}
	if req.AccountHolder != "" {
		curr.AccountHolder = req.AccountHolder
	}
	if err := h.repo.Update(curr); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toTeacherResponse(*curr))
}

func (h *TeachHandler) delete(w http.ResponseWriter, r *http.Request, id uint) {
	if err := h.repo.Delete(id); err != nil {
		http.Error(w, "failed", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func toTeacherResponse(m models.Teacher) teach.TeacherResponse {
	return teach.TeacherResponse{
		ID:            m.ID,
		NIP:           m.NIP,
		Name:          m.Name,
		Gender:        m.Gender,
		BirthDate:     m.BirthDate,
		Email:         m.Email,
		Phone:         m.Phone,
		Subjects:      m.Subjects,
		Status:        m.Status,
		Sertification: m.Sertification,
		ProfileURL:    buildProfileURL(m.ProfilePicture),
	}
}

func toTeacherResponses(items []models.Teacher) []teach.TeacherResponse {
	out := make([]teach.TeacherResponse, 0, len(items))
	for _, it := range items {
		out = append(out, toTeacherResponse(it))
	}
	return out
}

func buildProfileURL(file string) string {
	if file == "" {
		return ""
	}
	base := os.Getenv("PATH_FILE")
	if base == "" {
		return file
	}
	if strings.HasSuffix(base, "/") {
		return base + file
	}
	return base + "/" + file
}
