---
name: portrait-reference
description: "Portrait hairstyle and face reference library (1499 portraits; short, medium, medium-long, and long hair; 51 hairstyles). Look up portrait reference images by hair length, hairstyle, and front-face vs. styling-mood section to use as references for a character's face shape, hairstyle, and makeup."
---

# Portrait Reference · Hairstyles & Faces

Portrait reference library: 1499 portrait reference images (short, medium, medium-long, and long hair; 51 detailed hairstyles). All portraits are photorealistic images of young East Asian women, used to lock in a character's face shape, facial features and overall impression, hairstyle, and hair color. Images live in the repo's `img/portrait/` directory; keep the repo's directory structure intact.

## When to use

When the user wants to create a new character, specify a hairstyle, hair length, or hair color, needs a clear face reference, or wants several images to keep the same face.

## How to use

1. Use the "Hairstyle catalog" below to choose the hair length and hairstyle; if the user only describes a style, prefer entries whose `热门` (popular) value is `是` (yes).
2. In `references/catalog.csv`, filter by `发长` (hair length) + `发型名称` (hairstyle name) (or `标题` (title)). For a front-face reference, choose `分区=正脸参考` (front-face reference); for overall mood or makeup, choose `分区=造型氛围` (styling & mood). Pick 1-3 candidates.
   `catalog.csv` has 1499 rows; use `grep` or column filters to read only the relevant rows, and don't load the whole file into context.
3. Take that row's `图片` (image path) column (a path relative to this skill's root, e.g. `../../img/portrait/f71f980dde3.webp`) and pass it to the image/video model as a **portrait/face reference image**. State in the prompt: "Reference the face shape and hairstyle; regenerate clothing, pose, and background according to the user's request."
4. Combine skills: the portrait image sets the face and hairstyle, the costume reference skill sets the outfit, and the pose reference skill sets the pose, giving you a complete character.

## Notes

- Reference images are for clothing/portrait feature reference only; generated content must comply with the content policy of the platform used. Do not use them to impersonate real people.
- Image copyright belongs to the original author ギア (ai-costume-gallery.pages.dev / ai-portrait-gallery.pages.dev); Chinese curation by anhao/ai-pose-gallery-zh. For personal creative reference only; commercial use is not permitted.

## Hairstyle catalog

Each heading is a `发长` (hair length) value; each entry is the exact `发型名称` (hairstyle name) value, followed by an English gloss and the number of portraits.

- `分区` (section) values: `正脸参考` (front-face reference, 893) and `造型氛围` (styling & mood, 606). `正脸参考` images are clean, ID-photo-like frontal portraits, suited to locking in face shape, facial features, and hairstyle; `造型氛围` images are selfie or everyday-scene mood shots, suited to makeup and overall style reference.

### 短发 (short hair, 727 portraits)
- 标准基础款 — standard basic (301)
- 一刀切直发波波头（无刘海） — blunt straight bob (no bangs) (40)
- 前长后短菱形短波波头（黑发） — diamond-shaped short A-line bob, longer in front (black hair) (40)
- 挽耳帅气短发（无刘海） — cool tucked-behind-ear short cut (no bangs) (40)
- 收腰感短发（长发尾・空气刘海） — short cut with a nipped-in silhouette (long ends, airy see-through bangs) (39)
- 圆润短波波头（空气刘海・深棕色） — rounded short bob (airy bangs, dark brown) (39)
- 眉上齐刘海迷你波波头 — mini bob with blunt bangs above the brows (38)
- 韩式流苏一刀切波波头（八字侧刘海） — Korean tassel-cut blunt bob (curtain bangs) (38)
- 蘑菇头短发（长刘海） — mushroom short cut (long bangs) (36)
- 自然微卷迷你波波头 — naturally wavy mini bob (20)
- 短款狼尾头（迷你狼尾） — short wolf cut (mini wolf) (16)
- 浅亮奶茶色短波波头 — light, bright milk-tea short bob (12)
- 挑染圆润感短发 — rounded short cut with highlights (12)
- 修颜层次短波波头 — face-framing layered short bob (12)
- 内扣单卷波波头（薰衣草灰） — bob with a single under-curl (lavender gray) (12)
- 湿发感长刘海短波波头 — wet-look short bob with long bangs (11)
- 螺旋卷烫短波波头（黑发） — spiral-perm short bob (black hair) (11)
- 外翘波波头（深发色） — flipped-out bob (dark hair) (10)

