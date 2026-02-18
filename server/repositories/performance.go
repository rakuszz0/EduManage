package repositories

import (
	"teach/models"

	"gorm.io/gorm"
)

type PerformanceRepository interface {
	Create(p *models.Performance) error
	GetByID(id uint) (*models.Performance, error)
	GetAll() ([]models.Performance, error)
	ListFiltered(teacherID *uint, year *string, month *string) ([]models.Performance, error)
	Update(p *models.Performance) error
	Delete(id uint) error
}

type performanceRepository struct {
	db *gorm.DB
}

func NewRepositoryPerformance(db *gorm.DB) PerformanceRepository {
	return &performanceRepository{db: db}
}

func (r *performanceRepository) Create(p *models.Performance) error {
	return r.db.Create(p).Error
}

func (r *performanceRepository) GetByID(id uint) (*models.Performance, error) {
	var v models.Performance
	if err := r.db.First(&v, id).Error; err != nil {
		return nil, err
	}
	return &v, nil
}

func (r *performanceRepository) GetAll() ([]models.Performance, error) {
	var items []models.Performance
	if err := r.db.Find(&items).Error; err != nil {
		return nil, err
	}
	return items, nil
}

func (r *performanceRepository) ListFiltered(teacherID *uint, year *string, month *string) ([]models.Performance, error) {
	q := r.db.Model(&models.Performance{})
	if teacherID != nil && *teacherID != 0 {
		q = q.Where("teacher_id = ?", *teacherID)
	}
	if year != nil && *year != "" {
		q = q.Where("year = ?", *year)
	}
	if month != nil && *month != "" {
		q = q.Where("month = ?", *month)
	}
	var items []models.Performance
	if err := q.Find(&items).Error; err != nil {
		return nil, err
	}
	return items, nil
}

func (r *performanceRepository) Update(p *models.Performance) error {
	return r.db.Save(p).Error
}

func (r *performanceRepository) Delete(id uint) error {
	return r.db.Delete(&models.Performance{}, id).Error
}
