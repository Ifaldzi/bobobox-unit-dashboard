package server

import (
	"github.com/gin-gonic/gin"
	"github.com/ifaldzi/unit-dashboard-bobobox/controllers"
	"github.com/ifaldzi/unit-dashboard-bobobox/repositories"
	"github.com/ifaldzi/unit-dashboard-bobobox/services"
)

func AddRoutes(router *gin.Engine) {
	unitGroup := router.Group("units")
	{
		unitController := controllers.NewUnitController(services.NewUnitService(repositories.NewUnitRepository()))

		unitGroup.POST("/", unitController.Create)
		unitGroup.GET("/", unitController.GetAll)
		unitGroup.GET("/:id", unitController.GetById)
		unitGroup.PUT("/:id", unitController.Update)
	}
}
