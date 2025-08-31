package repositories

import (
	"github.com/ifaldzi/unit-dashboard-bobobox/db"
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
