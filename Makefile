.PHONY: help run check test build clean

help:
	@echo Dostupne prikazy:
	@echo make help  - Zobrazenie prikazov
	@echo make run   - Spustenie weboveho servera
	@echo make check - Kontrola syntaxe
	@echo make test  - Automatizovane testovanie
	@echo make build - Priprava suborov do dist
	@echo make clean - Odstranenie dist

run:
	node server.js

check:
	node --check data/device.js
	node --check data/app.js
	node --check server.js
	node --check tests/device.test.js

test:
	node --test tests/device.test.js

build:
	node -e "const fs = require('fs'); fs.rmSync('dist', {recursive:true, force:true}); fs.cpSync('data', 'dist', {recursive:true});"

clean:
	node -e "require('fs').rmSync('dist', {recursive:true, force:true});"