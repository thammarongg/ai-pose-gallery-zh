---
name: pose-reference-couple
description: "Two-person pose reference library (adult, 18+). Look up two-figure white-mannequin reference images by pose name and camera angle to use as pose references for two-person compositions."
---

# Pose Reference · Couples, Intimate

Human pose reference library (couples, intimate): 275 white-mannequin pose images at 900×1200, covering 55 poses from 5 camera angles (see the angle legend below). Images live in the repo's `img/` directory, and the `图片` (image path) column holds paths relative to this skill's root, so keep the repo's directory structure intact.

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
- This skill contains adult (18+) poses; do not use it to generate content involving minors or illegal content.
- Image copyright belongs to the original author ギア (ai-pose-gallery.pages.dev); Chinese curation by anhao/ai-pose-gallery-zh. For personal creative reference only; commercial use is not permitted.

## Pose catalog

Each heading is `体系` (set) · `分类` (category), matching those two CSV columns. Each entry is the exact `姿势名称` (pose name) value, followed by an English gloss and the available angles.

### 双人缠绵 · 侧卧位 (couple, intimate · side-lying position)
- 侧身・单腿搭肩 — on side, one leg over shoulder (all 5 angles)
- 双腿交叉・单腿搭肩 — legs crossed, one leg over shoulder (all 5 angles)
- 肘撑・从旁俯视 — propped on elbow, looking down from the side (all 5 angles)

### 双人缠绵 · 后入位 (couple, intimate · rear-entry position)
- 手扶膝前倾站立 — standing bent forward, hands on knees (all 5 angles)
- 前方四肢着地・后方跪立 — front partner on all fours, rear partner kneeling upright (all 5 angles)
- 手撑地面・双腿被抱 — hands on the floor, legs held up (all 5 angles)
- 胸贴地・抬胯 — chest to floor, hips raised (all 5 angles)
- 深度前屈・双手触地 — deep forward bend, both hands touching the floor (all 5 angles)
- 俯卧抬起单腿 — lying face down, one leg raised (all 5 angles)
- 前倾弯腰・自后方扶腰 — bent forward at the waist, held at the hips from behind (all 5 angles)

### 双人缠绵 · 坐位 (couple, intimate · seated position)
- 双腿交缠・双手相拉 — legs intertwined, holding and pulling hands (all 5 angles)
- 双手后撑・双腿缠绕 — hands propped behind, legs wrapped around (all 5 angles)

### 双人缠绵 · 坐位贴身 (couple, intimate · seated, close contact)
- 侧坐・单腿高抬伸直 — side sit, one leg raised high and straight (all 5 angles)

### 双人缠绵 · 正常位（传教士） (couple, intimate · missionary position)
- 抬起脚踝・V字打开 — ankles lifted, legs open in a V (all 5 angles)
- 双腿搭肩俯身压上 — legs over shoulders, partner leaning in on top (all 5 angles)
- 伸腿交叠 — legs extended and overlapping (all 5 angles)
- 双腿缠腰相拥 — legs wrapped around waist, embracing (all 5 angles)
- 双腕过头交叠・抱膝 — wrists crossed overhead, knees held (all 5 angles)
- 仰卧・以膝撑起腰身 — lying on back, hips propped up on knees (all 5 angles)
- 仰卧・腰部被高高抱起 — lying on back, hips lifted high (all 5 angles)
- 俯身覆上・亲吻胸前 — leaning over on top, kissing the chest (all 5 angles)
- 膝盖拉至肩・手握脚踝 — knees pulled to shoulders, holding ankles (all 5 angles)
- 抱住膝弯・大幅打开 — holding the backs of the knees, spread wide (all 5 angles)
- 双膝抱至胸前 — knees pulled to chest (all 5 angles)

### 双人缠绵 · 立位 (couple, intimate · standing position)
- 面对面・抱起单膝 — face to face, one knee lifted (all 5 angles)
- 双臂前伸・腰部被扶 — arms reaching forward, held at the waist (all 5 angles)
- 双手腕举过头・被按住 — wrists raised overhead, pinned (all 5 angles)
- 自背后环抱胸前 — embraced from behind, arms around chest (all 5 angles)

### 双人缠绵 · 立位贴身 (couple, intimate · standing, close contact)
- 相拥・双腿交缠 — embracing, legs intertwined (all 5 angles)
- 伸展身体・单腿后举 — body stretched, one leg raised behind (all 5 angles)
- 耳边低语・手触脸颊 — whispering in ear, hand touching cheek (all 5 angles)
- 被横抱・背部后仰 — carried in arms, back arched (all 5 angles)

### 双人缠绵 · 背向坐位 (couple, intimate · reverse seated position)
- 自背后环抱・令其坐于膝上 — embraced from behind, seated on partner's lap (all 5 angles)
- 侧坐于膝上被拥 — side-sitting on lap, embraced (all 5 angles)
- 双腿搭放・倚靠膝上 — legs draped over, leaning on lap (all 5 angles)
- 背向・蹲于膝上 — facing away, squatting on lap (all 5 angles)
- 膝上・身体前倾 — on lap, leaning forward (all 5 angles)
- 越过背后・手抚胸前 — reaching around from behind, hand on chest (all 5 angles)
- 背靠・双膝大幅打开 — leaning back against partner, knees spread wide (all 5 angles)

### 双人缠绵 · 贴脸系 (couple, intimate · face-close positions)
- 双腿之间俯卧依偎 — lying face down between legs, nestled close (all 5 angles)
- 抬高腰身・面庞贴近 — hips raised, face close (all 5 angles)
- 倒抱交错 — inverted embrace, interlocked (all 5 angles)
- 双腿之间四肢着地 — on all fours between legs (all 5 angles)
- 上方叠压交错 — lying on top, inverted and interlocked (all 5 angles)
- 跨跪于脸部上方 — kneeling astride above the face (all 5 angles)

### 双人缠绵 · 贴身 (couple, intimate · close contact)
- 双腿之间托腮 — chin in hands between legs (all 5 angles)

### 双人缠绵 · 趴卧 (couple, intimate · lying)
- 搭腿同眠 — sleeping together, leg draped over (all 5 angles)

### 双人缠绵 · 面对面坐位 (couple, intimate · face-to-face seated position)
- 盘腿相拥 — cross-legged, embracing (all 5 angles)
- 膝上・双腿绕腰 — on lap, legs wrapped around waist (all 5 angles)

### 双人缠绵 · 骑乘位 (couple, intimate · riding position, on top)
- 背向・坐于腰上 — facing away, sitting on hips (all 5 angles)
- 上方叠压・双腿伸展 — lying on top, legs extended (all 5 angles)
- 面对面・坐于腰上 — face to face, sitting on hips (all 5 angles)
- 倚靠立起之膝而坐 — sitting leaning back against raised knees (all 5 angles)
- 抱紧抬起之单腿 — hugging one raised leg (all 5 angles)
- 双腿前伸而坐 — sitting with legs extended forward (all 5 angles)
