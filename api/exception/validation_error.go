package exception

import "github.com/go-playground/validator/v10"

type ValidationError struct {
	Errors validator.ValidationErrors
}
