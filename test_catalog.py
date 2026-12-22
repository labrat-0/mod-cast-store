import json
import unittest

from catalog import ROOT, TARGETS, generate, validate


class CatalogTests(unittest.TestCase):
    def test_catalog_roundtrip(self):
        data = generate()
        self.assertEqual(data, (ROOT / "catalog.json").read_text())
        for plugin in json.loads(data)["plugins"]:
            self.assertEqual(plugin["source"].encode(), (ROOT / "plugins" / (plugin["id"] + ".rat")).read_bytes())

    def test_reject_bad_edits(self):
        for directive in [
            "Clear", "Remove x", "Edit x {}", "Tend x", "Run hello", "Add x shell 0 60 100 100 {}",
            'Add x image 0 60 100 100 {"uri":"https://example.org/a.png"}',
            'Add x image 0 60 100 100 {"uri":"pkg:/images/../a.png"}',
            'Add x clock 0 60 100 100 {"seconds":0}', 'Add x panel 0 60 100 100 {"border":true}',
            'Add x panel 0 60 100 100 {"border":2,"border":4}', 'Add x koi 0 60 100 100 {"fish":5}',
            'Add x text 0 60 100 100 {}', 'Add x focus 0 60 100 100 {"minutes":181}',
            'Add x panel 1250 60 100 100 {}', 'Add x clock 0 0 100 100 {}',
            'Bar {"dock":"left"}\nAdd x panel 20 90 200 200 {}',
            'Add x pip 300 60 320 180 {}\nAdd y pip 640 60 320 180 {}',
            'Add x panel 300 60 320 180 {}\nAdd x panel 640 60 320 180 {}',
        ]:
            with self.subTest(directive=directive), self.assertRaises(ValueError):
                validate("RAT 2\nModule Scene\nTitle Test\n" + directive)

    def test_tv_widgets(self):
        for kind in ("month", "dayprogress", "yearprogress", "track", "utc", "headlines"):
            src = f"RAT 2\nModule Scene\nTitle Dashboard\nAdd data {kind} 44 208 352 232 "
            validate(src + '{"size":18,"role":"text"}')
            for invalid in ['{"size":15}', '{"role":"blue"}', '{"text":"bad"}', '{"format":"24"}']:
                with self.subTest(kind=kind, props=invalid), self.assertRaises(ValueError):
                    validate(src + invalid)
        validate('RAT 2\nModule Scene\nTitle Shortcut\nAdd go tile 44 88 88 80 {"target":"today"}')
        for target in TARGETS:
            validate('RAT 2\nModule Scene\nTitle Shortcut\nAdd go tile 44 88 232 112 ' + json.dumps({"target": target}))
        for line in [
            'Add go tile 44 88 232 112 {}',
            'Add go tile 44 88 87 80 {"target":"watch"}',
            'Add go tile 44 88 88 79 {"target":"watch"}',
            'Add go tile 44 88 232 112 {"target":"shutdown"}',
            'Add go tile 44 88 232 112 {"target":[]}',
            'Add go tile 44 88 232 112 {"target":"tools","size":30}',
            'Add now seconds 44 208 232 112 {"born":0}',
            'Add day weekday 44 208 232 112 {"size":121}',
            'Add next-event event 44 208 232 112 {"role":"purple"}',
            'Add line quote 44 208 232 112 {}',
            'Add line quote 44 208 232 112 ' + json.dumps({"text": "x" * 81}),
        ]:
            with self.subTest(line=line), self.assertRaises(ValueError):
                validate("RAT 2\nModule Scene\nTitle Invalid\n" + line)

    def test_categories_and_new_widgets(self):
        # The store grew categories, score and market widgets with the TV's 0.172 scene types.
        from catalog import CATEGORIES
        plugins = json.loads(generate())["plugins"]
        self.assertTrue(all(p["category"] in CATEGORIES for p in plugins))
        validate('RAT 2\nModule Scene\nTitle Score\nAdd s score 44 208 232 112 {"text":"Home","value":3}')
        validate('RAT 2\nModule Scene\nTitle Quotes\nAdd q markets 44 208 352 112 {"size":24}')
        for line in ['Add s score 44 208 232 112 {"text":"Home","value":10000}',
                     'Add s score 44 208 232 112 {"text":"Home","value":"3"}',
                     'Add s score 44 208 232 112 {"text":"' + "x" * 25 + '"}']:
            with self.subTest(line=line), self.assertRaises(ValueError):
                validate("RAT 2\nModule Scene\nTitle Invalid\n" + line)

    def test_icon_packs(self):
        # 0.173: an icon pack names one of the TV's packaged rail icon styles.
        from catalog import ICON_STYLES
        packs = [p for p in json.loads(generate())["plugins"] if p["category"] == "icons"]
        self.assertEqual({p["source"].splitlines()[3][6:] for p in packs}, ICON_STYLES)
        for source in ["RAT 2\nModule Icons\nTitle Ghost\nStyle ghost",
                       "RAT 2\nModule Icons\nTitle Two\nStyle ink\nStyle pixel",
                       "RAT 2\nModule Icons\nTitle Add\nAdd x clock 44 88 112 112"]:
            with self.subTest(source=source), self.assertRaises(ValueError):
                validate(source)

    def test_bar_mods_and_drawn_widgets(self):
        # 0.173: a layout may be only a Bar line (a bar mod); analog, lcd and
        # sunmoon keep the TV's minimum sizes.
        self.assertEqual(validate('RAT 2\nModule Scene\nTitle Left\nBar {"dock":"left"}'), "Left")
        for bad in ['RAT 2\nModule Scene\nTitle Empty\nBar {}',
                    'RAT 2\nModule Scene\nTitle Small\nAdd a analog 764 208 80 80 {}',
                    'RAT 2\nModule Scene\nTitle Small\nAdd a lcd 764 208 152 48 {}',
                    'RAT 2\nModule Scene\nTitle Small\nAdd a sunmoon 764 208 200 112 {}',
                    'RAT 2\nModule Scene\nTitle Bad\nAdd a lcd 764 208 232 112 {"format":"36"}']:
            with self.subTest(source=bad), self.assertRaises(ValueError):
                validate(bad)
        bars = [p for p in json.loads(generate())["plugins"] if p["category"] == "bar"]
        self.assertGreaterEqual(len(bars), 4)
        self.assertTrue(all("\nAdd " not in p["source"] for p in bars))

    def test_rich_widgets_and_bar_size(self):
        # 0.173: world clocks take real cities, the bar has three sizes.
        validate('RAT 2\nModule Scene\nTitle Zones\nAdd z worldclock 44 208 472 232 {"cities":"tokyo,LOCAL"}')
        validate('RAT 2\nModule Scene\nTitle Big\nBar {"size":"large"}')
        for bad in ['RAT 2\nModule Scene\nTitle Zones\nAdd z worldclock 44 208 472 232 {"cities":"Atlantis"}',
                    'RAT 2\nModule Scene\nTitle Zones\nAdd z worldclock 44 208 472 232 {"cities":"UTC,TOKYO,BERLIN,LOCAL,MOSCOW"}',
                    'RAT 2\nModule Scene\nTitle Huge\nBar {"size":"huge"}',
                    'RAT 2\nModule Scene\nTitle Card\nAdd n nowcard 44 208 232 112 {}']:
            with self.subTest(source=bad), self.assertRaises(ValueError):
                validate(bad)

    def test_tool_widgets(self):
        # 0.175: Mission control, The launch, Radio tuner, Live cam and Space analytics.
        for good in ['mission 44 208 352 112 {}', 'flight 44 208 232 232 {"plate":false}', 'tuner 44 208 352 112 {"border":1}',
                     'spacestats 44 208 592 232 {}', 'cam 44 208 232 112 {}', 'cam 44 208 232 112 {"city":"Rio de Janeiro"}']:
            validate('RAT 2\nModule Scene\nTitle Tools\nAdd a ' + good)
        for bad in ['mission 44 208 232 112 {}', 'flight 44 208 232 112 {}', 'tuner 44 208 232 112 {}', 'spacestats 44 208 232 232 {}',
                    'cam 44 208 112 112 {}', 'cam 44 208 232 112 {"city":""}', 'cam 44 208 232 112 {"city":"https://x.test"}',
                    'cam 44 208 232 112 {"city":["Tokyo"]}', 'mission 44 208 352 112 {"size":30}', 'dive 44 208 352 232 {}']:
            with self.subTest(line=bad), self.assertRaises(ValueError):
                validate('RAT 2\nModule Scene\nTitle Tools\nAdd a ' + bad)

    def test_grid_collection(self):
        # Every preset uses complete grid cells and reserves the shortcut row for
        # tiles (the original ten moved onto the grid in 1.1.0), so the TV can
        # move any layout by whole cells to free space in any workspace.
        originals = {"pond", "desk", "studio", "garden", "flight", "departure",
                     "cook", "stretch", "night", "reading"}
        plugins = json.loads(generate())["plugins"]
        self.assertTrue(originals <= {p["id"] for p in plugins})
        self.assertGreaterEqual(len(plugins) - len(originals), 22)
        types = set()
        for entry in plugins:
            occupied = set()
            for line in entry["source"].splitlines()[3:]:
                if not line.startswith("Add "):
                    continue
                _, ident, kind, *coords = line.partition("{")[0].split()
                types.add(kind)
                x, y, w, h = map(int, coords)
                with self.subTest(plugin=entry["id"], widget=ident):
                    self.assertEqual((x % 120, y % 120, w % 120, h % 120), (44, 88, 112, 112))
                    self.assertGreaterEqual(y, 88 if kind == "tile" else 208)
                    self.assertLessEqual(x + w, 1236)
                    self.assertLessEqual(y + h, 680)
                    cells = {(cx, cy) for cx in range(x, x + w, 120) for cy in range(y, y + h, 120)}
                    self.assertFalse(cells & occupied)
                    if kind != "panel":
                        occupied.update(cells)
        self.assertTrue({"tile", "event", "seconds", "weekday", "quote", "month",
                         "dayprogress", "yearprogress", "track", "utc", "headlines"} <= types)

    def test_custom_widgets(self):
        def build(draw, more=None, size="472 232"):
            props = json.dumps({"draw": draw} | (more or {}))
            return validate(f"RAT 2\nModule Scene\nTitle Test\nAdd x custom 44 208 {size} {props}")
        good = ["text 0 0 100 20 muted RACE DAY", "text 0 22 70 40 ink {until:2026-12-31} {clock}",
                "ring 72 20 28 50 good day", "bar 0 88 100 10 warn 40", "lamp 90 0 10 14 bad", "icon 0 60 10 20 watch"]
        self.assertEqual(build(good, {"open": "clocks"}), "Test")
        for part in ["script 0 0 10 10 ink", "text 0 0 101 10 ink Hi", "text 0 0 100 40 #ff0000 Hi", "text 0 0 100 40 ink",
                     "text 0 0 100 40 ink {secret}", "text 0 0 100 40 ink {clock", "text 0 0 100 40 ink {until:2026-02-30}",
                     "text 0 0 100 40 ink https://example.com", "bar 0 0 100 10 ink 101", "bar 0 0 100 10 ink cpu",
                     "icon 0 0 20 20 ../rat", "block 0 0 10 10 ink extra", 7]:
            with self.subTest(part=part), self.assertRaises(ValueError):
                build([part])
        for draw, more, size in [([], None, "472 232"), ("text", None, "472 232"), (["lamp 0 0 9 9 ink"] * 17, None, "472 232"),
                                 (["bar 0 0 90 9 ink day"] * 5, None, "472 232"), (good, {"open": "https://x.y"}, "472 232"), (good, None, "100 60")]:
            with self.subTest(draw=draw, more=more), self.assertRaises(ValueError):
                build(draw, more, size)

    def test_valid_minimum(self):
        self.assertEqual(validate('RAT 2\nModule Scene\nTitle Mini\nAdd x panel 0 48 40 24 {}'), "Mini")


if __name__ == "__main__":
    unittest.main()
