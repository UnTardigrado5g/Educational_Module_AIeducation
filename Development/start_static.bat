
@echo off

cd _site

python -c "import http.server; H=http.server.SimpleHTTPRequestHandler; H.extensions_map.update({'.js':'text/javascript','.mjs':'text/javascript'}); http.server.test(HandlerClass=H, port=8000, bind='127.0.0.1')"
