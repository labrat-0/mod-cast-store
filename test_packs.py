"""Pack authoring contract. The TV starts with up to eight rail shortcuts."""
import json
import unittest

from catalog import generate, validate


class WorkspacePacks(unittest.TestCase):
    def test_scenic_bounds_and_wallpaper_names(self):
        for size, margin in [('normal',128),('compact',109),('large',154)]:
            for dock in ['left','right']:
                def example(x):
                    options = json.dumps(dict(dock=dock,size=size,wallpaper="aurora"))
                    return f'RAT 2\nModule Scene\nTitle Desk\nBar {options}\nAdd test clock {x} 208 232 112 {{}}'
                x = margin if dock == 'left' else 1280-margin-232
                self.assertEqual(validate(example(x)), 'Desk')
                with self.assertRaises(ValueError):
                    validate(example(x+(-1 if dock=='left' else 1)))
                for bad in ['../secret','https://example.com','unknown','x|aurora']:
                    with self.assertRaises(ValueError):
                        validate(example(x).replace('aurora',bad))

    def test_complete_boards(self):
        packs = [p for p in json.loads(generate())["plugins"] if p["id"].startswith("pack-")]
        self.assertGreaterEqual(len(packs), 15)
        self.assertGreaterEqual(len({p['category'] for p in packs}), 12)
        for pack in packs:
            with self.subTest(pack=pack['id']):
                lines = pack["source"].splitlines()[3:]
                bar = json.loads(lines[0].removeprefix("Bar "))
                scenic = "wallpaper" in bar
                if not scenic:
                    self.assertEqual(lines[0], 'Bar {"dock":"top"}')
                else:
                    self.assertEqual(len(lines), 5)
                    self.assertFalse(bar['feed'])
                    self.assertTrue(any(line.split()[2] in {"tile", "event", "agenda", "markets", "weather"} for line in lines[1:]))
                self.assertLessEqual(len(lines) - 1, 4)
                cells = set()
                for line in lines[1:]:
                    op, _, kind, *coords = line.partition("{")[0].split()
                    self.assertEqual(op, "Add")
                    x, y, width, height = map(int, coords)
                    self.assertEqual((x % 120, y % 120, width % 120, height % 120), (44, 88, 112, 112))
                    used = {(c, r) for c in range(x, x+width, 120) for r in range(y, y+height, 120)}
                    self.assertFalse(used & cells)
                    cells.update(used)
                    if kind == "pip":
                        self.assertLess(abs(width / height - 16 / 9), .02)
                available = {(44+120*c, 88+120*r) for c in range(10) for r in range(1,5)}
                if scenic:
                    self.assertTrue(cells < available)
                    self.assertGreaterEqual(len(available - cells), 10)
                    if bar["dock"] != "top":
                        self.assertTrue(all(164 <= x <= 1004 for x, _ in cells))
                else:
                    self.assertEqual(cells, available)
