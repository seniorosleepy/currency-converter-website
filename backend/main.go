package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
)

type ApiResponse struct {
	ConversionRates map[string]float64 `json:"conversion_rates"`
}

type currencyResponse struct{
	Name string
	Code ApiResponse
}

func withCors(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
		w.Header().Set("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func getRate(w http.ResponseWriter, r *http.Request) {
	resp, err := http.Get("https://v6.exchangerate-api.com/v6/54871a8cfa7766ef1ca0a584/latest/USD")
	if err != nil {
		fmt.Println("Ошибка запроса:", err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		fmt.Println("Ошибка чтения:", err)
	}

	var data ApiResponse

	err = json.Unmarshal(body, &data)
	if err != nil {
		fmt.Println("Ошибка парсинга", err)
	}

	allowed := map[string]bool{
		"USD": true,
		"EUR": true,
		"RUB": true,
		"GBP": true,
		"JPY": true,
		"AUD": true,
		"BYN": true,
		"BRL": true,
		"KRW": true,
		"DKK": true,
		"INR": true,
		"KZT": true,
		"CNY": true,
		"NOK": true,
		"PLN": true,
		"TRY": true,
		"UAH": true,
		"CZK": true,
		"CHF": true,
		"SEK": true,
	}

	filtred := make(map[string]float64)
	for cur, rate := range data.ConversionRates {
		if allowed[cur] {
			filtred[cur] = rate
		}
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(filtred)
}

func main() {

	mux := http.NewServeMux()
	mux.HandleFunc("/rates", getRate)

	log.Println("Server started on :8080")
	log.Fatal(http.ListenAndServe(":8080", withCors(mux)))
}
