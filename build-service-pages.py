"""Rebuild the five service detail pages from the shared price catalogue."""
import json
import re
from html import escape
from pathlib import Path

site = Path(__file__).resolve().parent
overview = (site / "services.html").read_text(encoding="utf-8-sig")
header, rest = overview.split('  <main id="main">', 1)
footer = rest.split("  </main>", 1)[1]
source = (site / "catalogue.js").read_text(encoding="utf-8-sig").strip()
catalogue = json.loads(source.removeprefix("const catalogue = ").removesuffix(";"))

categories = (
    ("hair", "Hair", "Cuts, colour and keratin", "hair"),
    ("nails", "Nails", "Manicures, pedicures, gel and nail art", "nails-hands"),
    ("brows-lashes", "Brows & lashes", "Threading, tints, lifts and extensions", "brows"),
    ("makeup", "Makeup", "Bridal and party makeup", "makeup"),
    ("waxing", "Waxing", "Ladies' face and body waxing", "waxing"),
)
pages = {slug: f"{slug}.html" for slug, *_ in categories}

def group_id(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")

def render_group(group):
    name = escape(group["name"])
    treatments = []
    for service in group["services"]:
        variants = []
        for variant in service["variants"]:
            label = escape(variant["name"] or "Ask for details")
            variants.append(f'            <div class="variant"><span>{label}</span></div>')
        treatments.append("\n".join([
            '          <article class="treatment">',
            f'            <h3>{escape(service["name"])}</h3>',
            *variants,
            '          </article>',
        ]))
    return "\n".join([
        f'        <section class="detail-group" id="{group_id(group["name"])}">',
        f'          <h2>{name}</h2>',
        *treatments,
        '        </section>',
    ])

for slug, title, description, image in categories:
    groups = [g for g in catalogue if g["category"] == title.upper()]
    assert groups, title
    name = escape(title)
    page_header = header.replace("<title>Services |", f"<title>{name} |")
    page_header = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{name} treatment options at SanSha Beauty Lounge.">', page_header)
    page_header = page_header.replace('href="services.html" aria-current="page"', 'href="services.html"')
    category_nav = " ".join(
        f'<a href="{pages[key]}"' + (' aria-current="page"' if key == slug else '') + f'>{escape(label)}</a>'
        for key, label, *_ in categories
    )
    group_nav = "\n".join(
        f'          <a href="#{group_id(g["name"])}">{escape(g["name"])}</a>' for g in groups
    )
    content = f"""  <main class="wrap service-detail" id="main">
    <a class="text-link" href="services.html"><span aria-hidden="true">←</span> All services</a>
    <section class="detail-hero">
      <div>
        <h1>{name}</h1>
        <p>{escape(description)}</p>
        <a class="button gold" href="https://wa.me/923139333377">Book on WhatsApp <span aria-hidden="true">↗</span></a>
      </div>
      <img src="media/{image}.webp" alt="">
    </section>
    <nav class="detail-categories" aria-label="Service categories">{category_nav}</nav>
    <div class="detail-catalogue">
      <div>
        <p class="eyebrow">Treatments &amp; prices</p>
        <nav class="detail-groups" aria-label="{name} treatment groups">
{group_nav}
        </nav>
      </div>
      <div>
{chr(10).join(map(render_group, groups))}
        <p class="price-note">Request a quote in Pakistani rupees (PKR), and confirm treatment options and availability with SanSha.</p>
      </div>
    </div>
  </main>"""
    (site / pages[slug]).write_text(page_header + content + footer, encoding="utf-8")

import seo  # keeps titles, canonicals, schema and GTM on the regenerated pages
seo.apply()
