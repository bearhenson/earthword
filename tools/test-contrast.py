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


def mix(top, under, amount):
    top = [int(top[i:i+2], 16) for i in (1, 3, 5)] if len(top) == 7 else [int(c * 2, 16) for c in top[1:]]
    return [t * amount + u * (1 - amount) for t, u in zip(top, under)]


# Text at 50% see-through, a little past the 45% default, over the worst photo: black in light mode, white in dark mode.
# Further up, letters rely on the glow in their old background colour, so that pair is what has to stand out.
shell = (Path(__file__).resolve().parents[1] / 'shell.js').read_text()
assert re.search(r'id="optSee".*?min="0" max="100"', shell), 'the see-through slider goes all the way'
for dark in (False, True):
    def colour(name):
        value = base[name]
        return value[11:-1].split(',')[dark].strip() if value.startswith('light-dark(') else value

    def contrast(text, back):
        low, high = sorted([luminance(colour(text)), back])
        return (high + .05) / (low + .05)

    card = mix(colour('solid'), [255 * dark] * 3, .5)
    for text, surface in [('ink', 'solid'), ('soft', 'solid'), ('brandInk', 'solid'), ('ink', 'key'), ('kbInk', 'kb'), ('kbInk', 'kbFn')]:
        back = luminance('#' + ''.join(f'{round(c):02x}' for c in mix(colour(surface), card, .5)))
        assert contrast(text, back) >= 4.5, ('see-through', text, surface, dark, contrast(text, back))
    for text in ('ink', 'soft', 'brandInk', 'kbInk'):
        assert contrast(text, luminance(colour('solid'))) >= 4.5, ('glow', text, dark)
print('40 light/dark and colour-blind palette contrast checks and the see-through text checks passed')
