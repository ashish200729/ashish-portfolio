"""Render the one-page résumé. Contact details, dates, and education come from the site's own data, so they can't disagree.

uv run --no-project --with reportlab --with fonttools --with brotli python scripts/render-resume.py
"""
from io import BytesIO
import json
import os
from pathlib import Path
import subprocess
from xml.sax.saxutils import escape

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as ReportFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
SITE = (os.environ.get('SITE_URL', '').strip() or 'https://www.ashishprajapati.site').rstrip('/')
data = json.loads(subprocess.check_output([
    'node', '--experimental-strip-types', '--input-type=module', '-e',
    'import {PROFILE} from "./src/data/profile.ts";import {EXPERIENCE,EDUCATION} from "./src/data/experience.ts";import {PROJECTS} from "./src/data/projects.ts";'
    'console.log(JSON.stringify({profile:PROFILE,jobs:EXPERIENCE,education:EDUCATION,projects:PROJECTS.map(({slug,period})=>({slug,period}))}))',
], cwd=ROOT))
profile = data['profile']
job_period = {item['id']: item['period'] for item in data['jobs']}
project_period = {item['slug']: item['period'] for item in data['projects']}

for name, weight in [('Geist', 400), ('Medium', 600)]:
    face = TTFont(ROOT / 'public/fonts/geist-latin.woff2')
    instantiateVariableFont(face, {'wght': weight}, inplace=True)
    face.flavor = None
    # Two weights with one PostScript name make PDF viewers draw both with the first.
    for record in face['name'].names:
        if record.nameID in (4, 6):
            record.string = f'Geist-{name}'
    buffer = BytesIO()
    face.save(buffer)
    buffer.seek(0)
    pdfmetrics.registerFont(ReportFont(name, buffer))

INK, MUTED, LINE = HexColor('#232521'), HexColor('#5b5f57'), HexColor('#d9dbd3')
W, H = A4
LEFT = 46
WIDTH = W - 2 * LEFT
SIZE, LEADING = 9.4, 13.7

# (title, role, period, link, bullets)
EXPERIENCE = [
    ('Hooman Digital', 'AI/ML Intern, remote', job_period['hooman-digital'], 'https://www.hooman.digital', [
        'Built and shipped the Next.js product website for Lori, a desktop workspace for running coding agents.',
        'Contribute to Lori’s local-first desktop backend in Tauri and Rust: multi-agent coding sessions, MCP configuration, and session management.',
    ]),
    ('Contract work', 'Full-stack developer, remote', job_period['contract'], None, [
        'Extended the open-source bolt.diy app builder into a paid product: PostgreSQL, sign-in, role-based access, subscriptions, payments, and AI credit tracking.',
    ]),
    ('InfoLabz', 'Machine Learning Intern', job_period['infolabz'], None, [
        'Prepared data, then trained and evaluated models in Python with a mentor.',
    ]),
    ('Sofcon India', 'Python Intern', job_period['sofcon'], None, []),
]
PROJECTS = [
    ('Orbit Editor', 'Open-source AI code editor', project_period['orbit-editor'], f'{SITE}/projects/orbit-editor', [
        '2,000+ downloads, 68 GitHub stars, and 16 public releases. A fork of Void and VS Code; I built the subagents, Plan mode, semantic code search, browser tools, and signed updates.',
        'Designed a self-hosted runner that owns the agent loop, so tasks continue after the editor closes. Each task runs in its own locked-down Docker container, and provider keys stay encrypted on the runner. Covered by 239 tests.',
    ]),
    ('MusterBot', 'Desktop app for a team of AI agents, private beta', project_period['musterbot'], 'https://www.musterbot.xyz', [
        'Put Claude Code, Codex, and Gemini CLI behind one event model, so a bot can switch engines mid-conversation. State rebuilds from an append-only log, and access limits come from the engine’s sandbox, not the prompt.',
    ]),
    ('Stratum', 'Vector database in Rust, with a working paper', project_period['stratum'], f'{SITE}/research/stratum', [
        'Raised filtered recall@10 from 77.62% to 98.66% on held-out queries while cutting p95 latency from 176.3 to 92.5\u00a0µs, with a planner that estimates what a search would miss. Serves one million vectors in 149 MB.',
    ]),
    ('Ventmark', 'Startup directory with verified numbers', project_period['ventmark'], 'https://useventmark.com', [
        '130+ startups from 25 countries and regions. Built the web app, API, admin console, billing, and domain and revenue verification.',
    ]),
    ('Milkey AI', 'Hosted MCP server for agent skills, now offline', project_period['milkey-ai'], f'{SITE}/projects/milkey-ai', [
        'Built the MCP server in Go, a REST API, and a TypeScript SDK. 2,000+ users at launch.',
    ]),
]
SKILLS = [
    ('Languages', 'TypeScript, JavaScript, Python, Rust, Go, SQL'),
    ('AI', 'MCP, Claude Agent SDK, agent orchestration, tool sandboxing, evals, model fine-tuning'),
    ('Backend', 'Node.js, NestJS, Hono, Express, PostgreSQL, SQLite, MySQL, MongoDB, Redis, Docker, Linux'),
    ('Interfaces', 'React, Next.js, Electron, Tauri, Tailwind CSS'),
]

