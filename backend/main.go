package main

import (
	"log"
	"net/http"
	"slices"
	"strconv"
	"sync"

	"github.com/labstack/echo/v5"
	"github.com/labstack/echo/v5/middleware"
)

type ListStore struct {
	mu     sync.RWMutex
	entries []string
}

func main() {
	e := echo.New()
	s := &ListStore{entries: []string{}}

	e.Use(middleware.CORS("http://localhost:3000"))

	e.GET("/", func(c *echo.Context) error {
		return c.JSON(http.StatusOK, map[string]any{"message": "Hello World"})
	})

	e.GET("/list", s.list)
	e.POST("/list/add/:item", s.add)
	e.DELETE("/list/delete/:id", s.remove)

	log.Println("server running on :5000")

	if err := e.Start(":5000"); err != nil {
		log.Fatalf("server error: %v", err)
	}
}

func (s *ListStore) list(c *echo.Context) error {
	s.mu.RLock()
	defer s.mu.RUnlock()

	return c.JSON(http.StatusOK, map[string]any{
		"status": "ok",
		"list":   s.entries,
	})
}

func (s *ListStore) add(c *echo.Context) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	s.entries = append(s.entries, c.Param("item"))

	return c.JSON(http.StatusOK, map[string]any{
		"status": "ok",
		"list":   s.entries,
	})
}

func (s *ListStore) remove(c *echo.Context) error {
	index, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]any{
			"status":  "error",
			"message": "ID inválido",
		})
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	if index < 0 || index >= len(s.entries) {
		return c.JSON(http.StatusNotFound, map[string]any{
			"status":  "error",
			"message": "Índice não encontrado",
		})
	}

	s.entries = slices.Delete(s.entries, index, index+1)

	return c.JSON(http.StatusOK, map[string]any{
		"status": "ok",
		"list":   s.entries,
	})
}
