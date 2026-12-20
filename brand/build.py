#!/usr/bin/env python3
"""Earthword brand builder: writes every logo and icon file from one design.

Usage (from the repo root):
  python3 brand/build.py path/to/Fredoka-Bold.ttf path/to/Fredoka-Medium.ttf
Then render the PNGs (see brand/BRAND.md, "Rebuilding the files").

Needs fontTools (pip install fonttools). Letters are turned into outlines,
so the SVGs look right anywhere, even where the Fredoka font isn't loaded.
"""
import os,sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONT=TTFont(sys.argv[1])
def glyph(ch,size=50,cx=50,base=62,font=FONT):
    """Outline of one letter, centred on a 100x100 tile like the game's text."""
    gs=font.getGlyphSet();g=gs[font.getBestCmap()[ord(ch)]];k=size/font['head'].unitsPerEm;w=g.width*k
    pen=SVGPathPen(gs);g.draw(TransformPen(pen,(k,0,0,-k,cx-w/2,base)))
    return pen.getCommands()

TAGLINE='A little word. A bigger world.'
TAGFONT=TTFont(sys.argv[2])
def tagline(ink='#000'):
    """Fredoka has no italic face; preserve Scott's approved 12-degree oblique."""
    size=32
    widths=[TAGFONT.getGlyphSet()[TAGFONT.getBestCmap()[ord(ch)]].width*size/TAGFONT['head'].unitsPerEm for ch in TAGLINE]
    assert sum(widths)<=500, 'Tagline must fit the logo with comfortable side margins'
    x=(540-sum(widths))/2
    paths=[]
    for ch,width in zip(TAGLINE,widths):
        paths.append(glyph(ch,size,x+width/2,269,TAGFONT))
        x+=width
    return f'<g class="tagline" fill="{ink}" transform="translate(-3 269) skewX(-12) translate(0 -269)"><path d="'+''.join(paths)+'"/></g>'

def earth(i,x=0,y=0,s=100,detail=True):
    k=s/100
    clouds=(f'<rect width="100" height="100" filter="url(#{i}n)" opacity=".95"/><g fill="none" stroke="#fff" stroke-linecap="round" filter="url(#{i}b)" opacity=".55"><path d="M22 22c10-7 24-8 32-3s6 13-2 14-11-5-6-8" stroke-width="2.4"/><path d="M66 42c7-2 13 1 14 7s-4 9-9 7" stroke-width="2"/></g>' if detail else
            '<g fill="#fff" opacity=".85"><ellipse cx="40" cy="24" rx="20" ry="5"/><ellipse cx="72" cy="50" rx="12" ry="5"/><ellipse cx="58" cy="80" rx="16" ry="4.5"/></g>')
    return f'''<g transform="translate({x} {y}) scale({k})"><defs><radialGradient id="{i}o" cx="38%" cy="34%" r="75%"><stop offset="0" stop-color="#4f8fc4"/><stop offset=".45" stop-color="#22558f"/><stop offset="1" stop-color="#0a1f44"/></radialGradient><radialGradient id="{i}l" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#d9a56e"/><stop offset="1" stop-color="#9c5f35"/></radialGradient><radialGradient id="{i}s" cx="32%" cy="28%" r="80%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient><linearGradient id="{i}r" x1="0" y1="0" x2="1" y2="1"><stop offset=".5" stop-color="#bfe3ff" stop-opacity="0"/><stop offset="1" stop-color="#d8f0ff" stop-opacity=".95"/></linearGradient><clipPath id="{i}c"><circle cx="50" cy="50" r="48"/></clipPath><filter id="{i}b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.1"/></filter><filter id="{i}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".05 .07" numOctaves="4" seed="11"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.6 0 0 0 -1.15"/></filter></defs><circle cx="50" cy="50" r="48" fill="url(#{i}o)"/><g clip-path="url(#{i}c)"><path d="M4 56c2-5 6-8 11-9l4-4c3-1 5 1 7-1l3-3c2 0 2 3 4 4 2 1 3-3 5-4 2 2 2 6 4 8 3 3 6 6 6 11 0 5-3 9-7 12-3 2-6 2-8 0-2-2-4-1-6-3-3-1-6 1-9 0-4-1-6-4-9-5-3-1-6-1-7-4z" fill="url(#{i}l)"/><path d="M30 79c2 0 3 2 2 3-2 1-3 0-3-2z" fill="#b97a48"/>{clouds}<circle cx="50" cy="50" r="48" fill="url(#{i}s)"/></g><circle cx="50" cy="50" r="47.6" fill="none" stroke="url(#{i}r)" stroke-width="{1.6 if detail else 3}"/></g>'''
