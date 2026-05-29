#!/usr/bin/env python3
"""Serve the unilab site over HTTPS on the LAN so WebGPU works.

WebGPU requires a *secure context*. http://localhost qualifies, but a plain
http://<LAN-IP> does not — browsers then disable navigator.gpu and the demos
silently fall back to WebGL. Serving over TLS (even with a self-signed cert)
makes https://<LAN-IP> a secure context, so real WebGPU is available.

Also sends COOP/COEP so the page is cross-origin isolated → SharedArrayBuffer
(threaded onnxruntime) works. COEP=credentialless keeps the cross-origin
rsms.me font working without it needing CORP headers.
"""
import functools
import http.server
import os
import ssl

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)  # repo root = the site
PORT = 8443


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "credentialless")
        super().end_headers()


def main() -> None:
    handler = functools.partial(Handler, directory=SITE)
    httpd = http.server.ThreadingHTTPServer(("0.0.0.0", PORT), handler)
    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    ctx.load_cert_chain(os.path.join(HERE, "cert.pem"), os.path.join(HERE, "key.pem"))
    httpd.socket = ctx.wrap_socket(httpd.socket, server_side=True)
    print(f"serving {SITE} over HTTPS on 0.0.0.0:{PORT}", flush=True)
    httpd.serve_forever()


if __name__ == "__main__":
    main()
