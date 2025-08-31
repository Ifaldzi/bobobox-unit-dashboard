package db

import (
	"log"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

var db *gorm.DB

func Init() {

	database, err := gorm.Open(sqlite.Open("unit_dashboard.db"), &gorm.Config{})
	if err != nil {
		log.Fatal("Cannot connect to database")
	}

	db = database
}

func GetDB() *gorm.DB {
	return db
}
