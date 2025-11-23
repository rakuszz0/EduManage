package models

import "gorm.io/gorm"

type Role string

const (
	RoleAdmin   Role = "admin"
	RoleTeacher Role = "teacher"
)

type User struct {
	gorm.Model
	Username string `gorm:"unique;not null;varchar(50)"`
	Password string `gorm:"not null"`
	Role     Role   `gorm:"type:enum('admin','teacher');default:'teacher'"`
	// Teacher  Teacher
}
