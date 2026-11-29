---
name: pose-reference-standard
description: "Full-body single-figure standard pose reference library (9 categories: standing, sitting, kneeling, squatting, lying, twisting, and more). Look up white-mannequin reference images by pose name and camera angle to use as pose references for image/video generation."
---

# Pose Reference · Full Body, Standard

Human pose reference library (full body, standard set): 365 white-mannequin pose images at 900×1200, covering 73 poses from 5 camera angles (see the angle legend below). Images live in the repo's `img/` directory, and the `图片` (image path) column holds paths relative to this skill's root, so keep the repo's directory structure intact.

## Angle legend

The `角度` (angle) column uses five Chinese values:

| `角度` value | Meaning |
|---|---|
| `正面` | front |
| `斜侧` | three-quarter |
| `侧面` | side |
| `俯视` | high angle |
| `仰视` | low angle |

In the catalog, `(all 5 angles)` means the pose has all five; otherwise the available angles are listed.

## When to use

When the user needs a character in a specific action or pose, needs multi-angle reference for a movement, or describes a pose that is hard to control with text alone.

## How to use

1. In the "Pose catalog" below, find the pose closest to the user's description by category and pose name; if unsure, offer the user 2-3 candidates.
2. Read `references/catalog.csv` and look up the `图片` (image path) column by `姿势名称` (pose name) + `角度` (angle). Paths are **relative to this skill's root**, e.g. `../../img/xxx.png`. Match the angle to the user's camera; default to `正面` (front).
3. Pass that image to the image or video model as a **pose/composition reference** (ControlNet / pose reference / reference image), and state in the prompt: "Reference the pose only; do not reference clothing, hairstyle, or art style."
4. When a pose is needed from several angles, fetch several angles of that pose; for multi-character interaction, fetch one pose for each character.

## Notes

- Reference images are for the pose skeleton only; generated content must comply with the content policy of the platform used.
- Image copyright belongs to the original author ギア (ai-pose-gallery.pages.dev); Chinese curation by anhao/ai-pose-gallery-zh. For personal creative reference only; commercial use is not permitted.

## Pose catalog

Each heading is `体系` (set) · `分类` (category), matching those two CSV columns. Each entry is the exact `姿势名称` (pose name) value, followed by an English gloss and the available angles.

### 全身单人・标准系 · 侧坐・女孩坐 (full body, single, standard · side sit · W-sit)
- 女孩坐・双手扶腿 — W-sit, hands on legs (all 5 angles)
- 女孩坐・双手前撑 — W-sit, hands propped in front (all 5 angles)
- 女孩坐・双手抱头后 — W-sit, hands behind head (all 5 angles)
- 女孩坐・双手后撑 — W-sit, hands propped behind (all 5 angles)
- 侧坐・双腿斜向右侧 — side sit, legs angled to the right (all 5 angles)
- 侧坐・手扶脸颊 — side sit, hand on cheek (all 5 angles)
- 侧坐・单臂上伸 — side sit, one arm reaching up (all 5 angles)
- 女孩坐・手抚颈侧 — W-sit, hand on side of neck (all 5 angles)

### 全身单人・标准系 · 前倾 (full body, single, standard · leaning forward)
- 前倾・手扶膝 — leaning forward, hands on knees (all 5 angles)
- 前倾・手触小腿 — leaning forward, hands touching shins (all 5 angles)
- 前倾・单手扶腰・仰望 — leaning forward, one hand on hip, looking up (all 5 angles)
- 前倾・手扶大腿・臀部后坐 — leaning forward, hands on thighs, hips pushed back (all 5 angles)
- 前倾・双臂自然下垂 — leaning forward, arms hanging naturally (all 5 angles)
- 前倾・单腿后抬 — leaning forward, one leg raised behind (all 5 angles)

### 全身单人・标准系 · 后仰・挺背 (full body, single, standard · leaning back · arched back)
- 后仰・站姿挺背 — leaning back, standing with arched back (all 5 angles)
- 跪立・双手后撑后仰 — kneeling upright, hands propped behind, leaning back (all 5 angles)
- 后仰・双臂上举挺身 — leaning back, arms raised, body arched (all 5 angles)

### 全身单人・标准系 · 坐姿 (full body, single, standard · sitting)
- 后仰坐・单膝立起 — reclined sit, one knee up (all 5 angles)
- 单手支撑・双腿斜向前伸 — propped on one hand, legs extended diagonally forward (all 5 angles)
- 双手后撑挺胸 — hands propped behind, chest out (all 5 angles)
- 三角坐・双膝左倾 — knees-up sit, knees tilted left (all 5 angles)
- 单膝立起・手抚发 — one knee up, hand in hair (all 5 angles)
- 双腿斜伸・手扶腰 — legs extended to the side, hand on hip (all 5 angles)
- 双肘支撑斜倚坐 — reclined sit, propped on both elbows (all 5 angles)
- 单膝立起・双手抱头后 — one knee up, hands behind head (all 5 angles)
- 向右倾・肘部支撑 — leaning right, propped on elbow (all 5 angles)
- 手抚脚踝 — hand on ankle (all 5 angles)
- 双手抱头・挺胸后仰 — hands behind head, chest out, leaning back (all 5 angles)
- 单膝立起・托腮 — one knee up, chin in hand (all 5 angles)
- 双腿悬空后倚 — leaning back, legs raised off the floor (all 5 angles)
- 握脚踝・单膝立起 — holding ankle, one knee up (all 5 angles)