C={'ok':('#55a05a','#3f7f45'),'no':('#878d86','#6c726b'),'near':('#e6b021','#b98a12'),'sky':('#2b5f99','#1b406c')}
def tile(x,y,s,ch,c):
    f,d=C[c];k=s/100
    t=f'<path d="{glyph(ch)}" fill="#fff"/>' if ch else ''
    return f'<g transform="translate({x} {y}) scale({k})"><rect y="8" width="100" height="92" rx="24" fill="{d}"/><rect width="100" height="90" rx="24" fill="{f}"/>{t}</g>'
def board(p):
    top=''.join(tile(j*110,0,100,ch,c) for j,(ch,c) in enumerate(zip('EARTH',['no','ok','ok','no','ok'])))
    bot=''
    for j,(ch,c) in enumerate(zip('W RD',['ok','sky','near','ok'])):
        bot+=tile(j*110,0,100,ch,c)+(earth(p,j*110+6,2,88) if j==1 else '')
    return f'<g>{top}</g><g transform="translate(55 114)">{bot}</g>'
def icontile(p,detail):  # Earth tile, 100x100
    return tile(0,0,100,'','ok')+earth(p,9,4,82,detail)

def board(p):
    """EARTH over W(Earth)RD: the main logo, 540x214."""
    top=''.join(tile(j*110,0,100,ch,c) for j,(ch,c) in enumerate(zip('EARTH',['no','ok','ok','no','ok'])))
    bot=''
    for j,(ch,c) in enumerate(zip('W RD',['ok','sky','near','ok'])):
        bot+=tile(j*110,0,100,ch,c)+(earth(p,j*110+6,2,88) if j==1 else '')
    return f'<g>{top}</g><g transform="translate(55 114)">{bot}</g>'
def icontile(p,detail=True):
    """The Earth tile: the small mark, 100x100."""
    return tile(0,0,100,'','ok')+earth(p,9,4,82,detail)
def appicon(p):
    """Full-bleed square for home screens (the OS rounds the corners)."""
    return (f'<defs><radialGradient id="{p}h" cx="30%" cy="20%" r="90%"><stop offset="0" stop-color="#fff" stop-opacity=".18"/>'
            f'<stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100" height="100" fill="#3f7f45"/>'
            f'<rect width="100" height="93" fill="#55a05a"/><rect width="100" height="93" fill="url(#{p}h)"/>{earth(p,15,12,70)}')

X='xmlns="http://www.w3.org/2000/svg"'
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(here)
def w(path,body): open(path,'w').write(body+'\n');print('wrote',os.path.relpath(path,root))
w(f'{here}/logo.svg',f'<svg {X} viewBox="0 0 540 288" role="img" aria-label="Earthword. {TAGLINE}">{board("b")}{tagline()}</svg>')
w(f'{here}/mark.svg',f'<svg {X} viewBox="0 0 100 100" role="img" aria-label="Earthword">{icontile("m")}</svg>')
w(f'{here}/mark-small.svg',f'<svg {X} viewBox="0 0 100 100" role="img" aria-label="Earthword">{icontile("s",False)}</svg>')
w(f'{here}/app-icon.svg',f'<svg {X} viewBox="0 0 100 100" width="1024" height="1024">{appicon("a")}</svg>')
w(f'{here}/banner.svg',f'<svg {X} viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="Earthword. {TAGLINE}"><defs><radialGradient id="bg" cx="50%" cy="35%" r="110%"><stop offset="0" stop-color="#1a3360"/><stop offset=".7" stop-color="#050a14"/></radialGradient></defs><rect width="1200" height="630" fill="url(#bg)"/><g transform="translate(150 75) scale(1.6667)">{board("o")}{tagline("#fff")}</g></svg>')
w(f'{root}/icon.svg',f'<svg {X} viewBox="0 0 100 100">{icontile("f")}</svg>')
