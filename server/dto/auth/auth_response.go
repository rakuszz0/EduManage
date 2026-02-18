package auth

type UserResponse struct {
	ID       uint   `json:"id"`
	Username string `json:"username"`
	Email    string `json:"email"`
	Name     string `json:"name"`
	Role     string `json:"role"`
	Token    string `json:"token,omitempty"`
}

type LoginResponse struct {
	UserResponse
	Token string `json:"token"`
}
