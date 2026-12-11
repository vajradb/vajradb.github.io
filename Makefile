# The site reads the docs and the logo from the main repo, a sibling checkout by default.
# Needs Node (npm ci once).

VAJRADB_REPO ?= ../vajradb
export VAJRADB_REPO

.PHONY: serve build
serve:   ## live-reloading dev server
	npx astro dev
build:   ## the static site, in dist/
	npx astro build
