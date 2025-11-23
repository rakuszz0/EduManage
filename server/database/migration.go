package database

import (
	"fmt"
	"teach/models"
	"teach/pkg/mysql"
)

func RunMigration() {
	err := mysql.DB.AutoMigrate(
		&models.User{},
		&models.Teacher{},
		&models.Payroll{},
		&models.Performance{},
		&models.Schedule{},
		&models.Training{},
		&models.School{},
	)

	if err != nil {
		fmt.Println(err)
		panic("Migration Failed")
	}

	fmt.Println("Migration Success")
}
