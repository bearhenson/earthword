"""Check actual CSS palette text pairs; this is not a full accessibility audit."""
from pathlib import Path
import re

css = (Path(__file__).resolve().parents[1] / 'shell.css').read_text()
base = dict(re.findall(r'--([\w]+):([^;}]+)', re.search(r':root\{([^}]+)\}', css)[1]))
colour_blind = dict(re.findall(r'--([\w]+):([^;}]+)', re.search(r':root\[data-cb\]\{([^}]+)\}', css)[1]))


def luminance(value):
    value = value.removeprefix('#')
    if len(value) == 3:
        value = ''.join(c * 2 for c in value)
    rgb = [int(value[i:i+2], 16) / 255 for i in (0, 2, 4)]
    rgb = [c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in rgb]
    return sum(c * weight for c, weight in zip(rgb, [.2126, .7152, .0722]))


for dark in (False, True):
    for cb in (False, True):
        palette = dict(base, **colour_blind) if cb else base

        def colour(name):
            value = palette[name] if not name.startswith('#') else name
            if value.startswith('light-dark('):
                value = value[11:-1].split(',')[dark].strip()
            return value

        for foreground, background in [('#fff', 'brand'), ('#fff', 'ok'),
                                       ('nearInk', 'near'), ('#fff', 'no'),
                                       ('kbInk', 'kb'), ('kbInk', 'kbFn'),
                                       ('kbInk', 'kbOn'), ('kbNoInk', 'kbNo'),
                                       ('ink', 'solid'), ('soft', 'solid')]:
            low, high = sorted([luminance(colour(foreground)), luminance(colour(background))])
            ratio = (high + .05) / (low + .05)
            assert ratio >= 4.5, (foreground, background, dark, cb, ratio)

# Text on the page over the worst photo (black in light, white in dark), at the default 50% and the setting's 60% limit.
most = int(re.search(r'id="optSee".*?max="(\d+)"', (Path(__file__).resolve().parents[1] / 'shell.js').read_text())[1])
page = dict(re.findall(r'--([\w]+):([^;}]+)', re.search(r'\nheader,main\{([^}]+)\}', css)[1] + ';' + re.search(r'\nmain\{([^}]+)\}', css)[1]))


def layer(value, dark, a, under):
    rgb, alpha = re.findall(r'rgb\(([\d ]+)/(var\(--a\)|calc\(var\(--a\) \+ \.1\))\)', value)[dark]
    a = min(1, a + (.1 if 'calc' in alpha else 0))
    return [int(c) * a + u * (1 - a) for c, u in zip(rgb.split(), under)]


for dark in (False, True):
    for see in (50, most):
        a = 1 - see / 100
        card = layer(base['panel'], dark, a, [255 * dark] * 3)
        for surface, texts in [('panel', ('ink', 'brandInk')), ('key', ('ink',)), ('kb', ('kbInk',)), ('kbFn', ('kbInk',))]:
            back = luminance('#' + ''.join(f'{round(c):02x}' for c in layer(page.get(surface, base.get(surface)), dark, a, card)))
            for text in texts:
                value = page.get(text, base[text])
                front = luminance(value[11:-1].split(',')[dark].strip())
                ratio = (max(front, back) + .05) / (min(front, back) + .05)
                assert ratio >= 4.5, ('see-through', surface, text, dark, see, ratio)
print('40 light/dark and colour-blind palette contrast checks and the see-through text checks passed')
