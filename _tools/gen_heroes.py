# -*- coding: utf-8 -*-
"""
二十四节气主视觉生成 —— 调 zidonghua01 router 生图，写进 public/assets/heroes/。
统一水墨 + 现代极简风，5 张：首页全景 + 四季。带 429 重试与模型回退。

    D:/code/miniconda/python.exe _tools/gen_heroes.py            # 生成缺失
    D:/code/miniconda/python.exe _tools/gen_heroes.py --force    # 覆盖重生成
"""
import os, sys, time, argparse, pathlib

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass

ZID01 = r"E:\AI\cluade\zidonghua01"
sys.path.insert(0, ZID01)
import router  # noqa: E402
router.load_dotenv(os.path.join(ZID01, ".env"))

ROOT = pathlib.Path(__file__).resolve().parent.parent / "public" / "assets" / "heroes"
PRIMARY = "imagen-4.0-generate-001"
FALLBACKS = ["imagen-4.0-fast-generate-001", "gemini-2.5-flash-image"]

STYLE = (
    "Traditional Chinese ink-wash (shuimo) painting fused with modern minimalist poster design, "
    "elegant generous negative space, layered mist and atmosphere, subtle rice-paper texture, "
    "refined high-end editorial feel, cinematic soft light, muted sophisticated palette, "
    "no people, no text, no watermark, no border, no frame. "
)

JOBS = [
    ("home.png", STYLE + "A serene panoramic landscape symbolizing the eternal cycle of the twenty-four "
     "solar terms and four seasons, subtly transitioning across the scene from budding spring green to "
     "lush summer, golden autumn and snowy winter; a faint circular almanac/celestial motif glowing softly "
     "in the misty sky. Epic, contemplative, timeless."),
    ("spring.png", STYLE + "Early spring qing-green scene: weeping willow branches with tender new buds, "
     "a few drifting peach blossoms, fine drizzle over a calm river, a single returning swallow, soft "
     "pale-green gradient. The gentle awakening of all things."),
    ("summer.png", STYLE + "Deep summer scene: broad lotus leaves and one blooming pink lotus on a rippling "
     "pond, distant blue-green mountains, warm sunlight with faint heat shimmer, a few fireflies at dusk, "
     "lush teal-green tones. Vital, abundant, fragrant."),
    ("autumn.png", STYLE + "Clear autumn scene: golden ripening rice fields and a few drifting maple leaves, "
     "osmanthus blossoms, a luminous bright moon above thin frost, crisp transparent air, amber and "
     "moss-gold palette. Serene harvest, high clear sky."),
    ("winter.png", STYLE + "Quiet winter scene: gentle snow falling over pine branches and one solitary red "
     "plum blossom, a still cold river under deep blue night, silver-white and slate-blue palette, a faint "
     "warm lamp glow far away. Stillness, reserve, inner warmth."),
]


def gen_one(prompt, out, force):
    p = ROOT / out
    if p.exists() and not force:
        print("skip(exists):", out, flush=True)
        return True
    p.parent.mkdir(parents=True, exist_ok=True)
    for attempt in range(6):
        model = PRIMARY if attempt == 0 else FALLBACKS[min(attempt - 1, len(FALLBACKS) - 1)]
        try:
            imgs = router.generate_image(prompt, model=model, n=1)
            with open(p, "wb") as f:
                f.write(imgs[0])
            print(f"ok: {out}  [{model}]  {len(imgs[0])}B", flush=True)
            return True
        except Exception as e:  # noqa: BLE001
            wait = 10 * (attempt + 1)
            print(f"retry {attempt + 1}/6 {out} [{model}] {str(e)[:100]} -> wait {wait}s", flush=True)
            time.sleep(wait)
    print("FAIL:", out, flush=True)
    return False


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()
    ok = fail = 0
    for out, prompt in JOBS:
        if gen_one(prompt, out, args.force):
            ok += 1
        else:
            fail += 1
        time.sleep(2)
    print(f"\nDONE ok={ok} fail={fail} / {len(JOBS)}", flush=True)
