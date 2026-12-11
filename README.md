# Voilà Events static export

This repository contains a snapshot of the public English and French pages from [Voilà Events](https://voila-events.ca/).

The GitHub Actions workflow deploys `site/` to [GitHub Pages](https://robguderian.github.io/voila-events/) on pushes to `main` and can also be run manually. Internal links and bundled assets use relative paths so the export works at a domain root or under a project subpath. The contact form opens a prefilled message in the visitor’s email app, addressed to the published email address.
