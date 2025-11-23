package models

import "gorm.io/gorm"

type Training struct {
	gorm.Model
	TeacherID      uint   `gorm:"not null"`
	Title          string `gorm:"not null"`
	Organizer      string
	StartDate      string
	EndDate        string
	Hours          int
	CertificateURL string
	Notes          string

	Teacher Teacher `gorm:"foreignKey:TeacherID"`
}
