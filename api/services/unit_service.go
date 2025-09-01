package services

import (
	"github.com/google/uuid"
	"github.com/ifaldzi/unit-dashboard-bobobox/dto"
	"github.com/ifaldzi/unit-dashboard-bobobox/models"
	"github.com/ifaldzi/unit-dashboard-bobobox/repositories"
)

type UnitService struct {
	repository *repositories.UnitRepository
}

func NewUnitService(repo *repositories.UnitRepository) *UnitService {
	return &UnitService{
		repository: repo,
	}
}

func (service UnitService) Create(data dto.CreateUnitRequest) models.Unit {
	newUnit := models.Unit{
		ID:     uuid.New(),
		Name:   data.Name,
		Type:   data.Type,
		Status: data.Status,
	}

	err := service.repository.Create(&newUnit)
	if err != nil {
		panic(err)
	}

	return newUnit
}

func (service UnitService) FindAll(query dto.GetAllUnitQuery) []models.Unit {
	units, err := service.repository.FindAll(query)
	if err != nil {
		panic(err)
	}

	return units
}
