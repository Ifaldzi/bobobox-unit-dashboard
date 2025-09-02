package services

import (
	"github.com/google/uuid"
	"github.com/ifaldzi/unit-dashboard-bobobox/dto"
	"github.com/ifaldzi/unit-dashboard-bobobox/exception"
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

func (service UnitService) FindById(id uuid.UUID) models.Unit {
	unit, err := service.repository.FindById(id)
	if err != nil {
		panic(err)
	}

	if unit == nil {
		panic(exception.NotFoundError{
			Error: "Unit not found",
		})
	}

	return *unit
}

func (service UnitService) Update(id uuid.UUID, data dto.UpdateUnitRequest) models.Unit {
	currentUnit := service.FindById(id)
	if currentUnit.Status == "Occupied" && *data.Status == "Available" {
		panic(exception.BadRequestError{
			Error: "Cannot change status from \"Occupied\" to \"Available\"",
		})
	}

	unit := models.Unit{
		Name:   *data.Name,
		Type:   *data.Type,
		Status: *data.Status,
	}

	if err := service.repository.Update(id, &unit); err != nil {
		panic(err)
	}

	unit.ID = id

	return unit
}
