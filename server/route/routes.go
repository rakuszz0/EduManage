package route

import (
	"net/http"
	"teach/handlers"
)

func SetupRoutes(
	mux *http.ServeMux,
	auth *handlers.AuthHandler,
	teach http.Handler,
	training http.Handler,
	schedule http.Handler,
	performance http.Handler,
	payroll http.Handler,
) {
	mux.HandleFunc("/api/auth/register", auth.Register)
	mux.HandleFunc("/api/auth/login", auth.Login)
	mux.HandleFunc("/api/auth/me", auth.Me)

	mux.Handle("/api/teach/", teach)
	mux.Handle("/api/training/", training)
	mux.Handle("/api/schedule/", schedule)
	mux.Handle("/api/performance/", performance)
	mux.Handle("/api/payroll/", payroll)
}
