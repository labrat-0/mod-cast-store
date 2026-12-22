"""Build the bounded MOD//CAST store feed. Python 3.10+, no dependencies."""
import argparse
import json
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SLUG = re.compile(r"[a-z0-9][a-z0-9-]{0,23}")
TEXT = {"clock", "date", "weather", "launch", "nowplaying", "text", "checklist", "focus",
        "event", "weekday", "seconds", "quote", "month", "dayprogress", "yearprogress",
        "track", "utc", "headlines", "markets", "score", "analog", "lcd", "sunmoon", "worldclock", "agenda", "nowcard"}
TARGETS = {"store", "status", "markets", "today", "watch", "listen", "academy", "space", "tools", "settings",
           "latest", "cams", "weather", "clocks", "radio-tuner", "music-player"}
EXTRA = {
    "clock": {"format", "seconds"}, "analog": {"seconds"}, "worldclock": {"cities"}, "lcd": {"format", "seconds"}, "focus": {"minutes"},
    "tile": {"target"}, "quote": {"text"}, "text": {"text"}, "checklist": {"text"}, "score": {"text", "value"}, "pet": {"name"}, "plant": {"name"},
    "koi": {"fish", "pond"}, "image": {"uri"}, "panel": set(), "pip": set(),
    # 0.175: the TV's tools as widgets.
    "mission": set(), "flight": set(), "tuner": set(), "spacestats": set(), "cam": {"city"},
    "custom": {"draw", "open"}
}
MINIMUM = {"custom": (112, 80), "mission": (352, 112), "flight": (232, 232), "tuner": (352, 112), "spacestats": (352, 112), "cam": (232, 112), "worldclock": (232, 112), "agenda": (232, 112), "nowcard": (352, 112), "analog": (96, 96), "lcd": (160, 56), "sunmoon": (232, 112), "tile": (88, 80), "pip": (160, 90), "pet": (40, 64), "plant": (40, 64), "koi": (96, 64)}
CATEGORIES = {"bar", "dev", "finance", "full-screen", "games", "home", "icons", "media", "news", "pets",
              "productivity", "sport", "system", "time", "world"}
# The TV's World clocks cities (ToolFeatures.brs worldClockZones), for worldclock widgets.
CITIES = {"LOCAL", "UTC", "BERLIN", "TOKYO", "SYDNEY", "NEW YORK", "CHICAGO", "DENVER", "PHOENIX", "LOS ANGELES",
          "ANCHORAGE", "HONOLULU", "MOSCOW", "NEW DELHI", "HANOI", "BEIJING", "SAO PAULO", "RIO DE JANEIRO"}
WALLPAPERS = ['profile', 'dtla-night', 'dtla-sunset', 'spacex-0', 'spacex-3', 'spacex-6', 'aurora', 'deep-ocean', 'ember', 'forest-mist', 'ice', 'nebula', 'neon-dusk', 'synth-horizon']
BAR_SIZES = {"compact", "normal", "large"}
# Rail icon styles packaged in the MOD//CAST TV app (0.173). An icon pack names one.
ICON_STYLES = {"dots", "clear", "lines", "pixel", "ink", "halftone", "scan", "chrome", "spectrum"}
# The custom widget's parts (BuildFeatures.brs in the TV app). Data only: every name is on a list.
PART = re.compile(r"(text|center|right|bar|column|ring|block|lamp|icon) ([0-9]{1,3}) ([0-9]{1,3}) ([0-9]{1,3}) ([0-9]{1,3}) ([a-z0-9-]+)( .+)?")
COLOURS = {"ink", "text", "muted", "good", "bad", "warn", "panel"}
LIVE_WORDS = {"clock", "clock12", "seconds", "utc", "date", "weekday", "weather", "nowplaying", "track", "event",
              "headlines", "markets", "launch", "countdown"}
GAUGES = {"day", "year", "hour", "minute", "playing"}
PART_ICONS = {"academy", "calendar", "channels", "courses", "docs", "explore", "favorites", "feeds", "films", "focus", "history",
              "latest", "listen", "live", "livecams", "markets", "news", "podcasts", "radio", "ratlabs", "read", "recent", "relax",
              "search", "settings", "space", "speed", "status", "today", "tools", "watch", "weather"}
BAR = {"weather", "feed", "lamps", "clock", "launch", "brand"}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f"Duplicate key {key}")
        result[key] = value
    return result


def short(value, length):
    return (isinstance(value, str) and 0 < len(value.strip()) <= length
            and len(value) <= length and value.isprintable() and "://" not in value)


