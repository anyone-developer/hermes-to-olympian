#!/usr/bin/env python3
"""Serve the Hermes to Olympian site with a built-in proxy to the Dashboard API.

Usage:
    python3 proxy-serve.py [--port 3010] [--dashboard http://127.0.0.1:9119]

This avoids CORS issues by proxying /api/* requests to the Dashboard
and injecting the session token automatically.
"""
import http.server
import json
import os
import re
import sys
import urllib.request
import urllib.error
from pathlib import Path

PORT = 3010
DASHBOARD = "http://127.0.0.1:9119"
OUT_DIR = Path(__file__).parent / "out"

# parse args
args = sys.argv[1:]
i = 0
while i < len(args):
    if args[i] == "--port" and i + 1 < len(args):
        PORT = int(args[i + 1]); i += 2
    elif args[i] == "--dashboard" and i + 1 < len(args):
        DASHBOARD = args[i + 1].rstrip("/"); i += 2
    else:
        i += 1

# fetch session token from dashboard HTML
def get_session_token():
    try:
        req = urllib.request.Request(DASHBOARD)
        with urllib.request.urlopen(req, timeout=5) as resp:
            html = resp.read().decode()
            m = re.search(r'window\.__HERMES_SESSION_TOKEN__="([^"]+)"', html)
            return m.group(1) if m else ""
    except Exception:
        return ""

TOKEN = get_session_token()
if TOKEN:
    print(f"  Session token: {TOKEN[:12]}...")
else:
    print("  Warning: no session token (dashboard may not be running)")

class ProxyHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(OUT_DIR), **kwargs)

    def do_GET(self):
        if self.path.startswith("/api/"):
            self._proxy_request("GET")
        else:
            # SPA fallback: if file not found, try .html extension then index.html
            file_path = OUT_DIR / self.path.lstrip("/")
            if not file_path.exists():
                # Try with .html extension (Next.js static export uses flat files)
                html_path = OUT_DIR / (self.path.lstrip("/") + ".html")
                if html_path.exists():
                    self.path = self.path + ".html"
                else:
                    self.path = "/index.html"
            elif file_path.is_dir() and not (file_path / "index.html").exists():
                self.path = "/index.html"
            super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api/"):
            self._proxy_request("POST")
        else:
            self.send_error(404)

    def do_OPTIONS(self):
        """Handle CORS preflight locally."""
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", f"http://127.0.0.1:{PORT}")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Hermes-Session-Token")
        self.send_header("Access-Control-Max-Age", "86400")
        self.end_headers()

    def _proxy_request(self, method):
        url = f"{DASHBOARD}{self.path}"
        headers = {}
        if TOKEN:
            headers["X-Hermes-Session-Token"] = TOKEN
        # forward content-type
        ct = self.headers.get("Content-Type")
        if ct:
            headers["Content-Type"] = ct

        # read body for POST
        body = None
        if method == "POST":
            length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(length) if length > 0 else None

        try:
            req = urllib.request.Request(url, data=body, headers=headers, method=method)
            with urllib.request.urlopen(req, timeout=120) as resp:
                data = resp.read()
                self.send_response(resp.status)
                self.send_header("Content-Type", resp.headers.get("Content-Type", "application/json"))
                self.send_header("Access-Control-Allow-Origin", f"http://127.0.0.1:{PORT}")
                self.end_headers()
                self.wfile.write(data)
        except urllib.error.HTTPError as e:
            self.send_response(e.code)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", f"http://127.0.0.1:{PORT}")
            self.end_headers()
            self.wfile.write(e.read())
        except Exception as e:
            self.send_response(502)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"error": str(e)}).encode())

    def log_message(self, format, *args):
        # suppress noisy logs
        pass

if __name__ == "__main__":
    if not OUT_DIR.exists():
        print(f"Error: {OUT_DIR} not found. Run 'npm run build' first.")
        sys.exit(1)
    
    with http.server.HTTPServer(("127.0.0.1", PORT), ProxyHandler) as httpd:
        print(f"  Hermes to Olympian")
        print(f"  http://127.0.0.1:{PORT}")
        print(f"  Dashboard: {DASHBOARD}")
        print(f"  Proxying /api/* to Dashboard with auto-auth")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")
