package models

import "gorm.io/gorm"

type Schedule struct {
	gorm.Model
	TeacherID    uint    `gorm:"not null"`
	Day          string  `gorm:"not null"`
	StartTime    string  `gorm:"not null"`
	EndTime      string  `gorm:"not null"`
	Subject      string  `gorm:"not null"`
	Class        string  `gorm:"not null"`
	Room         string  `gorm:"not null"`
	AcademicYear string  `gorm:"not null"`
	Teacher      Teacher `gorm:"foreignKey:TeacherID"`
}
