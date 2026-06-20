# -*- coding: utf-8 -*-
"""
二十四节气内容生成器 —— 把 24 篇长文内容下沉给 DeepSeek，结构化 JSON 落盘。
正文不回流到 Claude 上下文，只打印每个节气的「字数/状态」摘要。

    D:/code/miniconda/python.exe _tools/gen_content.py            # 生成全部缺失
    D:/code/miniconda/python.exe _tools/gen_content.py --force    # 强制重生成
    D:/code/miniconda/python.exe _tools/gen_content.py --only lichun,yushui
"""
import sys, re, json, argparse, pathlib
import concurrent.futures as cf

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass

ORCH = r"E:\AI\cluade\zidonghua02\orchestrator"
sys.path.insert(0, ORCH)
from delegate import delegate  # noqa: E402  (导入即完成 router/.env 初始化)

PROJ = pathlib.Path(__file__).resolve().parent.parent
CONTENT = PROJ / "content"
TERMS_DIR = CONTENT / "terms"

# ---- 11 个内容分区（键 / 标题 / 写作提示）----
SECTIONS = [
    ("overview",   "节气概述", "总览此节气的时间、含义、整体氛围与在一年中的位置"),
    ("origin",     "名称由来", "逐字解释节气名称的字义与命名逻辑"),
    ("history",    "历史起源", "节气的形成、定型与历史演变，相关历法背景"),
    ("astronomy",  "天文意义", "太阳黄经、地球公转、昼夜长短与日影变化等天文内涵，须准确"),
    ("climate",    "地理气候", "我国南北不同地区在此节气的气温、降水、风物差异"),
    ("phenology",  "物候现象", "三候及自然界动植物、天象的细微变化"),
    ("farming",    "农事活动", "此节气典型的农事安排与相关农谚"),
    ("customs",    "民俗习俗", "传统节俗、礼仪与地方活动"),
    ("food",       "饮食文化", "应季食物、食俗及其养生与文化寓意"),
    ("literature", "诗词意象", "相关的著名古典诗词与文学意象，诗句须真实存在"),
    ("modern",     "现代意义", "此节气对现代生活节奏、心绪与审美的启示"),
]