### 中发 (medium hair, 376 portraits)
- 标准基础款 — standard basic (178)
- 两用刘海・单卷中发波波头 — two-way bangs, medium bob with a single curl (12)
- 蓬松密集卷烫中发 — voluminous tight-perm medium hair (12)
- 齐刘海直发中发 — straight medium hair with blunt bangs (12)
- 蝴蝶剪层次发（榛果色） — butterfly-cut layers (hazelnut) (12)
- 酒红色轻透层次发 — airy burgundy layers (12)
- 自然微卷中发（电棒卷风） — naturally wavy medium hair (curling-iron style) (12)
- 层次感齐肩长波波头（薄荷米色） — layered shoulder-length long bob (mint beige) (12)
- 一刀切外翘中长波波头 — blunt flipped-out medium-long bob (12)
- 前长后短中波波头（栗子米色） — medium A-line bob, longer in front (chestnut beige) (12)
- 柔顺光泽直发中波波头（无刘海） — sleek, glossy straight medium bob (no bangs) (12)
- 厚重感层次中发（法式手刷染） — full-bodied layered medium hair (French hand-painted balayage) (12)
- 锁骨长层次波波头（烟灰米色） — collarbone-length layered bob (smoky ash beige) (12)
- 收腰感波波头（内层挑染） — bob with a nipped-in silhouette (underlayer highlights) (11)
- 浅亮奶茶灰米色中发 — light, bright milk-tea gray-beige medium hair (11)
- 韩式轻羽剪层次发 — Korean feather-cut layers (11)
- 内扣单卷层次中发（柔和米色） — layered medium hair with a single under-curl (soft beige) (11)
- 中长狼尾卷发 — medium-long curly wolf cut (10)

### 中长发 (medium-long hair, 260 portraits)
- 标准基础款 — standard basic (140)
- 两用刘海・韩式层次发 — two-way bangs, Korean layers (8)
- 空气齐刘海・碎发层次剪 — airy blunt bangs, textured layered cut (8)
- 螺旋卷烫韩式中长发 — spiral-perm Korean medium-long hair (8)
- 中长狼尾头（樱桃红） — medium-long wolf cut (cherry red) (8)
- 顺直中长发（有刘海・深发色） — straight medium-long hair (with bangs, dark hair) (8)
- 自然微卷中长发 — naturally wavy medium-long hair (8)
- 修颜层次中长发（奶茶米色） — face-framing layered medium-long hair (milk-tea beige) (8)
- 黑亮光泽层次中长发 — glossy black layered medium-long hair (8)
- 韩式轻羽剪层次发（灰米色） — Korean feather-cut layers (gray beige) (8)
- 单卷层次与碎发修饰（巧克力棕） — single-curl layers with face-framing wisps (chocolate brown) (8)
- 斜刘海空气感卷发 — airy curls with side-swept bangs (8)
- 高层次剪裁（薰衣草灰米色） — high-layer cut (lavender gray-beige) (7)
- 长款狼尾头（水母头） — long wolf cut (jellyfish cut) (7)
- S型收腰中长发（透明感发色） — S-curve medium-long hair with a nipped-in silhouette (translucent hair color) (6)
- 高层次剪×发尾染（金发） — high-layer cut × dyed ends (blonde) (6)
- 蝴蝶剪层次发（薄荷米色・空气刘海） — butterfly-cut layers (mint beige, airy bangs) (6)

### 长发 (long hair, 136 portraits)
- 标准基础款 — standard basic (136)
