package controllers

import (
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/google/uuid"
	"github.com/ifaldzi/unit-dashboard-bobobox/dto"
	"github.com/ifaldzi/unit-dashboard-bobobox/exception"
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
		var error validator.ValidationErrors
		if errors.As(err, &error) {
			panic(exception.ValidationError{
				Errors: error,
			})
		}

		panic(err)
	}

	result := controller.service.Create(payload)

	ctx.JSON(http.StatusCreated, result)
}

func (controller UnitController) GetAll(ctx *gin.Context) {
	var query dto.GetAllUnitQuery
	if err := ctx.ShouldBind(&query); err != nil {
		var error validator.ValidationErrors
		if errors.As(err, &error) {
			panic(exception.ValidationError{
				Errors: error,
			})
		}

		panic(err)
	}

	result := controller.service.FindAll(query)

	ctx.JSON(http.StatusOK, result)
}

func (controller UnitController) GetById(ctx *gin.Context) {
	id := ctx.Param("id")

	result := controller.service.FindById(uuid.MustParse(id))

	ctx.JSON(http.StatusOK, result)
}

func (controller UnitController) Update(ctx *gin.Context) {
	id := ctx.Param("id")
	var payload dto.UpdateUnitRequest
	if err := ctx.ShouldBind(&payload); err != nil {
		var error validator.ValidationErrors
		if errors.As(err, &error) {
			panic(exception.ValidationError{
				Errors: error,
			})
		}

		panic(err)
	}

	result := controller.service.Update(uuid.MustParse(id), payload)

	ctx.JSON(http.StatusOK, result)
}
