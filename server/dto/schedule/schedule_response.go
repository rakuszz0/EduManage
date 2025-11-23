package schedule

type ScheduleResponse struct {
	ID           uint   `json:"id"`
	Day          string `json:"day"`
	TimeRange    string `json:"time_range"` // Format: "08:00 - 09:30"
	Subject      string `json:"subject"`
	Class        string `json:"class"`
	Room         string `json:"room"`
	AcademicYear string `json:"academic_year"`
	TeacherID    uint   `json:"teacher_id"`
	TeacherName  string `json:"teacher_name,omitempty"`
}

type ScheduleDetailResponse struct {
	ScheduleResponse
	TotalSessions int `json:"total_sessions"` // Calculated field
}

// For bulk operations
type WeeklyScheduleResponse struct {
	Day       string             `json:"day"`
	Schedules []ScheduleResponse `json:"schedules"`
}
