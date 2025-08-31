package main

import (
	"github.com/ifaldzi/unit-dashboard-bobobox/db"
	"github.com/ifaldzi/unit-dashboard-bobobox/server"
)

func main() {
	db.Init()
	server.Init()
}
