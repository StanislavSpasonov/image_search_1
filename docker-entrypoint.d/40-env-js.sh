#!/bin/sh
set -eu

escape_js_string() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'
}

api_key="$(escape_js_string "${VITE_PIXABAY_API_KEY:-}")"

cat > /usr/share/nginx/html/env.js <<EOF
window.__APP_CONFIG__ = {
  VITE_PIXABAY_API_KEY: "${api_key}"
};
EOF
