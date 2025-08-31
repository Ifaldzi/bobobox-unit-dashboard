package services

import "github.com/ifaldzi/unit-dashboard-bobobox/repositories"

type UnitService struct {
	repository *repositories.UnitRepository
}

func NewUnitService(repo *repositories.UnitRepository) *UnitService {
	return &UnitService{
		repository: repo,
	}
}