def validate_words(words):
    require(short(words, 80), "A text part needs 1 to 80 characters")
    rest = words
    while "{" in rest:
        name, closed, rest = rest.partition("{")[2].partition("}")
        require(closed, "Close each { with a }")
        if name in LIVE_WORDS:
            continue
        require(re.fullmatch(r"until:[0-9]{4}-[0-9]{2}-[0-9]{2}", name) and name[6:] >= "1970", f"Unknown live word {name}")
        date.fromisoformat(name[6:])


def validate_draw(draw):
    require(isinstance(draw, list) and 1 <= len(draw) <= 16, "Draw 1 to 16 parts")
    gauges = 0
    for line in draw:
        found = PART.fullmatch(line) if isinstance(line, str) and len(line) <= 140 else None
        require(found, "Write a part as KIND X Y W H COLOUR")
        kind, colour, rest = found[1], found[6], (found[7] or "").strip()
        x, y, w, h = (int(found[n]) for n in range(2, 6))
        require(w >= 1 and h >= 1 and x + w <= 100 and y + h <= 100, "A part runs outside its widget")
        if kind == "icon":
            require(colour in PART_ICONS and not rest, "Unknown part icon")
            continue
        require(colour in COLOURS, "Unknown part colour")
        if kind in ("text", "center", "right"):
            validate_words(rest)
        elif kind in ("bar", "column", "ring"):
            gauges += 1
            require(rest in GAUGES or (re.fullmatch(r"[0-9]{1,3}", rest) and int(rest) <= 100), "Unknown gauge value")
        else:
            require(not rest, f"A {kind} part ends with its colour")
    require(gauges <= 4, "A custom widget holds at most 4 gauges")


def validate_props(kind, props):
    require(kind in TEXT or kind in EXTRA, f"Unsupported widget {kind}")
    allowed = {"border", "plate"} | EXTRA.get(kind, set())
    if kind in TEXT:
        allowed.update({"size", "role"})
    require(props.keys() <= allowed, f"Unsupported property on {kind}")
    for key, low, high in [("size", 16, 120), ("border", 0, 8), ("minutes", 1, 180), ("fish", 1, 3)]:
        if key in props:
            require(type(props[key]) is int and low <= props[key] <= high, f"Invalid {key}")
    for key in ["plate", "pond", "seconds"]:
        require(type(props.get(key, False)) is bool, f"{key} must be boolean")
    require(props.get("role", "ink") in ("ink", "text", "muted"), "Invalid role")
    require(props.get("format", "24") in ("12", "24"), "Invalid clock format")
    if kind == "tile":
        target = props.get("target")
        require(isinstance(target, str) and target in TARGETS, "Unsupported tile destination")
    if kind == "custom":
        validate_draw(props.get("draw"))
        if "open" in props:
            require(isinstance(props["open"], str) and props["open"] in TARGETS, "Unsupported custom destination")
    if kind == "focus":
        require("minutes" in props, "Missing focus minutes")
    if "name" in props:
        require(short(props["name"], 16), "Invalid name")
    if kind == "score" and "value" in props:
        require(type(props["value"]) is int and 0 <= props["value"] <= 9999, "Use a score from 0 to 9999")
    if kind in ("text", "quote", "checklist", "score"):
        words = props.get("text")
        if kind == "checklist" and isinstance(words, str):
            words = words.replace("\n", " ")
        require(short(words, {"checklist": 240, "score": 24}.get(kind, 80)), "Invalid text")
    if kind == "cam" and "city" in props:
        # The TV shows its nearest cam when it has none in this city.
        require(isinstance(props["city"], str) and re.fullmatch(r"[A-Za-z][A-Za-z .'-]{0,23}", props["city"]), "Name one Live cams city")
    if kind == "worldclock" and "cities" in props:
        names = props["cities"].split(",") if isinstance(props["cities"], str) else []
        require(1 <= len(names) <= 4 and all(n.strip().upper() in CITIES for n in names), "Choose up to four World clocks cities")
    if kind == "image":
        uri = props.get("uri")
        require(short(uri, 120) and re.fullmatch(r"pkg:/images/[a-zA-Z0-9_/-]+\.(png|jpg)", uri),
                "Use a packaged image")


