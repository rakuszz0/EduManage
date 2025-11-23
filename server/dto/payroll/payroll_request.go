package payroll

type GeneratePayrollRequest struct {
	TeacherID     uint    `json:"teacher_id" binding:"required"`
	Month         int     `json:"month" binding:"required,min=1,max=12"`
	Year          int     `json:"year" binding:"required,min=2000"`
	BasicSalary   float64 `json:"basic_salary" binding:"required,min=0"`
	Allowance     float64 `json:"allowance" binding:"min=0"`
	Sertification float64 `json:"sertification" binding:"min=0"`
}

type UpdatePayrollRequest struct {
	Allowance   float64 `json:"allowance" binding:"min=0"`
	Tax         float64 `json:"tax" binding:"min=0"`
	Bonus       float64 `json:"bonus" binding:"min=0"`
	Deduction   float64 `json:"deduction" binding:"min=0"`
	Status      string  `json:"status" binding:"omitempty,oneof=paid pending canceled"`
	PaymentDate string  `json:"payment_date" binding:"omitempty,datetime=2006-01-02"`
}

type PayrollPeriodRequest struct {
	Month int `json:"month" binding:"required,min=1,max=12"`
	Year  int `json:"year" binding:"required,min=2000"`
}
