package models

import (
	"time"

	"github.com/google/uuid"
)

type Unit struct {
	ID          uuid.UUID `gorm:"primaryKey;column:id;type:string"`
	Name        string    `gorm:"column:name"`
	Type        string    `gorm:"column:type"`
	Status      string    `gorm:"column:status"`
	LastUpdated time.Time `gorm:"column:last_updated"`
}
