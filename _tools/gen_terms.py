# -*- coding: utf-8 -*-
"""
24 节气题图生成 —— 统一水墨×现代极简风，每个节气按其真实物候意象出图。
写入 public/assets/terms/<id>.webp（生成 PNG 后就地转 WebP 并删 PNG）。

    D:/code/miniconda/python.exe _tools/gen_terms.py            # 生成缺失
    D:/code/miniconda/python.exe _tools/gen_terms.py --force    # 覆盖重生成
    D:/code/miniconda/python.exe _tools/gen_terms.py --only lichun,dongzhi
"""
import os, sys, time, argparse, pathlib, io

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass

ZID01 = r"E:\AI\cluade\zidonghua01"
sys.path.insert(0, ZID01)
import router  # noqa: E402
router.load_dotenv(os.path.join(ZID01, ".env"))
from PIL import Image  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent / "public" / "assets" / "terms"
PRIMARY = "imagen-4.0-fast-generate-001"
FALLBACKS = ["imagen-4.0-generate-001", "gemini-2.5-flash-image"]

STYLE = (
    "Traditional Chinese ink-wash (shuimo) painting fused with modern minimalist poster design, "
    "atmospheric vignette balanced for a card image, elegant negative space, layered mist, "
    "subtle rice-paper texture, refined high-end editorial feel, cinematic soft light, muted "
    "sophisticated palette, no people, no text, no characters, no watermark, no border. "
)

# id -> 该节气的英文意象（依真实物候/民俗，确保画面准确且彼此区分）
MOTIF = {
    "lichun":     "the first thaw of early spring, slender willow branches with tender buds, a returning swallow, faint east wind over a half-frozen river, pale qing-green",
    "yushui":     "gentle early-spring rain over a misty river plain, sprouting fields, soft drizzle and rising mist, fresh tender green",
    "jingzhe":    "spring awakening, distant first thunder, blossoming peach branches, fresh green shoots, a stirring pond, vivid spring green",
    "chunfen":    "spring equinox, swallows over balanced green fields, blooming begonia, a kite in a clear sky, bright spring tones",
    "qingming":   "Qingming season, misty drizzle over green hills and willows, tender new leaves, a quiet country path, soft grey-green",
    "guyu":       "grain rain, lush peony in bloom, terraced tea hills in soft rain, thriving young crops, layered green mist",
    "lixia":      "beginning of summer, deep green plantain and bamboo, a first cicada, warm light, calm lotus pond edge, lush green",
    "xiaoman":    "grain almost full, golden-green wheat ears nearly ripe, sunlit fields, bright early-summer sky, warm gold-green",
    "mangzhong":  "busy harvest and planting, golden wheat being reaped, flooded rice paddies reflecting sky, plum-rain clouds",
    "xiazhi":     "summer solstice, the longest day, broad lotus leaves and blooming pink lotus, dense summer green, radiant light",
    "xiaoshu":    "minor heat, shimmering heat haze, lotus pond in full bloom, dragonflies, warm wind over reeds, vivid teal-green",
    "dashu":      "great heat, intense midsummer sun, vivid lotus and dragonflies, sultry still air, distant thunderheads, deep green",
    "liqiu":      "beginning of autumn, first cool breeze, a single yellowing wutong leaf falling, ripening fields, clearer high sky",
    "chushu":     "end of heat, clearing skies and drifting white clouds, golden rice beginning to bow, cool calm evening light",
    "bailu":      "white dew, glistening dew drops on grass and reeds at dawn, thin morning mist, migrating geese, cool silver tones",
    "qiufen":     "autumn equinox, golden rice fields and osmanthus, a bright round moon, crisp clear air, warm amber and moss-gold",
    "hanlu":      "cold dew, chrysanthemums in bloom, frost-tinged maple leaves, cold dew on red foliage, high clear sky, amber-red",
    "shuangjiang":"frost descent, first frost on fallen leaves and ripe persimmons, late crimson maples, crisp cold morning",
    "lidong":     "beginning of winter, bare trees, still cold water, first thin ice, quiet muted fields, low warm sun, slate tones",
    "xiaoxue":    "minor snow, first light snowfall over distant hills, drifting flakes, bare branches, hushed grey-blue sky",
    "daxue":      "great snow, heavy snow blanketing pines and rooftops, a solitary plum branch, deep silent white, slate-blue",
    "dongzhi":    "winter solstice, the longest night, snow under deep blue dusk, a warm distant lamp, bare plum in moonlight",
    "xiaohan":    "minor cold, a frozen river, red plum blossoms in snow, cold clear night, silver-white and deep blue",
    "dahan":      "great cold, deepest winter, ice and snow, solitary plum and bamboo, pale cold sunlight, utter stillness",
}
ORDER = list(MOTIF.keys())


def to_webp(png_bytes, dst, maxw=1000, q=80):
    im = Image.open(io.BytesIO(png_bytes)).convert("RGB")
    w, h = im.size
    if w > maxw:
        im = im.resize((maxw, round(h * maxw / w)))
    im.save(dst, "WEBP", quality=q, method=6)


def gen_one(tid, force):
    dst = ROOT / f"{tid}.webp"
    if dst.exists() and not force:
        print("skip(exists):", tid, flush=True)
        return True
    dst.parent.mkdir(parents=True, exist_ok=True)
    prompt = STYLE + MOTIF[tid]
    for attempt in range(6):
        model = PRIMARY if attempt == 0 else FALLBACKS[min(attempt - 1, len(FALLBACKS) - 1)]
        try:
            imgs = router.generate_image(prompt, model=model, n=1)
            to_webp(imgs[0], dst)
            print(f"ok: {tid}.webp  [{model}]  {dst.stat().st_size // 1024}KB", flush=True)
            return True
        except Exception as e:  # noqa: BLE001
            wait = 10 * (attempt + 1)
            print(f"retry {attempt + 1}/6 {tid} [{model}] {str(e)[:90]} -> wait {wait}s", flush=True)
            time.sleep(wait)
    print("FAIL:", tid, flush=True)
    return False


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--only", default="")
    args = ap.parse_args()
    targets = ORDER
    if args.only:
        want = set(x.strip() for x in args.only.split(",") if x.strip())
        targets = [t for t in ORDER if t in want]
    ok = fail = 0
    for tid in targets:
        if gen_one(tid, args.force):
            ok += 1
        else:
            fail += 1
        time.sleep(2)
    print(f"\nDONE ok={ok} fail={fail} / {len(targets)}", flush=True)
