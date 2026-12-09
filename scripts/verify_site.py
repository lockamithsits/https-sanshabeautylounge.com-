"""Validate static routes and compare a deployed release with the checked-out source."""
from argparse import ArgumentParser
from html.parser import HTMLParser
from pathlib import Path
from time import monotonic, sleep
from urllib.error import URLError
from urllib.parse import unquote, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]


class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = []
        self.headings = 0

    def handle_starttag(self, tag, attributes):
        self.headings += int(tag == "h1")
        for key, value in attributes:
            if key in {"href", "src"} and value:
                url = urlsplit(value)
                if not url.scheme and not url.netloc and url.path:
                    self.targets.append(unquote(url.path))


def verify_local():
    for page in sorted(p for p in ROOT.glob("*.html") if not p.name.startswith("google")):
        document = Document()
        document.feed(page.read_text(encoding="utf-8-sig"))
        assert document.headings == 1, f"{page.name}: expected one h1"
        for target in document.targets:
            assert (page.parent / target).exists(), f"{page.name}: missing {target}"
        print(f"Verified links and assets in {page.name}")


def verify_live(base_url):
    files = sorted(path.name for path in ROOT.glob("*.html") if not path.name.startswith("google"))
    files += ["style.css", "app.js", "prices.js", "catalogue.js", "media/hero-medivine.webp"]
    deadline = monotonic() + 150
    while True:
        try:
            for filename in files:
                route = "" if filename == "index.html" else filename
                with urlopen(f"{base_url.rstrip('/')}/{route}", timeout=10) as response:
                    if response.read() != (ROOT / filename).read_bytes():
                        raise ValueError(f"Previous release still serving {filename}")
            print(f"Verified {len(files)} deployed files")
            return
        except (URLError, TimeoutError, ValueError):
            if monotonic() >= deadline:
                raise
            sleep(5)


parser = ArgumentParser()
parser.add_argument("--live", help="Base URL of the Railway preview")
args = parser.parse_args()
if args.live:
    verify_live(args.live)
else:
    verify_local()
