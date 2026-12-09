"""Add SEO tags to every page without touching the visible design.

Sets each page's <title> and meta description, and inserts one marked block
into <head> (canonical, Open Graph, GSC verification, Google Tag Manager,
favicon and JSON-LD) plus the GTM <noscript> after <body>. Also writes
sitemap.xml. Safe to run again: it replaces its own marked blocks.
Run after build-service-pages.py (that script calls this one).
"""
import json
import re
from datetime import date
from html import escape
from pathlib import Path

SITE = Path(__file__).resolve().parent
DOMAIN = "https://sanshabeautylounge.com"
NAME = "SanSha A Beauty Lounge"
ALT_NAMES = ["SanSha Beauty Lounge", "SanSha Parlour", "SanSha Beauty Salon"]
GTM_ID = "GTM-TNQJ5FLL"
GSC_META = "EcG3z_LiiugVp7Pq_E_8TK0lFiGBICYvk-e5kDGkXPI"
PHONE = "+92-91-5839119"
WHATSAPP = "+92-313-9333377"
ADDRESS = {
    "@type": "PostalAddress",
    "streetAddress": "Deans Hights, Phase 2",
    "addressLocality": "Hayatabad, Peshawar",
    "addressRegion": "Khyber Pakhtunkhwa",
    "postalCode": "25124",
    "addressCountry": "PK",
}
SOCIALS = [
    "https://www.instagram.com/sanshaabeautylounge/",
    "https://www.facebook.com/SanshaAbeautylounge/",
    "https://www.tiktok.com/@sanshaabeautylounge",
]

# file: (path, title, description, image, alt for the page's main image)
PAGES = {
    "index.html": ("/", "SanSha A Beauty Lounge | Salon & Parlour in Hayatabad, Peshawar",
        "SanSha A Beauty Lounge: beauty salon and parlour at Deans Hights, Phase 2, Hayatabad, Peshawar. Hair, keratin, gel nails, BIAB, lashes, bridal makeup and waxing.",
        "hero-medivine.webp", "SanSha Beauty Lounge salon in Hayatabad, Peshawar"),
    "services.html": ("/services", "Salon & Parlour Services in Hayatabad, Peshawar | SanSha",
        "Hair, nails, brows, lashes, bridal makeup and waxing at SanSha Beauty Lounge, Hayatabad Phase 2, Peshawar. See every treatment and book on WhatsApp.",
        "studio.webp", None),
    "hair.html": ("/hair", "Hair Salon in Peshawar: Cuts, Colour & Keratin | SanSha",
        "Ladies' and men's haircuts, hair colour, balayage, highlights, keratin, perms, blow dry and extensions at SanSha A Beauty Lounge, Hayatabad, Peshawar.",
        "hair.webp", "Hair styling at SanSha Beauty Lounge, Peshawar"),
    "nails.html": ("/nails", "Nail Salon in Peshawar: Gel, BIAB & Mani-Pedi | SanSha",
        "Manicure, pedicure, gel polish, BIAB builder gel and nail extensions at SanSha A Beauty Lounge, Hayatabad, Peshawar. Walk in or book on WhatsApp.",
        "nails-hands.webp", "Almond nails with nail art at SanSha Beauty Lounge, Peshawar"),
    "brows-lashes.html": ("/brows-lashes", "Lash Lift, Extensions & Threading in Peshawar | SanSha",
        "Eyebrow threading, brow and lash lift and tint, and eyelash extensions at SanSha Beauty Lounge, Hayatabad, Peshawar.",
        "brows.webp", "Eyebrow and lash treatment at SanSha Beauty Lounge, Peshawar"),
    "makeup.html": ("/makeup", "Bridal & Party Makeup in Peshawar | SanSha Beauty Lounge",
        "Bridal makeup, wedding hair up and occasion makeup at SanSha Beauty Lounge in Hayatabad, Peshawar. Ask for a quote on WhatsApp.",
        "makeup.webp", "Bridal makeup at SanSha Beauty Lounge, Peshawar"),
    "waxing.html": ("/waxing", "Waxing in Hayatabad, Peshawar | SanSha Beauty Lounge",
        "Ladies' face and body waxing at SanSha Beauty Lounge, Deans Hights, Hayatabad Phase 2, Peshawar. Book on WhatsApp.",
        "waxing.webp", "Waxing treatment at SanSha Beauty Lounge, Peshawar"),
    "prices.html": ("/prices", "Salon Price List Peshawar (PKR) | SanSha A Beauty Lounge",
        "Browse hair, nails, lashes, makeup and waxing treatments at SanSha Beauty Lounge, Hayatabad, and request current prices in PKR on WhatsApp.",
        "cover.webp", None),
    "gallery.html": ("/gallery", "SanSha A Beauty Lounge Photos | Hair, Nails & Makeup",
        "Photos of hair, nails, lashes and bridal makeup by SanSha Beauty Lounge in Hayatabad, Peshawar.",
        "cover.webp", None),
    "about.html": ("/about", "About SanSha A Beauty Lounge | Hayatabad, Peshawar",
        "SanSha Beauty Lounge is a hair and beauty salon at Deans Hights, Phase 2, Hayatabad, Peshawar: hair, nails, brows, lashes, makeup and waxing under one roof.",
        "studio.webp", None),
    "contact.html": ("/contact", "SanSha Parlour Contact Number & Location | Hayatabad",
        "Find SanSha Beauty Lounge at Deans Hights, Phase 2, Hayatabad, Peshawar 25124. Call 091-5839119 or WhatsApp 0313 9333377 to book.",
        "studio.webp", None),
}
SERVICE_PAGES = {"hair.html": "Hair", "nails.html": "Nails", "brows-lashes.html": "Brows & lashes",
                 "makeup.html": "Makeup", "waxing.html": "Waxing"}

