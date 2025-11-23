package training

type CreateTrainingRequest struct {
	TeacherID      uint   `json:"teacher_id" binding:"required"`
	Title          string `json:"title" binding:"required,min=5,max=100"`
	Organizer      string `json:"organizer" binding:"required,max=100"`
	StartDate      string `json:"start_date" binding:"required,datetime=2006-01-02"` // YYYY-MM-DD
	EndDate        string `json:"end_date" binding:"required,datetime=2006-01-02"`
	Hours          int    `json:"hours" binding:"required,min=1"`
	CertificateURL string `json:"certificate_url" binding:"omitempty,url"`
	Notes          string `json:"notes" binding:"max=500"`
}

type UpdateTrainingRequest struct {
	Title          string `json:"title" binding:"omitempty,min=5,max=100"`
	Organizer      string `json:"organizer" binding:"max=100"`
	StartDate      string `json:"start_date" binding:"omitempty,datetime=2006-01-02"`
	EndDate        string `json:"end_date" binding:"omitempty,datetime=2006-01-02"`
	Hours          int    `json:"hours" binding:"omitempty,min=1"`
	CertificateURL string `json:"certificate_url" binding:"omitempty,url"`
	Notes          string `json:"notes" binding:"max=500"`
}

type TrainingPeriodRequest struct {
	Year  int `json:"year" binding:"required,min=2000"`
	Month int `json:"month" binding:"omitempty,min=1,max=12"` // Optional month filter
}
