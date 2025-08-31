package repositories

import (
	"time"

	"github.com/ifaldzi/unit-dashboard-bobobox/db"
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
