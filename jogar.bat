@echo off
rem Abre o jogo por um servidor local (o player de video do YouTube nao funciona com o arquivo aberto direto)
cd /d "%~dp0"
start "" http://localhost:8642/index.html
py -3 -m http.server 8642 --bind 127.0.0.1
