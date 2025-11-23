package school

type SchoolResponse struct {
	ID            uint   `json:"id"`
	Name          string `json:"name"`
	Address       string `json:"address,omitempty"`
	Phone         string `json:"phone,omitempty"`
	Email         string `json:"email,omitempty"`
	PrincipalName string `json:"principal_name,omitempty"`
	NPSN          string `json:"npsn,omitempty"` // Nomor Pokok Sekolah Nasional
	AcademicYear  string `json:"academic_year"`
	Website       string `json:"website,omitempty"`
	LogoURL       string `json:"logo_url,omitempty"`   // Full URL to logo
	CreatedAt     string `json:"created_at,omitempty"` // RFC3339 format
}

type SchoolBriefResponse struct {
	ID      uint   `json:"id"`
	Name    string `json:"name"`
	LogoURL string `json:"logo_url,omitempty"`
}

type SchoolStatsResponse struct {
	TotalTeachers int    `json:"total_teachers"`
	TotalStaff    int    `json:"total_staff"`
	TotalStudents int    `json:"total_students"`
	ActiveYear    string `json:"active_year"`
}
