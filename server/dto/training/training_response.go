package training

type TrainingResponse struct {
	ID             uint   `json:"id"`
	Title          string `json:"title"`
	Organizer      string `json:"organizer"`
	Period         string `json:"period"`   // "15-20 Jan 2023"
	Duration       string `json:"duration"` // "5 days"
	Hours          int    `json:"hours"`
	CertificateURL string `json:"certificate_url,omitempty"`
	Status         string `json:"status"` // "upcoming", "ongoing", "completed"
	TeacherID      uint   `json:"teacher_id"`
	TeacherName    string `json:"teacher_name,omitempty"`
}

type TrainingSummaryResponse struct {
	TotalTrainings int `json:"total_trainings"`
	Completed      int `json:"completed"`
	Certified      int `json:"certified"` // With certificate
	TotalHours     int `json:"total_hours"`
	Upcoming       int `json:"upcoming"`
}

type TeacherTrainingResponse struct {
	TrainingResponse
	Notes string `json:"notes,omitempty"`
}
