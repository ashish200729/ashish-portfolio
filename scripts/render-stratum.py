"""Render the PDF and share card from the same typed note as the browser.

uv run --no-project --with reportlab --with fonttools --with brotli --with pymupdf python scripts/render-stratum.py
"""
from io import BytesIO
import json
import os
from datetime import datetime, timezone
from pathlib import Path
import subprocess
from xml.sax.saxutils import escape

import pymupdf
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as ReportFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
SITE = (os.environ.get('SITE_URL', '').strip() or 'https://www.ashishprajapati.site').rstrip('/')
note = json.loads(subprocess.check_output([
    'node', '--experimental-strip-types', '--input-type=module', '-e',
    'import {stratum} from "./src/data/stratum.ts";console.log(JSON.stringify(stratum))'
], cwd=ROOT))
for name, weight in [('Geist', 400), ('Medium', 550)]:
    face = TTFont(PUBLIC / 'fonts/geist-latin.woff2')
    instantiateVariableFont(face, {'wght': weight}, inplace=True)
    face.flavor = None
    buf = BytesIO()
    face.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(ReportFont(name, buf))

os.environ['SOURCE_DATE_EPOCH'] = str(int(datetime.fromisoformat(note['createdAt']).replace(tzinfo=timezone.utc).timestamp()))
# ReportLab embeds a JPEG stream directly instead of inflating the WebP into RGB.
jpeg = BytesIO()
Image.open(PUBLIC / note['cover']['src'][1:]).save(jpeg, format='JPEG', quality=90, optimize=True)
jpeg.seek(0)
art = ImageReader(jpeg)
ink, muted, green, line, cream = map(HexColor, ['#232921','#555f52','#39573f','#d2d8ca','#f1f4ec'])
author = 'Ashish Prajapati'
W, H = A4
L = 52
width = W - 2*L
refs = {item['id']: i for i,item in enumerate(note['references'],1)}
dest = PUBLIC / note['pdfUrl'][1:]
dest.parent.mkdir(parents=True, exist_ok=True)
paper = BytesIO()
c = Canvas(paper, pagesize=A4, invariant=True, pageCompression=1)
c.setTitle(note['title'])
c.setSubject('Adaptive filtered vector search in Rust. Independent working paper.')
c.setAuthor(author)
c.setCreator(author)

def label(x, y, s, size=10, face='Geist', color=ink, right=False):
    c.setFillColor(color)
    c.setFont(face,size)
    (c.drawRightString if right else c.drawString)(x,y,s)

def rule(y):
    c.setStrokeColor(line)
    c.setLineWidth(.6)
    c.line(L,y,W-L,y)

def page(n):
    global y
    label(L,H-34,'STRATUM     /     INFORMATION RETRIEVAL',8,'Medium',green)
    label(W-L,H-34,'12 DEC 2026',8,'Medium',muted,True)
    rule(H-45)
    rule(43)
    label(L,26,author+'    /    Independent working paper',8.5,'Geist',muted)
    label(W-L,26,f'{n:02d}    /    05',8.5,'Medium',green,True)
    y=H-68

def paragraph(text, size=10.4, leading=14.9, gap=8, face='Geist', color=ink):
    global y
    p=Paragraph(escape(text),ParagraphStyle('text',fontName=face,fontSize=size,leading=leading,textColor=color))
    _,height=p.wrap(width,H)
    y-=height
    p.drawOn(c,L,y)
    y-=gap

def body(items):
    for item in items:
        cites=''.join(f' [{refs[k]}]' for k in item.get('citations',[]))
        paragraph(item['text']+cites)

def table(fig):
    global y
    y-=4
    rule(y)
    y-=9
    paragraph(fig['title'],11,15,4,'Medium',green)
    paragraph(fig['description'],9.4,13,8,color=muted)
    columns=fig['columns']
    first=width*(.26 if len(columns)==5 else .32)
    dy=18
    for i,row in enumerate([columns]+fig['rows']):
        if not i:
            c.setFillColor(cream)
            c.rect(L,y-dy,width,dy,stroke=0,fill=1)
        for j,value in enumerate(row):
            x=L+6 if not j else L+first+(width-first)*j/(len(row)-1)-6
            label(x,y-12,value,8.9 if not i else 9.5,'Medium' if i==0 or j==0 else 'Geist',green if not i else ink,j>0)
        y-=dy
        rule(y)
    y-=7
    paragraph(fig['note'],9.1,13,12,color=muted)

