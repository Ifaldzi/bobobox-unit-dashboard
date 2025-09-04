FROM golang:1.24

WORKDIR /app

COPY . .

RUN go mod tidy

RUN go build -o unit_api

ENTRYPOINT ["/app/unit_api"]