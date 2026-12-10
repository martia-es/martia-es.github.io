PORT ?= 3000

.PHONY: run

run:
	@echo "Web en http://localhost:$(PORT)"
	python3 -m http.server $(PORT)
