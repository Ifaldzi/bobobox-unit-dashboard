package server

import "github.com/gin-gonic/gin"

func Init() {
	router := gin.New()

	router.Use(gin.Logger())
	AddRoutes(router)

	router.Run()
}
