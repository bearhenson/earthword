#!/usr/bin/env python3
"""Serve only Earthword's public assets over local HTTPS; see docs/LOCAL-HTTPS.md."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import ssl
from tempfile import TemporaryDirectory


@contextmanager
def preview_directory(root, public_certificate):
    with TemporaryDirectory(prefix='earthword-https-') as temporary:
        directory = Path(temporary)
        files = [root / name for name in (
            'index.html', 'word.html', 'crossword.html', 'seeds.html', 'shell.css', 'shell.js', 'regions.js', 'scenery.js',
            'words.js', 'crosswords.js', 'seedwords.js', 'zen-sound.js', 'manifest.webmanifest',
            'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'og.png')]
        files += list((root / 'brand').glob('*.png')) + list((root / 'brand').glob('*.svg'))
        files += list((root / 'neighbours').glob('*.jpg'))
        for source in files:
            if source.is_file():
                target = directory / source.relative_to(root)
                target.parent.mkdir(parents=True, exist_ok=True)
                target.symlink_to(source)
        (directory / 'earthword-local-ca.cer').symlink_to(public_certificate)
        yield directory


def main():
    root = Path(__file__).resolve().parents[1]
    certificates = Path.home() / 'Library/Application Support/Earthword Preview'
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.load_cert_chain(certificates / 'server.pem', certificates / 'server-key.pem')
    SimpleHTTPRequestHandler.extensions_map['.cer'] = 'application/x-x509-ca-cert'
    with preview_directory(root, certificates / 'earthword-local-ca.cer') as directory:
        handler = partial(SimpleHTTPRequestHandler, directory=str(directory))
        with ThreadingHTTPServer(('0.0.0.0', 8443), handler) as server:
            server.socket = context.wrap_socket(server.socket, server_side=True)
            print('Earthword HTTPS: https://localhost:8443/ (Ctrl-C to stop)', flush=True)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass


if __name__ == '__main__':
    main()
