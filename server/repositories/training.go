package repositories

import (
	"errors"
	"teach/models"

	"gorm.io/gorm"
)

type TrainingRepository interface {
	CreateTraining(training *models.Training) error
	GetByID(id uint) (*models.Training, error)
	GetTrainingsByTitle(title string) (*models.Training, error)
	GetAllWithPagination(limit, offset int) ([]models.Training, int64, error)
	GetAllTrainings() ([]models.Training, error)
	Update(training *models.Training) error
	Delete(id uint) error
}

type trainingRepository struct {
	db *gorm.DB
}

func NewRepositoryTraining(db *gorm.DB) TrainingRepository {
	return &trainingRepository{db: db}
}

func (r *trainingRepository) CreateTraining(training *models.Training) error {
	return r.db.Create(training).Error
}

func (r *trainingRepository) GetByID(id uint) (*models.Training, error) {
	var training models.Training
	err := r.db.First(&training, id).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	return &training, nil
}

func (r *trainingRepository) GetTrainingsByTitle(title string) (*models.Training, error) {
	var training models.Training
	if err := r.db.Where("title = ?", title).First(&training).Error; err != nil {
		return nil, err
	}
	return &training, nil
}

func (r *trainingRepository) GetAllWithPagination(limit, offset int) ([]models.Training, int64, error) {
	var trainings []models.Training
	var total int64

	if err := r.db.Model(&models.Training{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}

	if err := r.db.Limit(limit).Offset(offset).Find(&trainings).Error; err != nil {
		return nil, 0, err
	}
	return trainings, total, nil
}

func (r *trainingRepository) GetAllTrainings() ([]models.Training, error) {
	var trainings []models.Training
	if err := r.db.Find(&trainings).Error; err != nil {
		return nil, err
	}
	return trainings, nil
}

func (r *trainingRepository) Update(training *models.Training) error {
	return r.db.Save(training).Error
}

func (r *trainingRepository) Delete(id uint) error {
	return r.db.Delete(&models.Training{}, id).Error
}
