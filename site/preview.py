"""Run the local review site with Python 3: python3 preview.py."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import argparse

parser = argparse.ArgumentParser(description="Preview SQL For Beginners Playground locally")
parser.add_argument("--port", type=int, default=8785)
args = parser.parse_args()
root = Path(__file__).resolve().parent / "dist"
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
try:
    server = ThreadingHTTPServer(("127.0.0.1", args.port), handler)
except OSError as exc:
    parser.exit(1, f"Could not start preview: {exc}. Try --port 8786.\n")
print(f"SQL For Beginners Playground: http://127.0.0.1:{args.port}/", flush=True)
print("Press Ctrl+C to stop.", flush=True)
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