output = ROOT / 'public' / profile['resume'].lstrip('/')
c = Canvas(str(output), pagesize=A4, invariant=True, pageCompression=1)
c.setTitle(f"{profile['name']} – Résumé")
c.setAuthor(profile['name'])
c.setSubject(profile['jobTitle'])
c.setCreator(profile['name'])
c.setLang('en') if hasattr(c, 'setLang') else None
y = H - 60


def text(x, value, size=SIZE, font='Geist', color=INK, right=False, url=None, track=0):
    """Draw one line and return its width."""
    width = pdfmetrics.stringWidth(value, font, size) + track * len(value)
    x = x - width if right else x
    c.setFillColor(color)
    c.setFont(font, size)
    c.drawString(x, y, value, charSpace=track)
    if url:
        c.linkURL(url, (x, y - 3, x + width, y + size), relative=0, thickness=0)
    return width


def paragraph(value, x=LEFT, width=WIDTH, color=INK, bullet=False):
    global y
    style = ParagraphStyle('p', fontName='Geist', fontSize=SIZE, leading=LEADING, textColor=color)
    block = Paragraph(escape(value), style)
    indent = 10 if bullet else 0
    _, height = block.wrap(width - indent, H)
    if bullet:
        c.setFillColor(MUTED)
        c.circle(x + 2, y + 3, 1.05, stroke=0, fill=1)
    block.drawOn(c, x + indent, y + LEADING - 2.9 - height)
    y -= height


def section(title):
    global y
    y -= 7
    c.setStrokeColor(LINE)
    c.setLineWidth(0.6)
    c.line(LEFT, y + 7, W - LEFT, y + 7)
    y -= 9
    text(LEFT, title, 9.6, 'Medium', MUTED)
    y -= 16


def entry(title, detail, period, url, bullets):
    global y
    used = text(LEFT, title, 10, 'Medium', url=url)
    text(LEFT + used + 7, detail, SIZE, color=MUTED)
    text(W - LEFT, period, 8.6, color=MUTED, right=True)
    y -= 14.6
    for item in bullets:
        paragraph(item, bullet=True)
    y -= 6


text(LEFT, profile['name'], 23, 'Medium', track=-0.55)
y -= 17
text(LEFT, profile['jobTitle'], 10.6, color=MUTED)
y -= 17
x = LEFT
bare = lambda url: url.split('://')[1].removeprefix('www.').rstrip('/')
contacts = [(profile['email'], f"mailto:{profile['email']}"), (bare(SITE), SITE), (bare(profile['github']), profile['github']), ('LinkedIn', profile['linkedin']), (profile['location'], None)]
for index, (label, url) in enumerate(contacts):
    if index:
        x += text(x, '  ·  ', 9, color=MUTED)
    x += text(x, label, 9, url=url)
y -= 20
paragraph('I build AI agents and the infrastructure they run on: an AI code editor, a self-hosted agent runner, a desktop app for teams of agents, and a vector database. I take products from first sketch to public release. ' + profile['availability'] + '.')

section('Experience')
for item in EXPERIENCE:
    entry(*item)
section('Projects')
for item in PROJECTS:
    entry(*item)
section('Education')
for item in data['education']:
    used = text(LEFT, item['title'], 10, 'Medium')
    if item.get('detail'):
        text(LEFT + used + 7, item['detail'], color=MUTED)
    text(W - LEFT, item['period'], 8.6, color=MUTED, right=True)
    y -= 15
y -= 1
section('Skills')
for label, items in SKILLS:
    text(LEFT, label, color=MUTED)
    if LEFT + 62 + text(LEFT + 62, items) > W - LEFT:
        raise SystemExit(f'The {label} skills line runs past the margin. Shorten it.')
    y -= 13.4

if y < 30:
    raise SystemExit(f'The résumé no longer fits on one page (y={y:.0f}). Shorten it.')
c.showPage()
c.save()
print(f'{output.relative_to(ROOT)}: one page, {y:.0f} pt left at the bottom')
