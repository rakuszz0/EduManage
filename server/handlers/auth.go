package handlers

import (
	"encoding/json"
	"net/http"
	"strings"
	"teach/dto/auth"
	"teach/models"
	"teach/pkg/bcrypt"
	"teach/pkg/jwt"
	"teach/repositories"
)

type AuthHandler struct {
	Repo repositories.AuthRepository
}

func NewAuthHandler(repo repositories.AuthRepository) *AuthHandler {
	return &AuthHandler{Repo: repo}
}

func (h *AuthHandler) Register(w http.ResponseWriter, r *http.Request) {
	var req auth.RegisterRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	req.Email = strings.TrimSpace(req.Email)
	req.Username = strings.TrimSpace(req.Username)
	req.Name = strings.TrimSpace(req.Name)
	req.Password = strings.TrimSpace(req.Password)
	if req.Email == "" || req.Username == "" || req.Name == "" || len(req.Password) < 6 {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if _, err := h.Repo.GetUserByUsername(req.Username); err == nil {
		http.Error(w, "username already exists", http.StatusConflict)
		return
	}
	hashed, err := bcrypt.HashingPassword(req.Password)
	if err != nil {
		http.Error(w, "failed to hash password", http.StatusInternalServerError)
		return
	}
	user := models.User{
		Username: req.Username,
		Password: hashed,
		Role:     models.RoleTeacher,
	}
	if err := h.Repo.CreateUser(&user); err != nil {
		http.Error(w, "failed to create user", http.StatusInternalServerError)
		return
	}
	resp := auth.UserResponse{
		ID:       user.ID,
		Username: user.Username,
		Email:    req.Email,
		Name:     req.Name,
		Role:     string(user.Role),
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(resp)
}

func (h *AuthHandler) Login(w http.ResponseWriter, r *http.Request) {
	var req auth.LoginRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	req.Username = strings.TrimSpace(req.Username)
	req.Password = strings.TrimSpace(req.Password)
	if req.Username == "" || req.Password == "" {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	user, err := h.Repo.GetUserByUsername(req.Username)
	if err != nil || user == nil {
		http.Error(w, "invalid credentials", http.StatusUnauthorized)
		return
	}
	if ok := bcrypt.CheckPasswordHash(req.Password, user.Password); !ok {
		http.Error(w, "invalid credentials", http.StatusUnauthorized)
		return
	}
	claims := jwt.MapClaims{
		"user_id":  user.ID,
		"username": user.Username,
		"role":     string(user.Role),
	}
	token, err := jwt.GenerateToeken(claims)
	if err != nil {
		http.Error(w, "failed to generate token", http.StatusInternalServerError)
		return
	}
	resp := auth.LoginResponse{
		UserResponse: auth.UserResponse{
			ID:       user.ID,
			Username: user.Username,
			Role:     string(user.Role),
		},
		Token: token,
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(resp)
}

func (h *AuthHandler) Me(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	if !strings.HasPrefix(authHeader, "Bearer ") {
		http.Error(w, "unauthorized", http.StatusUnauthorized)
		return
	}
	tokenString := strings.TrimSpace(strings.TrimPrefix(authHeader, "Bearer"))
	claims, err := jwt.DecodeToken(tokenString)
	if err != nil {
		http.Error(w, "unauthorized", http.StatusUnauthorized)
		return
	}
	resp := auth.UserResponse{
		ID:       uint(claims["user_id"].(float64)),
		Username: claims["username"].(string),
		Role:     claims["role"].(string),
		Token:    tokenString,
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(resp)
}
