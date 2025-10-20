#!/usr/bin/env bash
set -euo pipefail

# This script helps trust Caddy's local CA on macOS.
# It requires mkcert to be installed for convenient trust management.

if ! command -v mkcert >/dev/null 2>&1; then
  echo "mkcert not found. Install with: brew install mkcert nss" >&2
  exit 1
fi

echo "Trusting local root CA using mkcert..."
mkcert -install
echo "Done. If Safari/Chrome still warn, restart the browsers."
