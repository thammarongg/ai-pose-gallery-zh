"""Build data/labels-en.json: Chinese data value -> English label, per library and field.

Filter buttons, dropdowns and meta files render bare values (for example `春季穿搭`), not records,
so the UI needs a value lookup in addition to each record's `en` object. This script derives it from
the generated *-zh.json files and fails when:
- a record is missing an English field it should have,
- one Chinese value maps to two different English labels,
- an English label still contains Chinese characters.

Run after apply_translation.py and the import_*.py scripts:  python3 scripts/build_labels_en.py
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
DATA = ROOT / "data"
sys.path.insert(0, str(HERE))
import i18n  # noqa: E402
import i18n_en  # noqa: E402

HAN = re.compile(r"[　-〿一-鿿＀-￯]")

LIBRARIES = {
    "pose": (["pose-zh.json"], ["体系", "分类", "角度", "姿势名称"]),
    "costume": (["costume-zh.json", "costume-anime-zh.json", "costume-gia-anime-zh.json", "costume-shisei-zh.json"],
                ["一级分类", "分类", "服装名称", "标签", "来源"]),
    "portrait": (["portrait-zh.json"], ["分区", "发长", "发型名称", "标题"]),
}
# Fields every record must translate (the rest are translated when present).
REQUIRED = {"pose": ["体系", "分类", "角度", "姿势名称", "检索"],
            "costume": ["分类", "服装名称", "标签", "检索"],
            "portrait": ["分区", "发长", "发型名称", "标题", "检索"]}
# Only these fields become value labels; per-record names are read from each record's `en`.
LABEL_FIELDS = {"pose": ["体系", "分类", "角度"], "costume": ["一级分类", "分类", "标签", "来源"],
                "portrait": ["分区", "发长", "发型名称"]}
VIEW_EN = {"正面": "Front", "斜侧": "Three-quarter", "侧面": "Side", "背面": "Back"}


def add(table, zh, en, where):
    if not isinstance(en, str) or not en.strip():
        raise ValueError(f"Empty English label for {zh!r} ({where})")
    if HAN.search(en):
        raise ValueError(f"English label contains Chinese: {en!r} ({where})")
    old = table.setdefault(zh, en)
    if old != en:
        raise ValueError(f"{where}: {zh!r} maps to both {old!r} and {en!r}")


def main():
    labels = {lib: {f: {} for f in LABEL_FIELDS[lib]} for lib in LIBRARIES}
    labels["costume"]["视角"] = {}
    for lib, (files, fields) in LIBRARIES.items():
        for name in files:
            for row in json.loads((DATA / name).read_text(encoding="utf-8")):
                en = row.get("en")
                if not isinstance(en, dict):
                    raise ValueError(f"{name} {row['id']}: missing en object")
                for field in REQUIRED[lib]:
                    if not en.get(field):
                        raise ValueError(f"{name} {row['id']}: missing en.{field}")
                for field in fields:
                    if field not in row or field not in en:
                        continue
                    zh, value = row[field], en[field]
                    if isinstance(zh, list):
                        if not isinstance(value, list) or len(zh) != len(value):
                            raise ValueError(f"{name} {row['id']}: en.{field} does not align with {field}")
                        pairs = zip(zh, value)
                    else:
                        pairs = [(zh, value)]
                    for z, e in pairs:
                        if HAN.search(e):
                            raise ValueError(f"{name} {row['id']}: en.{field} contains Chinese: {e!r}")
                        if field in LABEL_FIELDS[lib]:
                            add(labels[lib][field], z, e, f"{lib}.{field}")
                for view in row.get("views", []):
                    add(labels["costume"]["视角"], view["label"], VIEW_EN[view["label"]], "costume.视角")

    # Values that appear only in meta files or as UI defaults.
    for jp, zh in i18n.PORTRAIT_HAIR.items():
        add(labels["portrait"]["发长"], zh, i18n_en.PORTRAIT_HAIR_EN[jp], "portrait.发长")
    for zh, en in i18n_en.TOP_CATEGORY_EN.items():
        add(labels["costume"]["一级分类"], zh, en, "costume.一级分类")
    for jp, zh in i18n.SYSTEM.items():
        add(labels["pose"]["体系"], zh, i18n_en.SYSTEM_EN[jp], "pose.体系")
    for jp, zh in i18n.COSTUME_CATEGORY.items():
        add(labels["costume"]["分类"], zh, i18n_en.COSTUME_CATEGORY_EN[jp], "costume.分类")

    # Two Chinese values with the same English label would show as duplicate filter options.
    for lib, fields in labels.items():
        for field, table in fields.items():
            seen = {}
            for zh, en in table.items():
                other = seen.setdefault(en.lower(), zh)
                if other != zh:
                    raise ValueError(f"{lib}.{field}: {other!r} and {zh!r} share the English label {en!r}")

    out = {lib: {f: dict(sorted(t.items())) for f, t in fields.items()} for lib, fields in labels.items()}
    (DATA / "labels-en.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    counts = {f"{lib}.{f}": len(t) for lib, fields in out.items() for f, t in fields.items()}
    print("labels-en.json:", ", ".join(f"{k}={v}" for k, v in counts.items()))


if __name__ == "__main__":
    main()
