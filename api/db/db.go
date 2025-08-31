package db

import (
	"log"

	"github.com/ifaldzi/unit-dashboard-bobobox/models"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

var db *gorm.DB

func Init() {

	database, err := gorm.Open(sqlite.Open("unit_dashboard.db"), &gorm.Config{})
	if err != nil {
		log.Fatal("Cannot connect to database")
	}

	// migrate units table
	database.AutoMigrate(&models.Unit{})

	db = database
}

func GetDB() *gorm.DB {
	return db
}
