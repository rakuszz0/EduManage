package school

type CreateSchoolRequest struct {
	Name          string `json:"name" binding:"required,min=3,max=100"`
	Address       string `json:"address" binding:"max=200"`
	Phone         string `json:"phone" binding:"max=20"`
	Email         string `json:"email" binding:"omitempty,email"`
	PrincipalName string `json:"principal_name" binding:"max=100"`
	NPSN          string `json:"npsn" binding:"max=20"`         // Nomor Pokok Sekolah Nasional
	AcademicYear  string `json:"academic_year" binding:"max=9"` // Format: "2023/2024"
	Website       string `json:"website" binding:"omitempty,url"`
	Logo          string `json:"logo" binding:"omitempty,url"` // URL to logo image
}

type UpdateSchoolRequest struct {
	Name          string `json:"name" binding:"omitempty,min=3,max=100"`
	Address       string `json:"address" binding:"max=200"`
	Phone         string `json:"phone" binding:"max=20"`
	Email         string `json:"email" binding:"omitempty,email"`
	PrincipalName string `json:"principal_name" binding:"max=100"`
	AcademicYear  string `json:"academic_year" binding:"max=9"`
	Website       string `json:"website" binding:"omitempty,url"`
	Logo          string `json:"logo" binding:"omitempty,url"`
}
