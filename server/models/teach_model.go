package models

import "gorm.io/gorm"

type Teacher struct {
	gorm.Model
	UserID         uint   `gorm:"not null"`
	NIP            string `gorm:"unique;not null"`
	Name           string `gorm:"not null"`
	Gender         string `gorm:"type:enum('male','female')"`
	BirthDate      string
	Address        string
	Phone          string `gorm:"unique"`
	Email          string `gorm:"unique"`
	Education      string
	Subjects       string
	JoinDate       string
	Status         string `gorm:"type:enum('PNS','Honorer','Kontrak')"`
	Sertification  bool
	BankAccount    string
	BankName       string
	AccountHolder  string
	ProfilePicture string

	// Relasi
	User         User `gorm:"foreignKey:UserID"`
	Schedules    []Schedule
	Performances []Performance
	Payrolls     []Payroll
	Trainings    []Training
}
