"""Docify desktop launcher.

Runs the local Docify UI inside a native Windows WebView2 window and exposes a
small bridge so browser-style downloads become native Save dialogs.
"""

from __future__ import annotations

import base64
import os
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlencode

import webview


def app_root() -> Path:
    if getattr(sys, "frozen", False):
        return Path(getattr(sys, "_MEIPASS", Path(sys.executable).parent))
    return Path(__file__).resolve().parent


def storage_root() -> Path:
    base = os.environ.get("LOCALAPPDATA") or str(Path.home())
    path = Path(base) / "Docify" / "WebView"
    path.mkdir(parents=True, exist_ok=True)
    return path


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):  # noqa: A002
        pass

    def do_GET(self):  # noqa: N802
        if self.path.split("?", 1)[0] == "/__open_pdf__":
            incoming = getattr(self.server, "incoming_pdf", None)
            if not incoming or not incoming.is_file():
                self.send_error(404)
                return
            payload = incoming.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "application/pdf")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        super().do_GET()


def incoming_pdf_argument() -> Path | None:
    for argument in sys.argv[1:]:
        candidate = Path(argument.strip('"'))
        if candidate.suffix.lower() == ".pdf" and candidate.is_file():
            return candidate.resolve()
    return None


def start_local_server(root: Path, incoming_pdf: Path | None = None):
    handler = partial(QuietHandler, directory=str(root))
    last_error = None
    for port in range(47831, 47841):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", port), handler)
            server.incoming_pdf = incoming_pdf
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            return server, port
        except OSError as error:
            last_error = error
    raise RuntimeError(f"Could not start the Docify local server: {last_error}")


class DocifyApi:
    def __init__(self):
        self._maximized = False

    def window_minimize(self):
        webview.windows[0].minimize()

    def window_toggle_maximize(self):
        window = webview.windows[0]
        if self._maximized:
            window.restore()
        else:
            window.maximize()
        self._maximized = not self._maximized
        return self._maximized

    def window_close(self):
        webview.windows[0].destroy()

    def save_file(self, filename: str, base64_data: str):
        """Open a native save dialog and write an exported PDF/image/ZIP."""
        if not filename:
            filename = "Docify export"

        extension = Path(filename).suffix.lower()
        filters = {
            ".pdf": ("PDF files (*.pdf)",),
            ".zip": ("ZIP archives (*.zip)",),
            ".png": ("PNG images (*.png)",),
            ".jpg": ("JPEG images (*.jpg;*.jpeg)",),
            ".jpeg": ("JPEG images (*.jpg;*.jpeg)",),
        }.get(extension, ("All files (*.*)",))

        downloads = Path.home() / "Downloads"
        directory = downloads if downloads.exists() else Path.home()

        window = webview.windows[0]
        selected = window.create_file_dialog(
            webview.SAVE_DIALOG,
            directory=str(directory),
            save_filename=filename,
            file_types=filters,
        )
        if not selected:
            return ""

        target = Path(selected[0] if isinstance(selected, (list, tuple)) else selected)
        try:
            payload = base64.b64decode(base64_data, validate=False)
            target.write_bytes(payload)
            return str(target)
        except Exception as error:  # surfaced to JS as a rejected promise
            raise RuntimeError(f"Could not save the file: {error}") from error

    def app_version(self):
        return "1.0"


def main() -> None:
    root = app_root()
    os.chdir(root)

    icon = root / "icon.ico"
    api = DocifyApi()
    incoming = incoming_pdf_argument()
    server, port = start_local_server(root, incoming)
    query = {"desktop": "1"}
    if incoming:
        query.update({"open": "1", "name": incoming.name})
    try:
        webview.create_window(
            "Docify",
            f"http://127.0.0.1:{port}/index.html?{urlencode(query)}",
            js_api=api,
            width=1440,
            height=920,
            min_size=(900, 600),
            background_color="#07090e",
            text_select=True,
            frameless=True,
            easy_drag=False,
        )
        webview.start(
            private_mode=False,
            storage_path=str(storage_root()),
            icon=str(icon) if icon.exists() else None,
        )
    finally:
        server.shutdown()


if __name__ == "__main__":
    main()
