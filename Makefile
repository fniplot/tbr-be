PHONY: build run up down tbr-be-project

CURRENT_USER := $(shell whoami)
CURRENT_UID := $(shell id -u)
CURRENT_GID := $(shell id -g)
DYNAMIC_HOME := /home/$(CURRENT_USER)

build:
	DYNAMIC_HOME=$(DYNAMIC_HOME) \
	DYNAMIC_USER=$(CURRENT_USER) \
	UID=$(CURRENT_UID) \
	GID=$(CURRENT_GID) \
	docker-compose build --no-cache

up:
	DYNAMIC_HOME=$(DYNAMIC_HOME) \
	docker-compose up -d

down: 
	DYNAMIC_HOME=$(DYNAMIC_HOME) \
	docker-compose down

project:
	DYNAMIC_HOME=$(DYNAMIC_HOME) \
	docker-compose exec project bash

clear-none-images:
	docker image prune -f

clear-docker-system:
	docker system prune -a -f
