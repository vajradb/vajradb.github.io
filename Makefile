# View the site locally the way GitHub Pages serves it: this page at /,
# the book from the main repo at /vajradb/ (with its assets/, where the logo lives).
# Needs mdbook (cargo install mdbook) and python3.

BOOK_REPO ?= ../vajradb
PORT ?= 8000
SITE := $(or $(TMPDIR),/tmp)/vajradb-site

.PHONY: serve
serve:
	cd $(BOOK_REPO) && mdbook build && rm -rf target/book/assets && cp -r assets target/book/assets
	mkdir -p $(SITE)
	for f in index.html style.css docs; do ln -sfn $(CURDIR)/$$f $(SITE)/$$f; done
	ln -sfn $(abspath $(BOOK_REPO))/target/book $(SITE)/vajradb
	@echo "http://localhost:$(PORT)"
	python3 -m http.server $(PORT) -d $(SITE)
