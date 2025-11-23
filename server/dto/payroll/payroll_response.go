package payroll

type PayrollResponse struct {
	ID            uint    `json:"id"`
	Period        string  `json:"period"` // "January 2023"
	BasicSalary   float64 `json:"basic_salary"`
	Allowance     float64 `json:"allowance"`
	Tax           float64 `json:"tax"`
	Sertification float64 `json:"sertification"`
	Bonus         float64 `json:"bonus"`
	Deduction     float64 `json:"deduction"`
	Total         float64 `json:"total"`
	PaymentDate   string  `json:"payment_date"` // "2023-01-15"
	Status        string  `json:"status"`
	BankAccount   string  `json:"bank_account"`
	TeacherID     uint    `json:"teacher_id"`
	TeacherName   string  `json:"teacher_name"`
}

type PayrollSummaryResponse struct {
	Month             string  `json:"month"`
	Year              int     `json:"year"`
	TotalPayroll      float64 `json:"total_payroll"`
	TotalTeachers     int     `json:"total_teachers"`
	PendingPayments   int     `json:"pending_payments"`
	CompletedPayments int     `json:"completed_payments"`
}

type BankTransferInfo struct {
	BankName      string  `json:"bank_name"`
	AccountNumber string  `json:"account_number"`
	AccountHolder string  `json:"account_holder"`
	Amount        float64 `json:"amount"`
	Status        string  `json:"status"`
}
