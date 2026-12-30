"""Kiểm thử dữ liệu (không cần thư viện ngoài).

Chạy:  python3 -m unittest discover tests
   hoặc: python3 tests/test_data.py
"""
import json
import os
import re
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")


def load(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as f:
        return json.load(f)


class TestCountriesDataset(unittest.TestCase):
    def setUp(self):
        self.wc = load("countries.json")

    def test_is_list_with_cca2(self):
        self.assertIsInstance(self.wc, list)
        self.assertGreater(len(self.wc), 200)
        for c in self.wc:
            self.assertIn("cca2", c)


class TestVoice(unittest.TestCase):
    def test_every_text_has_an_mp3(self):
        for lang in ("vi", "en"):
            voice = load(f"voice-{lang}.json")
            folder = os.path.join(ROOT, "audio", lang)
            self.assertEqual(set(voice.values()), set(os.listdir(folder)))
            for text, name in voice.items():
                self.assertGreater(os.path.getsize(os.path.join(folder, name)), 1000, text)


class TestVietnameseNames(unittest.TestCase):
    def setUp(self):
        self.vi = load("countries-vi.json")
        self.codes = {c["cca2"] for c in load("countries.json") if c.get("cca2")}

    def test_keys_are_valid_iso2_and_known(self):
        for code, name in self.vi.items():
            self.assertRegex(code, r"^[A-Z]{2}$", f"mã ISO lạ: {code}")
            self.assertTrue(name and name.strip(), f"tên rỗng: {code}")
            self.assertIn(code, self.codes, f"mã không có trong dataset: {code}")

    def test_reasonable_count(self):
        self.assertGreaterEqual(len(self.vi), 150)


class TestExtraContent(unittest.TestCase):
    def setUp(self):
        self.extra = load("countries-extra.json")
        self.vi = load("countries-vi.json")

    def test_schema(self):
        for code, o in self.extra.items():
            self.assertIn(code, self.vi, f"{code} có extra nhưng không có tên VI")
            if "tourism" in o:
                self.assertIsInstance(o["tourism"], list)
            if "food" in o:
                self.assertIsInstance(o["food"], list)
            if "funFacts" in o:
                self.assertIsInstance(o["funFacts"], list)
            if "culture" in o:
                self.assertIsInstance(o["culture"], str)

    def test_flag_meaning_covers_all_vi_countries(self):
        # Mọi nước có tên tiếng Việt nên có ý nghĩa lá cờ.
        missing = [c for c in self.vi if not self.extra.get(c, {}).get("flagMeaning")]
        self.assertEqual(missing, [], f"thiếu flagMeaning: {missing}")

    def test_flag_description_covers_all_vi_countries(self):
        # Mọi nước có tên tiếng Việt nên có phần "cách nhận biết" lá cờ.
        missing = [c for c in self.vi if not self.extra.get(c, {}).get("flagDescription")]
        self.assertEqual(missing, [], f"thiếu flagDescription: {missing}")


class TestUnMembers(unittest.TestCase):
    def test_all_un_members_have_name_and_content(self):
        vi, extra = load("countries-vi.json"), load("countries-extra.json")
        un = [c["cca2"] for c in load("countries.json") if c.get("unMember")]
        self.assertGreaterEqual(len(un), 190)
        fields = ("tourism", "culture", "cultureImage", "food", "funFacts", "flagDescription", "flagMeaning")
        missing = [c for c in un if c not in vi or not all(extra.get(c, {}).get(f) for f in fields)]
        self.assertEqual(missing, [], f"nước LHQ thiếu tên/nội dung: {missing}")

    def test_subregions_are_translated(self):
        with open(os.path.join(ROOT, "src", "data.js"), encoding="utf-8") as f:
            src = f.read()
        subs = {c["subregion"] for c in load("countries.json") if c.get("subregion")}
        missing = [s for s in subs if not re.search(rf"^  '?{re.escape(s)}'?:", src, re.M)]
        self.assertEqual(missing, [], f"khu vực chưa có tên tiếng Việt: {missing}")


class TestImages(unittest.TestCase):
    def test_every_term_has_reviewed_image(self):
        images = load("images.json")
        terms = set()
        for o in load("countries-extra.json").values():
            terms.update(o["tourism"] + o["food"] + [o["cultureImage"]])
        missing = sorted(terms - set(images))
        self.assertEqual(missing, [], f"từ khóa chưa có ảnh đã duyệt: {missing}")
        bad = [t for t, u in images.items() if not re.match(r"https://(upload|thumb)\.wikimedia\.org/", u)]
        self.assertEqual(bad[:5], [], f"URL ảnh lạ: {bad[:5]}")

    def test_no_duplicate_items(self):
        dup = [c for c, o in load("countries-extra.json").items()
               for k in ("tourism", "food") if len(set(o[k])) != len(o[k])]
        self.assertEqual(dup, [], f"mục bị lặp: {dup}")


class TestDetails(unittest.TestCase):
    def setUp(self):
        self.d = load("details-vi.json")
        self.wc = {c["cca2"]: c for c in load("countries.json")}
        self.vi = load("countries-vi.json")

    def test_languages_and_currencies_are_translated(self):
        for key in ("languages", "currencies"):
            for code in self.vi:
                used = self.d[f"{key}Of"].get(code) or list(self.wc[code][key])
                self.assertTrue(used, f"{code} thiếu {key}")
                missing = [x for x in used if x not in self.d[key]]
                self.assertEqual(missing, [], f"{code}: {key} chưa có tên tiếng Việt")

    def test_borders_are_symmetric(self):
        cca3 = {c["cca3"]: c["cca2"] for c in self.wc.values()}
        borders = {k: {cca3[b] for b in self.d["bordersOf"].get(k, c["borders"])} for k, c in self.wc.items()}
        bad = [(a, b) for a in borders for b in borders[a] if a not in borders[b]]
        self.assertEqual(bad, [], f"láng giềng một chiều: {bad}")


class TestContinents(unittest.TestCase):
    def test_structure(self):
        conts = load("continents-vi.json")
        self.assertGreaterEqual(len(conts), 5)
        for c in conts:
            for key in ("key", "nameVi", "slug", "color", "emoji"):
                self.assertIn(key, c)
            self.assertRegex(c["color"], r"^#[0-9A-Fa-f]{6}$")


class TestTwinFlags(unittest.TestCase):
    def test_pairs_reference_known_countries(self):
        vi = load("countries-vi.json")
        twins = load("twin-flags.json")
        self.assertGreater(len(twins), 0)
        for p in twins:
            for key in ("a", "b", "note"):
                self.assertIn(key, p)
            self.assertIn(p["a"], vi, f"mã lạ: {p['a']}")
            self.assertIn(p["b"], vi, f"mã lạ: {p['b']}")
            self.assertTrue(p["note"].strip())


class TestWorldAtlas(unittest.TestCase):
    def test_topojson_ids_match_ccn3(self):
        topo = load("countries-110m.json")
        self.assertEqual(topo.get("type"), "Topology")
        geos = topo["objects"]["countries"]["geometries"]
        ccn3 = {c.get("ccn3") for c in load("countries.json") if c.get("ccn3")}
        matched = sum(1 for g in geos if g.get("id") in ccn3)
        # Phần lớn quốc gia trên bản đồ phải khớp mã ccn3 để tô màu được.
        self.assertGreater(matched, len(geos) * 0.9)


if __name__ == "__main__":
    unittest.main(verbosity=2)
