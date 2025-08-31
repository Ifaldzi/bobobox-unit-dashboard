package controllers

import "github.com/ifaldzi/unit-dashboard-bobobox/services"

type UnitController struct {
	service *services.UnitService
}

func NewUnitController(service *services.UnitService) *UnitController {
	return &UnitController{
		service: service,
	}
}
