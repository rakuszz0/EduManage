package teach

type CreateTeacherRequest struct {
	NIP           string `json:"nip" binding:"required"`
	Name          string `json:"name" binding:"required"`
	Gender        string `json:"gender" binding:"required,oneof=male female"`
	BirthDate     string `json:"birth_date" binding:"required"`
	Address       string `json:"address" binding:"required"`
	Phone         string `json:"phone" binding:"required"`
	Email         string `json:"email" binding:"required,email"`
	Education     string `json:"education" binding:"required"`
	Subjects      string `json:"subjects" binding:"required"` // Comma-separated list of subjects
	JoinDate      string `json:"join_date" binding:"required"`
	Status        string `json:"status" binding:"required,oneof=PNS Honorer Kontrak"`
	Sertification bool   `json:"sertification"`
	BankAccount   string `json:"bank_account"`
	BankName      string `json:"bank_name"`
	AccountHolder string `json:"account_holder"`
}

type UpdateTeacherRequest struct {
	Name          string `json:"name"`
	Gender        string `json:"gender" binding:"omitempty,oneof=male female"`
	BirthDate     string `json:"birth_date"`
	Address       string `json:"address"`
	Phone         string `json:"phone"`
	Email         string `json:"email" binding:"omitempty,email"`
	Education     string `json:"education"`
	Subjects      string `json:"subjects"`
	Status        string `json:"status" binding:"omitempty,oneof=PNS Honorer Kontrak"`
	Sertification *bool  `json:"sertification"` // Pointer to distinguish false vs not-provided
	BankAccount   string `json:"bank_account"`
	BankName      string `json:"bank_name"`
	AccountHolder string `json:"account_holder"`
}
