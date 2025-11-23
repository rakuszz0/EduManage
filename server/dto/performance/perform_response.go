package performance

type PerformanceResponse struct {
	ID           uint   `json:"id"`
	Period       string `json:"period"` // Format: "January 2023"
	Year         string `json:"year"`
	Month        string `json:"month"`
	Attendance   int    `json:"attendance"`
	TeachingLoad int    `json:"teaching_load"`
	Score        int    `json:"score"`
	Grade        string `json:"grade"` // Calculated field
	Notes        string `json:"notes"`
	TeacherID    uint   `json:"teacher_id"`
	TeacherName  string `json:"teacher_name,omitempty"`
}

type PerformanceSummaryResponse struct {
	TeacherID         uint           `json:"teacher_id"`
	TeacherName       string         `json:"teacher_name"`
	AverageScore      float64        `json:"average_score"`
	TotalTeachingLoad int            `json:"total_teaching_load"`
	AttendanceRate    float64        `json:"attendance_rate"` // Percentage
	PerformanceTrend  []MonthlyTrend `json:"performance_trend"`
}

type MonthlyTrend struct {
	Period string `json:"period"`
	Score  int    `json:"score"`
	Load   int    `json:"teaching_load"`
}
