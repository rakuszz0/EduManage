package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"teach/database"
	"teach/handlers"
	"teach/pkg/mysql"
	"teach/repositories"
	"teach/route"
)

func main() {
	loadEnv()
	mysql.DatabaseInit()
	database.RunMigration()

	authRepo := repositories.NewRepository(mysql.DB)
	authHandler := handlers.NewAuthHandler(authRepo)

	mux := http.NewServeMux()
	teachHandler := buildTeachHandler()
	trainingHandler := buildTrainingHandler()
	scheduleHandler := buildScheduleHandler()
	performanceHandler := buildPerformanceHandler()
	payrollHandler := buildPayrollHandler()
	route.SetupRoutes(mux, authHandler, teachHandler, trainingHandler, scheduleHandler, performanceHandler, payrollHandler)

	fmt.Println("Server running on :8080")
	log.Fatal(http.ListenAndServe(":8080", withCORS(mux)))
}

func loadEnv() {
	paths := []string{
		"./.env",
		"../.env",
	}
	for _, p := range paths {
		data, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		lines := string(data)
		for _, line := range splitLines(lines) {
			if line == "" || line[0] == '#' {
				continue
			}
			k, v := parseKV(line)
			if k != "" {
				os.Setenv(k, v)
			}
		}
		break
	}
}

func splitLines(s string) []string {
	var out []string
	start := 0
	for i := 0; i < len(s); i++ {
		if s[i] == '\n' || s[i] == '\r' {
			if i > start {
				out = append(out, s[start:i])
			}
			start = i + 1
		}
	}
	if start < len(s) {
		out = append(out, s[start:])
	}
	return out
}

func parseKV(line string) (string, string) {
	i := 0
	for i < len(line) && line[i] != '=' {
		i++
	}
	if i == 0 || i >= len(line) {
		return "", ""
	}
	key := line[:i]
	val := line[i+1:]
	return key, val
}

func withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func buildTeachHandler() http.Handler {
	repo := repositories.NewRepositoryTeach(mysql.DB)
	return handlers.NewTeachHandler(repo)
}

func buildTrainingHandler() http.Handler {
	repo := repositories.NewRepositoryTraining(mysql.DB)
	return handlers.NewTrainingHandler(repo)
}

func buildScheduleHandler() http.Handler {
	repo := repositories.NewRepositorySchedule(mysql.DB)
	return handlers.NewScheduleHandler(repo)
}

func buildPerformanceHandler() http.Handler {
	repo := repositories.NewRepositoryPerformance(mysql.DB)
	return handlers.NewPerformanceHandler(repo)
}

func buildPayrollHandler() http.Handler {
	repo := repositories.NewRepositoryPayroll(mysql.DB)
	return handlers.NewPayrollHandler(repo)
}
