package exception

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ErrorResponse struct {
	Error string `json:"error"`
}

func ErrorHandler() gin.HandlerFunc {
	return func(c *gin.Context) {
		defer func() {
			err := recover()
			// log.Fatal(reflect.TypeOf(err).Kind())
			if err != nil {
				c.Abort()

				if validationError(c, err) {
					return
				}

				if notFoundError(c, err) {
					return
				}

				if badRequestError(c, err) {
					return
				}

				internalServerError(c, err)
			}
		}()
		c.Next()
	}
}

func validationError(c *gin.Context, err interface{}) bool {
	exception, ok := err.(ValidationError)
	if ok {
		errors := make([]string, len(exception.Errors))
		for i, fe := range exception.Errors {
			errors[i] = createValidationMessage(fe)
		}

		c.JSON(http.StatusUnprocessableEntity, map[string]any{
			"error":  "Data not valid",
			"errors": errors,
		})

		return true
	}

	return false
}

func createValidationMessage(validatorError validator.FieldError) string {
	switch validatorError.Tag() {
	case "oneof":
		return fmt.Sprintf("%s is must be one of %s", validatorError.Field(), validatorError.Param())
	case "required":
		return fmt.Sprintf("%s is required", validatorError.Field())
	}

	return fmt.Sprintf("%s is not in valid format", validatorError.Field())
}

func notFoundError(c *gin.Context, err interface{}) bool {
	exception, ok := err.(NotFoundError)
	if ok {
		c.JSON(http.StatusNotFound, ErrorResponse{
			Error: exception.Error,
		})

		return true
	}

	return false
}

func badRequestError(c *gin.Context, err interface{}) bool {
	exception, ok := err.(BadRequestError)
	if ok {
		c.JSON(http.StatusBadRequest, ErrorResponse{
			Error: exception.Error,
		})

		return true
	}

	return false
}

func internalServerError(c *gin.Context, err interface{}) {
	c.JSON(http.StatusInternalServerError, map[string]any{
		"error": err,
	})
}
