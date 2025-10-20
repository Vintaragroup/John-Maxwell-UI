#!/usr/bin/env bash
set -euo pipefail

if ! command -v pnpm >/dev/null 2>&1; then
  npm i -g pnpm@9
fi

pnpm install
