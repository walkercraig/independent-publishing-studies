@echo off
echo Starting Independent Publishing Design Studies at http://127.0.0.1:8420/ ...
start "" "http://127.0.0.1:8420/"
python -m http.server 8420 --bind 127.0.0.1 --directory "%~dp0"
