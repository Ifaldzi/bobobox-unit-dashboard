package models

import (
	"time"

	"github.com/google/uuid"
)

type Unit struct {
	ID          uuid.UUID `gorm:"primaryKey;column:id;type:string" json:"id"`
	Name        string    `gorm:"column:name" json:"name"`
	Type        string    `gorm:"column:type" json:"type"`
	Status      string    `gorm:"column:status" json:"status"`
	LastUpdated time.Time `gorm:"column:last_updated" json:"last_updated"`
}
