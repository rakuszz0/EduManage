package teach

type TeacherResponse struct {
	ID            uint   `json:"id"`
	NIP           string `json:"nip"`
	Name          string `json:"name"`
	Gender        string `json:"gender"`
	BirthDate     string `json:"birth_date"`
	Email         string `json:"email"`
	Phone         string `json:"phone"`
	Subjects      string `json:"subjects"`
	Status        string `json:"status"`
	Sertification bool   `json:"sertification"`
	ProfileURL    string `json:"profile_picture_url"` // URL to CDN/storage
}

type TeacherDetailResponse struct {
	TeacherResponse
	Address           string          `json:"address"`
	Education         string          `json:"education"`
	JoinDate          string          `json:"join_date"`
	BankAccount       string          `json:"bank_account"`
	BankName          string          `json:"bank_name"`
	AccountHolder     string          `json:"account_holder"`
	Schedules         []ScheduleBrief `json:"schedules,omitempty"`
	Performances      []Performance   `json:"performances,omitempty"`
	LastPayroll       *PayrollBrief   `json:"last_payroll,omitempty"`
	UpcomingTrainings []TrainingBrief `json:"upcoming_trainings,omitempty"`
}

// Supporting nested DTOs
type ScheduleBrief struct {
	ID      uint   `json:"id"`
	Day     string `json:"day"`
	Time    string `json:"time"` // "08:00-09:30"
	Subject string `json:"subject"`
	Class   string `json:"class"`
}

type Performance struct {
	Period string `json:"period"` // "January 2023"
	Score  int    `json:"score"`
	Grade  string `json:"grade"` // "A", "B", etc.
}

type PayrollBrief struct {
	Period string  `json:"period"`
	Amount float64 `json:"amount"`
	Status string  `json:"status"`
}

type TrainingBrief struct {
	Title  string `json:"title"`
	Date   string `json:"date"` // "15-20 Jan 2023"
	Status string `json:"status"`
}
