package performance

type CreatePerformanceRequest struct {
	TeacherID    uint   `json:"teacher_id" binding:"required"`
	Year         string `json:"year" binding:"required,yearformat"`
	Month        string `json:"month" binding:"required,monthformat"`
	Attendance   int    `json:"attendance" binding:"min=0,max=31"` // Assuming max 31 days/month
	TeachingLoad int    `json:"teaching_load" binding:"min=0"`     // Hours
	Score        int    `json:"score" binding:"min=0,max=100"`     // 0-100 scale
	Notes        string `json:"notes" binding:"max=500"`
}

type UpdatePerformanceRequest struct {
	Attendance   int    `json:"attendance" binding:"omitempty,min=0,max=31"`
	TeachingLoad int    `json:"teaching_load" binding:"omitempty,min=0"`
	Score        int    `json:"score" binding:"omitempty,min=0,max=100"`
	Notes        string `json:"notes" binding:"omitempty,max=500"`
}

type PerformancePeriodRequest struct {
	Year  string `json:"year" binding:"required,yearformat"`
	Month string `json:"month" binding:"required,monthformat"`
}
