"""Pack authoring contract. The TV starts with up to eight rail shortcuts."""
import json
import unittest

from catalog import generate


class WorkspacePacks(unittest.TestCase):
    def test_complete_boards(self):
        packs = [p for p in json.loads(generate())["plugins"] if p["id"].startswith("pack-")]
        self.assertGreaterEqual(len(packs), 15)
        self.assertGreaterEqual(len({p['category'] for p in packs}), 12)
        for pack in packs:
            with self.subTest(pack=pack['id']):
                lines = pack["source"].splitlines()[3:]
                self.assertEqual(lines[0], 'Bar {"dock":"top"}')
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
                self.assertEqual(cells, {(44+120*c, 88+120*r) for c in range(10) for r in range(1,5)})
