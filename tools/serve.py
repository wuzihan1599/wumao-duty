# -*- coding: utf-8 -*-
"""五猫值班技能广场 本地服务：静态站点 + 离线 API 桩（点赞/下载/评论计数恒为 0）

用法： python serve.py [端口]
默认端口 8080，目录为脚本上一级 site/
"""
import json
import os
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

SITE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
SITE_DIR = os.path.abspath(SITE_DIR)
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080

STATS = {"ok": True, "downloads": {}, "likes": {}, "liked": []}
COUNTS = {"ok": True, "counts": {"skin": {}, "accessory": {}, "skill": {}}, "pendingTotal": 0}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SITE_DIR, **kwargs)

    def _json(self, payload, code=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path.startswith("/api/v1/skills/stats"):
            return self._json(STATS)
        if path.startswith("/api/v1/comments/counts"):
            return self._json(COUNTS)
        if path.startswith("/api/"):
            return self._json({"ok": True})
        return super().do_GET()

    def do_POST(self):
        length = int(self.headers.get("Content-Length") or 0)
        if length:
            self.rfile.read(length)
        return self._json({"ok": True, "count": 0})

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def end_headers(self):
        if self.path.endswith((".html", ".js", ".css")) or self.path == "/":
            self.send_header("Cache-Control", "no-cache")
        # 允许 Pages 站点跨域读取本机/公网副本（registry 备用源）
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))


def main():
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print("五猫值班技能广场 已启动: http://127.0.0.1:%d/  目录=%s" % (PORT, SITE_DIR), flush=True)
    srv.serve_forever()


if __name__ == "__main__":
    main()
