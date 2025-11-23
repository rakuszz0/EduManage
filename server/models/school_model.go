package models

import "gorm.io/gorm"

type School struct {
	gorm.Model
	Name          string `gorm:"not null"`
	Address       string
	Phone         string
	Email         string
	PrincipalName string
	NPSN          string
	AcademicYear  string
	Website       string
	Logo          string
}
