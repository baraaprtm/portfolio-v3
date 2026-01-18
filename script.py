#!/usr/bin/env python3
import http.server
import socketserver
import os

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler
os.chdir(os.path.dirname(os.path.abspath(__file__)))
try:
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"✨ Portfolio Server running at http://localhost:{PORT}")
        print("Tekan Ctrl+C buat stop.")
        httpd.serve_forever()
except OSError as e:
    print(f"Error: Port {PORT} maybe used.")
except KeyboardInterrupt:
    print("\n🛑 Server stopped.")