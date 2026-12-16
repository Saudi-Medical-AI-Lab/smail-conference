.PHONY: dev check

# Serve the site at http://localhost:8000. Use a server, not file://, because the pages load modules and content/dates.json.
dev:
	python3 -m http.server 8000

check:
	python3 tools/check_site.py
	python3 -m unittest discover tools
