package schedule

type CreateScheduleRequest struct {
	TeacherID    uint   `json:"teacher_id" binding:"required"`
	Day          string `json:"day" binding:"required,oneof=Monday Tuesday Wednesday Thursday Friday Saturday Sunday"`
	StartTime    string `json:"start_time" binding:"required,timeformat=15:04"` // Format: "HH:MM"
	EndTime      string `json:"end_time" binding:"required,timeformat=15:04"`
	Subject      string `json:"subject" binding:"required,max=100"`
	Class        string `json:"class" binding:"required,max=20"` // e.g., "10 IPA 1"
	Room         string `json:"room" binding:"required,max=10"`
	AcademicYear string `json:"academic_year" binding:"required,yearformat"` // e.g., "2023/2024"
}

type UpdateScheduleRequest struct {
	Day       string `json:"day" binding:"omitempty,oneof=Monday Tuesday Wednesday Thursday Friday Saturday Sunday"`
	StartTime string `json:"start_time" binding:"omitempty,timeformat=15:04"`
	EndTime   string `json:"end_time" binding:"omitempty,timeformat=15:04"`
	Subject   string `json:"subject" binding:"omitempty,max=100"`
	Room      string `json:"room" binding:"omitempty,max=10"`
}