### 全身单人・标准系 · 扭身 (full body, single, standard · twisting)
- 扭身・站姿展臂 — twist, standing with arms spread (all 5 angles)
- 扭身・跪立回望 — twist, kneeling upright, looking back (all 5 angles)
- 扭身・坐姿上体扭转 — twist, seated with upper body turned (all 5 angles)

### 全身单人・标准系 · 站姿 (full body, single, standard · standing)
- 站立・对立式平衡・手扶腰 — standing, contrapposto, hand on hip (all 5 angles)
- 站立・双手撩发 — standing, both hands lifting hair (all 5 angles)
- 站立・回眸顾盼 — standing, glancing back over shoulder (all 5 angles)
- 站立・双手扶腰 — standing, hands on hips (all 5 angles)
- 站立・双臂上举伸展 — standing, arms raised in a stretch (all 5 angles)
- 站立・单手抚后脑 — standing, one hand on back of head (all 5 angles)
- 站立・一手抚颈一手扶腿 — standing, one hand on neck, other hand on leg (all 5 angles)
- 站立・双臂后展挺胸 — standing, arms drawn back, chest out (all 5 angles)
- 站立・单腿后抬 — standing, one leg raised behind (all 5 angles)
- 站立・分腿双手扶腰 — standing, legs apart, hands on hips (all 5 angles)
- 站立・单臂上举顶胯 — standing, one arm raised, hip pushed out (all 5 angles)
- 站立・双手抚后颈 — standing, both hands on back of neck (all 5 angles)
- 站立・发丝飘扬 — standing, hair flowing (all 5 angles)
- 站立・踮脚双臂V字 — standing on tiptoe, arms in a V (all 5 angles)

### 全身单人・标准系 · 趴卧 (full body, single, standard · lying)
- 仰卧・双臂过头 — lying on back, arms overhead (all 5 angles)
- 侧卧・托腮 — lying on side, head propped on hand (all 5 angles)
- 俯卧・抬腿 — lying face down, legs raised (all 5 angles)
- 仰卧・单膝立起 — lying on back, one knee up (all 5 angles)
- 侧卧・腰线曲线 — lying on side, waist curve (all 5 angles)
- 仰卧・双腿竖直向上 — lying on back, legs straight up (all 5 angles)
- 侧卧・单臂过头 — lying on side, one arm overhead (all 5 angles)
- 俯卧・以臂枕头 — lying face down, head resting on arms (all 5 angles)
- 仰卧・胸口上挺 — lying on back, chest lifted (all 5 angles)

### 全身单人・标准系 · 跪立 (full body, single, standard · kneeling)
- 跪立・双手扶腿 — kneeling upright, hands on legs (all 5 angles)
- 跪立・双手抱头后 — kneeling upright, hands behind head (all 5 angles)
- 单膝跪・手扶膝 — kneeling on one knee, hand on knee (all 5 angles)
- 跪立・上体后仰 — kneeling upright, upper body leaning back (all 5 angles)
- 跪立・双臂上举 — kneeling upright, arms raised (all 5 angles)
- 跪立・一手撩发一手扶腰 — kneeling upright, one hand lifting hair, other hand on hip (all 5 angles)
- 单膝跪・仰望 — kneeling on one knee, looking up (all 5 angles)
- 跪立・侧倾・手触地 — kneeling upright, leaning sideways, hand touching the floor (all 5 angles)
- 跪立・双手扶腰后仰 — kneeling upright, hands on hips, leaning back (all 5 angles)
- 跪立・摆胯・单臂上举 — kneeling upright, hip swung out, one arm raised (all 5 angles)

### 全身单人・标准系 · 蹲姿 (full body, single, standard · squatting)
- 蹲姿・手扶膝 — squatting, hands on knees (all 5 angles)
- 蹲姿・单手触地 — squatting, one hand touching the floor (all 5 angles)
- 蹲姿・托腮 — squatting, chin in hand (all 5 angles)
- 蹲姿・手抚发 — squatting, hand in hair (all 5 angles)
- 蹲姿・踮脚双手触地 — squatting on tiptoe, both hands touching the floor (all 5 angles)
- 蹲姿・回头 — squatting, looking back (all 5 angles)