START, END = "<!-- seo:start -->", "<!-- seo:end -->"
NS_START, NS_END = "<!-- gtm-ns:start -->", "<!-- gtm-ns:end -->"


def salon():
    return {
        "@type": "BeautySalon",
        "@id": f"{DOMAIN}/#salon",
        "name": NAME,
        "alternateName": ALT_NAMES,
        "url": f"{DOMAIN}/",
        "logo": f"{DOMAIN}/media/sansha-logo.jpg",
        "image": f"{DOMAIN}/media/hero-medivine.webp",
        "telephone": PHONE,
        "address": ADDRESS,
        "areaServed": {"@type": "City", "name": "Peshawar"},
        "sameAs": SOCIALS,
        "contactPoint": {"@type": "ContactPoint", "telephone": WHATSAPP,
                         "contactType": "customer service", "contactOption": "WhatsApp"},
    }


def schema(file, path, title, description):
    url = DOMAIN + path
    graph = []
    if file == "index.html":
        graph += [salon(), {"@type": "WebSite", "@id": f"{DOMAIN}/#website", "url": f"{DOMAIN}/",
                            "name": NAME, "publisher": {"@id": f"{DOMAIN}/#salon"}}]
    elif file == "contact.html":
        graph.append(salon())
    if file in SERVICE_PAGES:
        graph.append({"@type": "Service", "name": f"{SERVICE_PAGES[file]} in Peshawar",
                      "serviceType": SERVICE_PAGES[file], "url": url, "description": description,
                      "provider": {"@id": f"{DOMAIN}/#salon"},
                      "areaServed": {"@type": "City", "name": "Peshawar"}})
    if file != "index.html":
        crumbs = [("Home", "/")]
        if file in SERVICE_PAGES:
            crumbs.append(("Services", "/services"))
        crumbs.append((title.split(" | ")[0] if file not in SERVICE_PAGES else SERVICE_PAGES[file], path))
        graph.append({"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": DOMAIN + p}
            for i, (n, p) in enumerate(crumbs)]})
    data = {"@context": "https://schema.org", "@graph": graph}
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def head_block(file, path, title, description, image):
    url = DOMAIN + path
    img = f"{DOMAIN}/media/{image}"
    e = lambda s: escape(s, quote=True)
    lines = [
        START,
        f'  <link rel="canonical" href="{url}">',
        '  <meta name="robots" content="index, follow, max-image-preview:large">',
        f'  <meta name="google-site-verification" content="{GSC_META}">',
        '  <link rel="icon" href="favicon.ico" sizes="any">',
        '  <meta property="og:type" content="website">',
        f'  <meta property="og:site_name" content="{NAME}">',
        '  <meta property="og:locale" content="en_PK">',
        f'  <meta property="og:title" content="{e(title)}">',
        f'  <meta property="og:description" content="{e(description)}">',
        f'  <meta property="og:url" content="{url}">',
        f'  <meta property="og:image" content="{img}">',
        '  <meta name="twitter:card" content="summary_large_image">',
        '  <meta name="geo.region" content="PK-KP">',
        '  <meta name="geo.placename" content="Hayatabad, Peshawar">',
        '  <link rel="preconnect" href="https://www.googletagmanager.com">',
        "  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});"
        "var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;"
        f"j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);}})(window,document,'script','dataLayer','{GTM_ID}');</script>",
    ]
    lines.append(f'  <script type="application/ld+json">{schema(file, path, title, description)}</script>')
    lines.append("  " + END)
    return "\n".join(lines)


NOSCRIPT = (f'{NS_START}<noscript><iframe src="https://www.googletagmanager.com/ns.html?id={GTM_ID}" '
            f'height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>{NS_END}')


def apply():
    for file, (path, title, description, image, alt) in PAGES.items():
        p = SITE / file
        s = p.read_text(encoding="utf-8-sig")
        s = re.sub(r"\s*" + re.escape(START) + r".*?" + re.escape(END), "", s, flags=re.S)
        s = re.sub(re.escape(NS_START) + r".*?" + re.escape(NS_END) + r"\n?", "", s, flags=re.S)
        s, n = re.subn(r"<title>[^<]*</title>", f"<title>{escape(title, quote=False)}</title>", s, count=1)
        assert n == 1, file
        s, n = re.subn(r'<meta name="description" content="[^"]*">',
                       f'<meta name="description" content="{escape(description, quote=True)}">', s, count=1)
        assert n == 1, file
        s = s.replace("</title>", "</title>\n" + head_block(file, path, title, description, image), 1)
        s, n = re.subn(r"(<body[^>]*>)\n", r"\1\n" + NOSCRIPT + "\n", s, count=1)
        assert n == 1, file
        if alt:  # the page's main image only; same look, better image search
            target = "media/" + image
            s = re.sub(r'(<img src="' + re.escape(target) + r'" alt=")[^"]*(")',
                       lambda m: m.group(1) + escape(alt, quote=True) + m.group(2), s, count=1)
        p.write_text(s, encoding="utf-8")

    today = date.today().isoformat()
    urls = "\n".join(
        f"  <url><loc>{DOMAIN}{path}</loc><lastmod>{today}</lastmod></url>"
        for path, *_ in PAGES.values())
    (SITE / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "\n</urlset>\n",
        encoding="utf-8")


if __name__ == "__main__":
    apply()
    print(f"SEO tags applied to {len(PAGES)} pages; sitemap.xml written")
