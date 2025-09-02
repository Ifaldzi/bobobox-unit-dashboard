package dto

type CreateUnitRequest struct {
	Name   string `json:"name" binding:"required"`
	Type   string `json:"type" binding:"required,oneof=capsule cabin"`
	Status string `json:"status" binding:"required,oneof=Available Occupied 'Cleaning In Progress' 'Maintenance Needed'"`
}

type GetAllUnitQuery struct {
	Name   *string `form:"name"`
	Type   *string `form:"type"`
	Status *string `form:"status"`
}

type UpdateUnitRequest struct {
	Name   *string `json:"name"`
	Type   *string `json:"type" binding:"oneof=capsule cabin"`
	Status *string `json:"status" binding:"oneof=Available Occupied 'Cleaning In Progress' 'Maintenance Needed'"`
}