def validate(source):
    require(len(source) <= 3000 and "\r" not in source, "Use LF and at most 3000 characters")
    lines = source.splitlines()
    if lines[:2] == ["RAT 2", "Module Icons"]:
        require(len(lines) == 4 and re.fullmatch(r"Title [A-Za-z0-9][A-Za-z0-9 -]{0,21}", lines[2]), "Invalid icon pack header")
        require(lines[3].startswith("Style ") and lines[3][6:] in ICON_STYLES, "Unknown icon style")
        return lines[2][6:]
    require(4 <= len(lines) <= 19 and lines[:2] == ["RAT 2", "Module Scene"], "Invalid scene header or line count")
    require(re.fullmatch(r"Title [A-Za-z0-9][A-Za-z0-9 -]{0,21}", lines[2]), "Invalid title")
    widgets = []
    dock = "top"
    bar = None
    for n, line in enumerate(lines[3:], 4):
        head, marker, tail = line.partition("{")
        props = json.loads(marker + tail, object_pairs_hook=unique) if marker else {}
        if head.strip() == "Bar":
            require(bar is None and props and props.keys() <= BAR | {"dock", "size", "wallpaper"}, f"Invalid bar on line {n}")
            require(props.get("size", "normal") in BAR_SIZES, "Bar size is compact, normal or large")
            require(props.get("wallpaper", "profile") in WALLPAPERS, "Unknown workspace wallpaper")
            dock = props.get("dock", "top")
            require(dock in ("top", "left", "right"), "Invalid dock")
            require(all(type(props[k]) is bool for k in props.keys() & BAR), "Invalid bar toggle")
            bar = props
            continue
        parts = head.strip().split(" ")
        require(len(parts) == 7 and parts[0] == "Add", f"Expected Add or Bar on line {n}")
        _, ident, kind, *coords = parts
        require(SLUG.fullmatch(ident) and not any(w["id"] == ident for w in widgets), f"Invalid or duplicate id {ident}")
        require(kind != "pip" or not any(w["type"] == "pip" for w in widgets), "Only one PiP")
        validate_props(kind, props)
        require(all(re.fullmatch("[0-9]+", c) for c in coords), "Use decimal coordinates")
        x, y, w, h = map(int, coords)
        mw, mh = MINIMUM.get(kind, (40, 24))
        require(w >= mw and h >= mh and x+w <= 1280 and y+h <= 720, f"Invalid bounds for {ident}")
        widgets.append(dict(id=ident, type=kind, x=x, y=y, w=w, h=h, props=props))
    # A bar mod (0.173) is a layout with only its Bar line.
    require((widgets or bar) and len(widgets) <= 12, "Include 1 to 12 widgets, or a Bar line")
    side, top = {"normal": (128,48), "compact": (109,41), "large": (154,58)}[(bar or {}).get("size","normal")]
    for w in widgets:
        require({"left": w["x"] >= side, "right": w["x"] + w["w"] <= 1280-side, "top": w["y"] >= top}[dock],
                f"{w['id']} overlaps the bar")
    scene = dict(spec=1, widgets=widgets)
    if bar:
        scene["bar"] = bar
    require(len(json.dumps(scene, separators=(",", ":"))) <= 3000, "Scene exceeds storage limit")
    return lines[2][6:]


def generate(root=ROOT):
    index = json.loads((root / "plugins.json").read_text(), object_pairs_hook=unique)
    require(isinstance(index, dict) and 1 <= len(index) <= 128, "Expected 1 to 128 entries")
    require(set(index) == {p.stem for p in (root / "plugins").glob("*.rat")}, "Files and index disagree")
    plugins = []
    for slug, info in index.items():
        require(SLUG.fullmatch(slug), f"Invalid slug {slug}")
        require(isinstance(info, dict) and set(info) == {"category", "summary", "version"}, f"Invalid metadata for {slug}")
        require(info["category"] in CATEGORIES, f"Invalid category for {slug}")
        require(short(info["summary"], 120), f"Invalid summary for {slug}")
        require(isinstance(info["version"], str) and re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", info["version"]),
                f"Invalid version for {slug}")
        path = root / "plugins" / f"{slug}.rat"
        require(not path.is_symlink(), f"Unexpected symlink {path}")
        source = path.read_bytes().decode("utf-8")
        try:
            title = validate(source)
        except ValueError as e:
            raise ValueError(f"{slug}: {e}") from e
        plugins.append(dict(id=slug, title=title, **info, source=source))
    result = json.dumps(dict(spec=1, plugins=plugins), ensure_ascii=False, indent=2) + "\n"
    require(len(result.encode()) <= 256 * 1024, "Catalog exceeds 256 KiB")
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail if the catalog differs from its source")
    parser.add_argument("--output", type=Path, default=ROOT / "catalog.json")
    args = parser.parse_args()
    try:
        data = generate()
        if args.check:
            require(args.output.read_bytes() == data.encode(), f"{args.output} is stale")
        else:
            args.output.write_text(data, encoding="utf-8")
        print(f"Validated {len(json.loads(data)['plugins'])} plugins in {args.output}")
    except (ValueError, OSError, RecursionError) as e:
        parser.error(str(e))