# ---- 24 节气元数据（id / 名 / 拼音 / 序 / 季 / 公历 / 太阳黄经）----
TERMS = [
    {"id": "lichun",     "name": "立春", "pinyin": "Lìchūn",     "order": 1,  "season": "spring", "season_cn": "春", "date": "2月3—5日",   "lon": 315},
    {"id": "yushui",     "name": "雨水", "pinyin": "Yǔshuǐ",     "order": 2,  "season": "spring", "season_cn": "春", "date": "2月18—20日", "lon": 330},
    {"id": "jingzhe",    "name": "惊蛰", "pinyin": "Jīngzhé",    "order": 3,  "season": "spring", "season_cn": "春", "date": "3月5—7日",   "lon": 345},
    {"id": "chunfen",    "name": "春分", "pinyin": "Chūnfēn",    "order": 4,  "season": "spring", "season_cn": "春", "date": "3月20—22日", "lon": 0},
    {"id": "qingming",   "name": "清明", "pinyin": "Qīngmíng",   "order": 5,  "season": "spring", "season_cn": "春", "date": "4月4—6日",   "lon": 15},
    {"id": "guyu",       "name": "谷雨", "pinyin": "Gǔyǔ",       "order": 6,  "season": "spring", "season_cn": "春", "date": "4月19—21日", "lon": 30},
    {"id": "lixia",      "name": "立夏", "pinyin": "Lìxià",      "order": 7,  "season": "summer", "season_cn": "夏", "date": "5月5—7日",   "lon": 45},
    {"id": "xiaoman",    "name": "小满", "pinyin": "Xiǎomǎn",    "order": 8,  "season": "summer", "season_cn": "夏", "date": "5月20—22日", "lon": 60},
    {"id": "mangzhong",  "name": "芒种", "pinyin": "Mángzhòng",  "order": 9,  "season": "summer", "season_cn": "夏", "date": "6月5—7日",   "lon": 75},
    {"id": "xiazhi",     "name": "夏至", "pinyin": "Xiàzhì",     "order": 10, "season": "summer", "season_cn": "夏", "date": "6月21—22日", "lon": 90},
    {"id": "xiaoshu",    "name": "小暑", "pinyin": "Xiǎoshǔ",    "order": 11, "season": "summer", "season_cn": "夏", "date": "7月6—8日",   "lon": 105},
    {"id": "dashu",      "name": "大暑", "pinyin": "Dàshǔ",      "order": 12, "season": "summer", "season_cn": "夏", "date": "7月22—24日", "lon": 120},
    {"id": "liqiu",      "name": "立秋", "pinyin": "Lìqiū",      "order": 13, "season": "autumn", "season_cn": "秋", "date": "8月7—9日",   "lon": 135},
    {"id": "chushu",     "name": "处暑", "pinyin": "Chǔshǔ",     "order": 14, "season": "autumn", "season_cn": "秋", "date": "8月22—24日", "lon": 150},
    {"id": "bailu",      "name": "白露", "pinyin": "Báilù",      "order": 15, "season": "autumn", "season_cn": "秋", "date": "9月7—9日",   "lon": 165},
    {"id": "qiufen",     "name": "秋分", "pinyin": "Qiūfēn",     "order": 16, "season": "autumn", "season_cn": "秋", "date": "9月22—24日", "lon": 180},
    {"id": "hanlu",      "name": "寒露", "pinyin": "Hánlù",      "order": 17, "season": "autumn", "season_cn": "秋", "date": "10月8—9日",  "lon": 195},
    {"id": "shuangjiang","name": "霜降", "pinyin": "Shuāngjiàng","order": 18, "season": "autumn", "season_cn": "秋", "date": "10月23—24日","lon": 210},
    {"id": "lidong",     "name": "立冬", "pinyin": "Lìdōng",     "order": 19, "season": "winter", "season_cn": "冬", "date": "11月7—8日",  "lon": 225},
    {"id": "xiaoxue",    "name": "小雪", "pinyin": "Xiǎoxuě",    "order": 20, "season": "winter", "season_cn": "冬", "date": "11月22—23日","lon": 240},
    {"id": "daxue",      "name": "大雪", "pinyin": "Dàxuě",      "order": 21, "season": "winter", "season_cn": "冬", "date": "12月6—8日",  "lon": 255},
    {"id": "dongzhi",    "name": "冬至", "pinyin": "Dōngzhì",    "order": 22, "season": "winter", "season_cn": "冬", "date": "12月21—23日","lon": 270},
    {"id": "xiaohan",    "name": "小寒", "pinyin": "Xiǎohán",    "order": 23, "season": "winter", "season_cn": "冬", "date": "1月5—7日",   "lon": 285},
    {"id": "dahan",      "name": "大寒", "pinyin": "Dàhán",      "order": 24, "season": "winter", "season_cn": "冬", "date": "1月20—21日", "lon": 300},
]

