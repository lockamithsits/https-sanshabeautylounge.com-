#!/usr/bin/env bash
# Copies only the public site files into dist/ for Cloudflare Pages.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist
cp ./*.html style.css app.js catalogue.js prices.js dist/
cp robots.txt sitemap.xml favicon.ico _redirects _headers dist/
cp -r media fonts dist/
echo "Built dist/ with $(find dist -type f | wc -l) files"
