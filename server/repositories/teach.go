package repositories

import (
	"teach/models"

	"gorm.io/gorm"
)

type TeachRepository interface {
	CreateTeach(teach *models.Teacher) error
	GetByID(id uint) (*models.Teacher, error)
	GetTeachersByEmail(email string) (*models.Teacher, error)
	GetAllWithPagination(limit, offset int) ([]models.Teacher, int64, error)
	GetAllTeachers() ([]models.Teacher, error)
	GetByNIP(nip string) (*models.Teacher, error)
	Update(teach *models.Teacher) error
	Delete(id uint) error
}

type teachRepository struct {
	db *gorm.DB
}

func NewRepositoryTeach(db *gorm.DB) TeachRepository {
	return &teachRepository{db: db}
}

func (r *teachRepository) CreateTeach(teach *models.Teacher) error {
	return r.db.Create(teach).Error
}

func (r *teachRepository) GetByID(id uint) (*models.Teacher, error) {
	var teach models.Teacher
	err := r.db.First(&teach, id).Error
	if err != nil {
		return nil, err
	}
	return &teach, nil
}

func (r *teachRepository) GetTeachersByEmail(email string) (*models.Teacher, error) {
	var teach models.Teacher
	if err := r.db.Where("email = ?", email).First(&teach).Error; err != nil {
		return nil, err
	}
	return &teach, nil
}

func (r *teachRepository) GetAllWithPagination(limit, offset int) ([]models.Teacher, int64, error) {
	var teaches []models.Teacher
	var total int64

	if err := r.db.Model(&models.Teacher{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}

	if err := r.db.Limit(limit).Offset(offset).Find(&teaches).Error; err != nil {
		return nil, 0, err
	}

	return teaches, total, nil
}

func (r *teachRepository) GetByNIP(nip string) (*models.Teacher, error) {
	var teach models.Teacher
	if err := r.db.Where("nip = ?", nip).First(&teach).Error; err != nil {
		return nil, err
	}
	return &teach, nil
}

func (r *teachRepository) GetAllTeachers() ([]models.Teacher, error) {
	var teaches []models.Teacher
	if err := r.db.Find(&teaches).Error; err != nil {
		return nil, err
	}
	return teaches, nil
}

func (r *teachRepository) Update(teach *models.Teacher) error {
	return r.db.Save(teach).Error
}

func (r *teachRepository) Delete(id uint) error {
	return r.db.Delete(&models.Teacher{}, id).Error
}
