package repositories

import (
	"teach/models"

	"gorm.io/gorm"
)

type PayrollRepository interface {
	Create(p *models.Payroll) error
	GetByID(id uint) (*models.Payroll, error)
	GetAll() ([]models.Payroll, error)
	ListFiltered(teacherID *uint, year *int, month *int) ([]models.Payroll, error)
	Update(p *models.Payroll) error
	Delete(id uint) error
}

type payrollRepository struct {
	db *gorm.DB
}

func NewRepositoryPayroll(db *gorm.DB) PayrollRepository {
	return &payrollRepository{db: db}
}

func (r *payrollRepository) Create(p *models.Payroll) error {
	return r.db.Create(p).Error
}

func (r *payrollRepository) GetByID(id uint) (*models.Payroll, error) {
	var v models.Payroll
	if err := r.db.First(&v, id).Error; err != nil {
		return nil, err
	}
	return &v, nil
}

func (r *payrollRepository) GetAll() ([]models.Payroll, error) {
	var items []models.Payroll
	if err := r.db.Find(&items).Error; err != nil {
		return nil, err
	}
	return items, nil
}

func (r *payrollRepository) ListFiltered(teacherID *uint, year *int, month *int) ([]models.Payroll, error) {
	q := r.db.Model(&models.Payroll{})
	if teacherID != nil && *teacherID != 0 {
		q = q.Where("teacher_id = ?", *teacherID)
	}
	if year != nil && *year != 0 {
		q = q.Where("year = ?", *year)
	}
	if month != nil && *month != 0 {
		q = q.Where("month = ?", *month)
	}
	var items []models.Payroll
	if err := q.Find(&items).Error; err != nil {
		return nil, err
	}
	return items, nil
}

func (r *payrollRepository) Update(p *models.Payroll) error {
	return r.db.Save(p).Error
}

func (r *payrollRepository) Delete(id uint) error {
	return r.db.Delete(&models.Payroll{}, id).Error
}
