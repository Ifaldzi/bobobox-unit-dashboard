package repositories

import (
	"time"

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
