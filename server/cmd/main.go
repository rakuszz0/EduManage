package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"os/exec"
	"strings"
)

func main() {
	http.HandleFunc("/run", runHandler)
	log.Fatal(http.ListenAndServe(":8080", nil))
}

func runHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Invalid request method", http.StatusMethodNotAllowed)
		return
	}

	code := r.FormValue("code")
	if code == "" {
		http.Error(w, "Code is required", http.StatusBadRequest)
		return
	}

	tmpFile, err := os.CreateTemp("", "*.go")
	if err != nil {
		http.Error(w, "Failed to create temporary file", http.StatusInternalServerError)
		return
	}
	defer os.Remove(tmpFile.Name())

	if _, err := tmpFile.Write([]byte(code)); err != nil {
		http.Error(w, "Failed to write code to temporary file", http.StatusInternalServerError)
		return
	}
	tmpFile.Close()

	cmd := exec.Command("go", "run", tmpFile.Name())
	var output strings.Builder
	cmd.Stdout = &output
	cmd.Stderr = &output
	if err := cmd.Run(); err != nil {
		http.Error(w, "Failed to run code", http.StatusInternalServerError)
		return
	}

	fmt.Fprintf(w, "Output:\n%s", output.String())
}