# ---- 四季元数据（调色板由我作为创意总监确定，非 garish 的东方雅色）----
SEASONS = [
    {"id": "spring", "name": "春", "title": "万物生长", "terms": ["lichun","yushui","jingzhe","chunfen","qingming","guyu"],
     "palette": {"primary": "#7BA17D", "accent": "#E8A0BF", "deep": "#3F5E4E", "light": "#F4F7F0", "ink": "#2C3A30", "g1": "#DCE8D5", "g2": "#A8C6A0"}},
    {"id": "summer", "name": "夏", "title": "繁盛炽烈", "terms": ["lixia","xiaoman","mangzhong","xiazhi","xiaoshu","dashu"],
     "palette": {"primary": "#3E8B7E", "accent": "#E0879A", "deep": "#1F4E46", "light": "#EEF4EE", "ink": "#1C3A33", "g1": "#BFE0D2", "g2": "#4C9C86"}},
    {"id": "autumn", "name": "秋", "title": "清朗丰收", "terms": ["liqiu","chushu","bailu","qiufen","hanlu","shuangjiang"],
     "palette": {"primary": "#C77B3B", "accent": "#8A9A5B", "deep": "#6E3D1F", "light": "#F7F2E9", "ink": "#3A2A1C", "g1": "#EBD9B8", "g2": "#C9893E"}},
    {"id": "winter", "name": "冬", "title": "静谧收藏", "terms": ["lidong","xiaoxue","daxue","dongzhi","xiaohan","dahan"],
     "palette": {"primary": "#4A6B8A", "accent": "#B23A48", "deep": "#1E2A3A", "light": "#F2F5F8", "ink": "#20303F", "g1": "#D6E2EC", "g2": "#5A7894"}},
]

SCHEMA_STR = """只输出下面结构的 JSON（不要 ```、不要解释文字）：
{
  "title": "<八字以内的意境标题，如『东风解冻，万物始生』>",
  "subtitle": "<一句诗意短语，12字内>",
  "summary": "<约120字的总览>",
  "sections": [
    {"key":"overview","title":"节气概述","content":"..."},
    {"key":"origin","title":"名称由来","content":"..."},
    {"key":"history","title":"历史起源","content":"..."},
    {"key":"astronomy","title":"天文意义","content":"..."},
    {"key":"climate","title":"地理气候","content":"..."},
    {"key":"phenology","title":"物候现象","content":"..."},
    {"key":"farming","title":"农事活动","content":"..."},
    {"key":"customs","title":"民俗习俗","content":"..."},
    {"key":"food","title":"饮食文化","content":"..."},
    {"key":"literature","title":"诗词意象","content":"..."},
    {"key":"modern","title":"现代意义","content":"..."}
  ],
  "phenology": ["候一","候二","候三"],
  "customs": ["...", "..."],
  "foods": ["...", "..."],
  "poems": [{"text":"<真实诗句>","author":"<作者，可省略>","title":"<篇名，可省略>"}],
  "visualKeywords": ["<意象词>", "..."]
}"""


def build_prompt(t):
    sec_lines = "\n".join(f"    - {k}「{title}」：{hint}" for k, title, hint in SECTIONS)
    head = (
        f"你是精通中国传统历法、天文、农事、民俗与古典文学的学者型文案。\n"
        f"为二十四节气中的「{t['name']}」（{t['pinyin']}，第 {t['order']} 个节气，属{t['season_cn']}季，"
        f"公历约 {t['date']}，太阳到达黄经 {t['lon']}°）撰写网页用的结构化内容。\n\n"
        f"硬性要求：\n"
        f"1. 文风典雅、有诗意与文化厚度；但史实、天文、物候、节俗必须准确，不得杜撰。\n"
        f"2. sections 必须且仅包含下列 11 个键，每段 content 写满 150–230 字，分述清楚、不空泛、不与其它段重复：\n"
        f"{sec_lines}\n"
        f"3. poems 须为真实存在的古典诗词，优先最著名者；若不确定作者或出处，宁可省略 author/title，绝不杜撰。\n"
        f"4. phenology 给出此节气传统「三候」的三个短语（如「东风解冻」「蛰虫始振」「鱼陟负冰」）。\n"
        f"5. 全文（summary + 11 段 content）合计不少于 1700 字。\n\n"
    )
    return head + SCHEMA_STR


def extract_json(s):
    s = s.strip()
    s = re.sub(r"^```(?:json)?", "", s).strip()
    s = re.sub(r"```$", "", s).strip()
    i, j = s.find("{"), s.rfind("}")
    if 0 <= i < j:
        s = s[i:j + 1]
    return json.loads(s)


def content_len(d):
    n = len(d.get("summary", ""))
    for sec in d.get("sections", []):
        n += len(sec.get("content", ""))
    return n


