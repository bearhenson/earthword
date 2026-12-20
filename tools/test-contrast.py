"""Check actual CSS palette text pairs; this is not a full accessibility audit."""
from pathlib import Path
import re

html = (Path(__file__).resolve().parents[1] / 'index.html').read_text()
base = dict(re.findall(r'--([\w]+):([^;}]+)', re.search(r':root\{([^}]+)\}', html)[1]))
colour_blind = dict(re.findall(r'--([\w]+):([^;}]+)', re.search(r':root\[data-cb\]\{([^}]+)\}', html)[1]))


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
print('40 light/dark and colour-blind palette contrast checks passed')
