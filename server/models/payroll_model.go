package models

import "gorm.io/gorm"

type Payroll struct {
	gorm.Model
	TeacherID     uint    `gorm:"not null"`
	Month         int     `gorm:"not null"`
	Year          int     `gorn:"not null"`
	BasicSalary   float64 `gorm:"not null"`
	Allowance     float64
	Tax           float64
	Sertification float64
	Bonus         float64
	Deducation    float64
	Total         float64 `gorm:"not null"`
	PamentDate    string
	BankAccount   string
	Status        string `gorm:"type:enum('paid','pending','canceled')"`

	Teacher Teacher `gorm:"foreignKey:TeacherID"`
}
