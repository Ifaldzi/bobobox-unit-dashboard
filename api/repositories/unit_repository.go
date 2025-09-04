package repositories

import (
	"errors"
	"time"

	"github.com/google/uuid"
	"github.com/ifaldzi/unit-dashboard-bobobox/db"
	"github.com/ifaldzi/unit-dashboard-bobobox/dto"
	"github.com/ifaldzi/unit-dashboard-bobobox/models"
	"gorm.io/gorm"
)

type UnitRepository struct {
	DB *gorm.DB
}

func NewUnitRepository() *UnitRepository {
	return &UnitRepository{
		DB: db.GetDB(),
	}
}

func (repo UnitRepository) Create(data *models.Unit) error {
	data.LastUpdated = time.Now()
	result := repo.DB.Create(data)

	if result.Error != nil {
		return result.Error
	}

	return nil
}

func (repo UnitRepository) FindAll(query dto.GetAllUnitQuery) ([]models.Unit, error) {
	var units []models.Unit
	queryDb := repo.DB.Model(&models.Unit{})

	if query.Name != nil {
		queryDb = queryDb.Where("name LIKE ?", "%"+*query.Name+"%")
	}

	if query.Type != nil {
		queryDb = queryDb.Where("type = ?", *query.Type)
	}

	if query.Status != nil {
		queryDb = queryDb.Where("status = ?", *query.Status)
	}

	result := queryDb.Find(&units)
	if result.Error != nil {
		return nil, result.Error
	}

	return units, nil
}

func (repo UnitRepository) FindById(id uuid.UUID) (*models.Unit, error) {
	var unit models.Unit

	result := repo.DB.First(&unit, id)
	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return nil, nil
		}

		return nil, result.Error
	}

	return &unit, nil
}

func (repo UnitRepository) Update(id uuid.UUID, data *models.Unit) error {
	data.LastUpdated = time.Now()
	result := repo.DB.Model(&models.Unit{}).Where("id = ?", id).Updates(data)
	if result.Error != nil {
		return result.Error
	}

	return nil
}
