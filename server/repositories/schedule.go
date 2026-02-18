package repositories

import (
	"teach/models"

	"gorm.io/gorm"
)

type ScheduleRepository interface {
	Create(schedule *models.Schedule) error
	GetByID(id uint) (*models.Schedule, error)
	GetAll() ([]models.Schedule, error)
	Update(schedule *models.Schedule) error
	Delete(id uint) error
}

type scheduleRepository struct {
	db *gorm.DB
}

func NewRepositorySchedule(db *gorm.DB) ScheduleRepository {
	return &scheduleRepository{db: db}
}

func (r *scheduleRepository) Create(schedule *models.Schedule) error {
	return r.db.Create(schedule).Error
}

func (r *scheduleRepository) GetByID(id uint) (*models.Schedule, error) {
	var s models.Schedule
	if err := r.db.First(&s, id).Error; err != nil {
		return nil, err
	}
	return &s, nil
}

func (r *scheduleRepository) GetAll() ([]models.Schedule, error) {
	var items []models.Schedule
	if err := r.db.Find(&items).Error; err != nil {
		return nil, err
	}
	return items, nil
}

func (r *scheduleRepository) Update(schedule *models.Schedule) error {
	return r.db.Save(schedule).Error
}

func (r *scheduleRepository) Delete(id uint) error {
	return r.db.Delete(&models.Schedule{}, id).Error
}
