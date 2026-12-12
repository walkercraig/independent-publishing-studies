#!/bin/sh
cd "$(dirname "$0")"
echo "Starting Independent Publishing Design Studies at http://127.0.0.1:8420/ ..."
(sleep 1 && open "http://127.0.0.1:8420/" 2>/dev/null || xdg-open "http://127.0.0.1:8420/" 2>/dev/null) &
python3 -m http.server 8420 --bind 127.0.0.1