def meta_of(t):
    return {
        "id": t["id"], "name": t["name"], "pinyin": t["pinyin"], "order": t["order"],
        "season": t["season"], "solarDate": t["date"], "sunLongitude": t["lon"],
    }


def gen_term(t, force):
    out = TERMS_DIR / f"{t['id']}.json"
    if out.exists() and not force:
        return (t["id"], "skip", 0)
    last = ""
    for attempt in range(3):
        try:
            extra = "\n\n（注意：上一稿过短或结构不全，请把每段写满字数，整体≥1900字。）" if attempt else ""
            raw = delegate("reason", build_prompt(t) + extra, timeout=300)
            d = extract_json(raw)
            if len(d.get("sections", [])) < 10:
                last = "结构不足"; continue
            n = content_len(d)
            if n < 1600:
                last = f"偏短{n}"; continue
            merged = {**meta_of(t), **d}
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(json.dumps(merged, ensure_ascii=False, indent=2), encoding="utf-8")
            return (t["id"], "ok", n)
        except Exception as e:  # noqa: BLE001
            last = str(e)[:80]
    return (t["id"], f"FAIL:{last}", 0)


def gen_season_intro(s):
    prompt = (
        f"为「{s['name']}季」（{s['title']}，包含节气：{ '、'.join(TERMS_BY_ID[x]['name'] for x in s['terms']) }）"
        f"写一段约160字的诗意导语，用于二十四节气网页该季入口页顶部。要有东方美学意境、季节气息，"
        f"语言凝练优美，准确不夸张。只输出这段文字本身，不要标题、不要引号。"
    )
    try:
        return delegate("reason", prompt, timeout=180).strip()
    except Exception:  # noqa: BLE001
        return ""


TERMS_BY_ID = {t["id"]: t for t in TERMS}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--only", default="", help="逗号分隔的 id，仅生成这些")
    ap.add_argument("--skip-index", action="store_true")
    args = ap.parse_args()

    TERMS_DIR.mkdir(parents=True, exist_ok=True)
    targets = TERMS
    if args.only:
        want = set(x.strip() for x in args.only.split(",") if x.strip())
        targets = [t for t in TERMS if t["id"] in want]

    print(f"== 生成 {len(targets)} 个节气长文（DeepSeek，落盘 content/terms/）==", flush=True)
    results = []
    with cf.ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(gen_term, t, args.force): t for t in targets}
        for fut in cf.as_completed(futs):
            r = fut.result()
            results.append(r)
            print(f"  {r[0]:<11} {r[1]:<12} {r[2]}字", flush=True)

    if not args.skip_index:
        print("== 生成四季导语并写 index.json ==", flush=True)
        intros = {}
        with cf.ThreadPoolExecutor(max_workers=4) as ex:
            futs = {ex.submit(gen_season_intro, s): s["id"] for s in SEASONS}
            for fut in cf.as_completed(futs):
                sid = futs[fut]
                intros[sid] = fut.result()
        index = {
            "terms": [meta_of(t) for t in TERMS],
            "seasons": [{**s, "intro": intros.get(s["id"], "")} for s in SEASONS],
        }
        (CONTENT / "index.json").write_text(
            json.dumps(index, ensure_ascii=False, indent=2), encoding="utf-8")
        print("  index.json 写出，四季导语字数：" +
              " ".join(f"{k}={len(v)}" for k, v in intros.items()), flush=True)

    ok = sum(1 for r in results if r[1] == "ok")
    skip = sum(1 for r in results if r[1] == "skip")
    fail = [r for r in results if r[1].startswith("FAIL")]
    print(f"\nDONE  ok={ok} skip={skip} fail={len(fail)} / {len(targets)}", flush=True)
    if fail:
        print("失败：" + ", ".join(f"{r[0]}({r[1]})" for r in fail), flush=True)


if __name__ == "__main__":
    main()
