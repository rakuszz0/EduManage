package models

import "gorm.io/gorm"

type Performance struct {
	gorm.Model
	TeacherID    uint   `gorm:"not null"`
	Year         string `gorm:"not null"`
	Month        string `gorm:"not null"`
	Attendance   int
	TeachingLoad int
	Score        int
	Notes        string

	Teacher Teacher `gorm:"foreignKey:TeacherID"`
}
