.PHONY: setup dev build check

# Install the exact versions in package-lock.json.
setup:
	npm ci

# Serve the site at http://localhost:5173 with live reload.
dev:
	npm run dev

# Type check, build the client and server bundles, and write one HTML file per page.
build:
	npm run build

# Everything CI runs: build, unit tests, lint, then the checks on the built pages.
check: build
	npm test
	npm run lint
	python3 tools/check_site.py
	python3 -m unittest discover tools
