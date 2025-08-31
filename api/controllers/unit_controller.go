package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ifaldzi/unit-dashboard-bobobox/dto"
	"github.com/ifaldzi/unit-dashboard-bobobox/services"
)

type UnitController struct {
	service *services.UnitService
}

func NewUnitController(service *services.UnitService) *UnitController {
	return &UnitController{
		service: service,
	}
}

func (controller UnitController) Create(ctx *gin.Context) {
	var payload dto.CreateUnitRequest
	if err := ctx.ShouldBindBodyWithJSON(&payload); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	result := controller.service.Create(payload)

	ctx.JSON(http.StatusCreated, result)
}
