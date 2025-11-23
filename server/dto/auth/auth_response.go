package auth

type UserResponse struct {
	ID       uint   `json:"id"`
	Username string `json:"username"`
	Role     string `json:"role"`
	Token    string `json:"token,omitempty"`
}

type LoginResponse struct {
	UserResponse
	Token string `json:"token"`
}