def finish():
    if y<50: raise ValueError(f'Page {c.getPageNumber()} overflow: {y}')
    print('Page',c.getPageNumber(),'remaining',round(y-46),'pt')
    c.showPage()

page(1)
label(L,y-10,'WORKING PAPER    /    INDEPENDENT RESEARCH',9,'Medium',green)
y-=24
paragraph('Stratum and the cost',32,36,0,'Medium')
paragraph('of stopping early',32,36,14,'Medium')
paragraph(note['summary'],13,18,14,color=muted)
label(L,y-10,author,11,'Medium')
label(W-L,y-10,'December 2026',10,'Geist',muted,True)
y-=30+width/3
c.drawImage(art,L,y,width,width/3)
y-=24
paragraph('Abstract',16,20,10,'Medium')
body(note['abstract'])
y-=14
rule(y)
for i,(value,caption) in enumerate([('77.62%', 'Original recall@10'), ('98.66%', 'Balanced recall@10'), ('92.50 µs', 'Balanced p95')]):
    x=L+i*width/3
    label(x,y-30,value,21,'Medium',green)
    label(x,y-47,caption,10,'Geist',muted)
y-=61
paragraph('Held-out filter study   /   20,000 synthetic vectors, 32 dimensions, K = 10',9.5,13,16,color=muted)
paragraph('This working paper has not been peer reviewed. The last page lists references and downloadable experiment records.',9.5,14,0,color=muted)
finish()
for i in range(3):
    page(i+2)
    for j in (i*2,i*2+1):
        section=note['sections'][j]
        if j%2:y-=9
        paragraph(f"{j+1:02d}    {section['title']}",16,20,9,'Medium',green)
        body(section['paragraphs'])
        if 'figure' in section:table(section['figure'])
    finish()
page(5)
for title,links in [('References',note['references']),('Experiment records',note['records'])]:
    paragraph(title,17,21,14,'Medium',green)
    for i,item in enumerate(links,1):
        text=item['label']
        href=item['url']
        if href.startswith('/'):
            href=SITE+href
            text+='   (CSV)'
        else:text=f'[{i}]   '+text
        label(L,y-12,text,10.5,'Geist',ink)
        c.linkURL(href,(L,y-18,W-L,y+3),relative=0,thickness=0)
        y-=27
        rule(y+4)
    y-=20
paragraph('Reading the records',12,17,5,'Medium')
paragraph('All nine CSV files are embedded in this PDF. Open the attachments panel in a compatible reader to inspect them offline.',10,15,6,color=muted)
paragraph('Recall is stored as a fraction. Latencies ending in _ns are nanoseconds and those ending in _ms are milliseconds. Memory is in bytes. In the held-out results, use the size rows for the three workload comparisons. In the SIFT query file, compare the two lists of IDs as sets for each query.',10,15,0,color=muted)
finish()
c.save()

with pymupdf.open(stream=paper.getvalue(),filetype='pdf') as doc:
    for record in note['records']:
        file=PUBLIC / record['url'][1:]
        doc.embfile_add(file.name, file.read_bytes(), filename=file.name, desc=record['label'])
    doc.set_toc([[1,'Abstract',1]]+[[1,item['title'],2+i//2] for i,item in enumerate(note['sections'])]+[[1,'References and experiment records',5]])
    doc.save(dest,garbage=4,deflate=True)

# Render type as vectors over a full-width illustration for the 1200 by 630 share surface.
share=BytesIO()
c=Canvas(share,pagesize=(1200,630),invariant=True)
c.setFillColor(HexColor('#faf9f4'))
c.rect(0,0,1200,630,stroke=0,fill=1)
c.drawImage(art,0,-77,1200,400)
label(64,565,'INDEPENDENT WORKING PAPER    /    INFORMATION RETRIEVAL',18,'Medium',green)
label(1136,565,'ASHISH PRAJAPATI',18,'Medium',green,True)
label(61,464,'Stratum and the cost',76,'Medium')
label(61,385,'of stopping early',76,'Medium')
c.save()
with pymupdf.open(stream=share.getvalue(),filetype='pdf') as doc:
    doc[0].get_pixmap().save(PUBLIC/note['socialImage']['src'][1:])
