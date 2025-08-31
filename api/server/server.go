package server

import (
	"github.com/gin-gonic/gin"
	"github.com/ifaldzi/unit-dashboard-bobobox/exception"
)

func Init() {
	router := gin.New()

	router.Use(gin.Logger())
	router.Use(exception.ErrorHandler())
	AddRoutes(router)

	router.Run()
}
