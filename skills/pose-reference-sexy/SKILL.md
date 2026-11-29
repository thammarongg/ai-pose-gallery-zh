---
name: pose-reference-sexy
description: "Full-body single-figure sexy pose reference library (adult, 18+). Look up white-mannequin reference images by pose name and camera angle to use as pose references for image generation."
---

# Pose Reference · Full Body, Sexy

Human pose reference library (full body, sexy set): 399 white-mannequin pose images at 900×1200, covering 80 poses from 5 camera angles (see the angle legend below). Images live in the repo's `img/` directory, and the `图片` (image path) column holds paths relative to this skill's root, so keep the repo's directory structure intact.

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

### 全身单人・性感系 · 坐姿 (full body, single, sexy · sitting)
- 侧坐・单手支撑・身体柔弯 — side sit, propped on one hand, body softly curved (all 5 angles)
- 正坐・挺胸后仰 — seiza (formal kneeling sit), chest out, leaning back (all 5 angles)
- M字开腿（坐位・双手后撑） — M-shaped open legs (seated, hands propped behind) (front, three-quarter, side, high angle)
- M字开腿（坐位・双手扶膝） — M-shaped open legs (seated, hands on knees) (all 5 angles)
- 大幅V字开腿・双手后撑 — wide V-shaped open legs, hands propped behind (all 5 angles)
- 坐姿・单腿高抬・手握脚踝 — seated, one leg raised high, holding ankle (all 5 angles)
- M字开腿（双肘支撑后仰） — M-shaped open legs (reclined on both elbows) (all 5 angles)
- 伸腿・侧肘支撑坐 — legs extended, sitting propped on one elbow (all 5 angles)
- 坐姿・抱腿打开 — seated, holding legs open (all 5 angles)
- 抱单膝坐・背部后仰 — sitting hugging one knee, back arched (all 5 angles)
- 侧坐・撩发 — side sit, lifting hair (all 5 angles)
- 鸭子坐・双手前撑挤胸 — duck sit (W-sit), hands propped in front, chest squeezed (all 5 angles)
- 单膝立起・双手后撑 — one knee up, hands propped behind (all 5 angles)
- 坐姿・单腿大幅外开（单M字） — seated, one leg opened wide (half M) (all 5 angles)
- 抱膝坐・双膝微开 — sitting hugging knees, knees slightly apart (all 5 angles)

### 全身单人・性感系 · 特殊 (full body, single, sexy · special)
- 桥式高抬胯・双膝打开 — bridge, hips raised high, knees apart (all 5 angles)
- 团身仰翻（侧面・抱大腿） — tucked backward roll (side, holding thighs) (all 5 angles)
- 团身仰翻（侧面・双腿伸向头前） — tucked backward roll (side, legs extended past the head) (all 5 angles)
- 团身仰翻（侧面・双膝落于头侧地面） — tucked backward roll (side, knees on the floor beside the head) (all 5 angles)
- 蹲姿开腿（混混蹲） — open-leg squat (delinquent squat) (all 5 angles)
- 踮脚蹲姿开腿・双手触地 — tiptoe open-leg squat, both hands touching the floor (all 5 angles)
- 桥式（四肢支撑） — bridge (supported on hands and feet) (all 5 angles)
- 站立劈叉（前屈单腿高抬后举） — standing split (bent forward, one leg raised high behind) (all 5 angles)
- 前后劈叉・上体后仰 — front split, upper body leaning back (all 5 angles)
- 左右开腿（全开横叉）・上体抬起 — side split (full straddle), upper body raised (all 5 angles)
- 肩倒立・双腿V字打开 — shoulder stand, legs open in a V (all 5 angles)
- 跪立・向后仰・双手触地 — kneeling upright, leaning back, both hands touching the floor (all 5 angles)
- 蹲姿开腿・双手抱头后 — open-leg squat, hands behind head (all 5 angles)
- 单腿桥式（抬胯・单腿朝天） — single-leg bridge (hips raised, one leg pointing up) (all 5 angles)
- 反向四肢着地（桌面式）・向上顶胯 — reverse all fours (tabletop), hips thrust up (all 5 angles)

### 全身单人・性感系 · 站姿 (full body, single, sexy · standing)
- S形站姿・胯部侧顶 — S-curve stance, hip pushed to the side (all 5 angles)
- 背部后仰・双手撩发 — back arched, both hands lifting hair (all 5 angles)
- 顶胯回眸 — hip pushed out, glancing back (all 5 angles)
- 前倾・手扶膝 — leaning forward, hands on knees (all 5 angles)
- 站立・抱单膝至胸・背部后仰 — standing, one knee hugged to chest, back arched (all 5 angles)
- 手扶墙顶胯（站立后入待位） — hands on wall, hips pushed back (standing rear-entry ready position) (all 5 angles)
- 背向回望・强调臀部 — facing away, looking back, buttocks emphasized (all 5 angles)
- 站立・单腿抬至肩高握踝（I字） — standing, one leg raised to shoulder height, holding ankle (I balance) (all 5 angles)
- 似沐浴中撩发 — lifting hair as if in the shower (all 5 angles)
- 站立挤胸 — standing, chest squeezed (all 5 angles)
- 双臂上举伸展・扭转腰身 — arms raised in a stretch, waist twisted (all 5 angles)
- 站立V字（单腿侧高抬） — standing V (one leg raised high to the side) (all 5 angles)
- 双手背后・挺胸 — hands behind back, chest out (all 5 angles)
- 站立前屈翘臀・双手触地 — standing forward bend, hips raised, both hands touching the floor (all 5 angles)
- 双手扶腰・单膝内收后仰 — hands on hips, one knee turned in, leaning back (all 5 angles)

### 全身单人・性感系 · 趴卧 (full body, single, sexy · lying)
- 侧卧・强调腰线・单腿弯曲 — lying on side, waistline emphasized, one leg bent (all 5 angles)
- 俯卧托腮・双腿上抬 — lying face down, chin in hands, legs raised (all 5 angles)
- 俯卧撑起上身大幅后仰 — lying face down, upper body pushed up in a deep backbend (all 5 angles)
- 仰卧・抬背・单腿高抬 — lying on back, back lifted, one leg raised high (all 5 angles)
- 仰卧・双膝并拢侧倒 — lying on back, knees together and tipped to one side (all 5 angles)
- 俯卧肘撑・双腿伸直微开 — lying face down on elbows, legs straight and slightly apart (all 5 angles)
- 侧卧・手臂过头・描S形曲线 — lying on side, arm overhead, body in an S-curve (all 5 angles)
- 床上侧卧邀约姿势 — lying on side on a bed, inviting pose (all 5 angles)
- 俯卧翘臀 — lying face down, hips raised (all 5 angles)
- 仰卧V字开腿（双腿抬起） — lying on back, legs open in a V (legs raised) (all 5 angles)
- 仰卧・挺背后仰・双臂过头 — lying on back, back arched, arms overhead (all 5 angles)
- 俯卧回望・单膝侧屈 — lying face down, looking back, one knee bent to the side (all 5 angles)
- 侧卧・上腿高抬握踝 — lying on side, upper leg raised high, holding ankle (all 5 angles)
- 仰卧・双膝立起・单臂过头 — lying on back, both knees up, one arm overhead (all 5 angles)
- 俯卧蛙腿（双膝外展） — lying face down, frog legs (knees turned out) (all 5 angles)
- 背向侧卧・臀部线条 — lying on side facing away, hip line (all 5 angles)
- 仰卧・双膝抱至胸前 — lying on back, knees hugged to chest (all 5 angles)
- 俯卧托腮・单腿上抬 — lying face down, chin in hands, one leg raised (all 5 angles)
- 仰卧・单膝外展打开 — lying on back, one knee turned out and open (all 5 angles)
- 肘撑起上身・单膝立起 — upper body propped on elbows, one knee up (all 5 angles)

### 全身单人・性感系 · 跪立・四肢着地 (full body, single, sexy · kneeling · on all fours)
- 跪立・上体后仰・双手抱后脑 — kneeling upright, upper body leaning back, hands behind head (all 5 angles)
- 四肢着地・挺背目视前方 — on all fours, back arched, looking ahead (all 5 angles)
- 双膝大幅外开的跪立・压胯下沉 — kneeling with knees wide apart, hips sunk low (all 5 angles)
- 正坐・撩发 — seiza, lifting hair (all 5 angles)
- 单膝跪・手放大腿 — kneeling on one knee, hand on thigh (all 5 angles)
- 骑乘风・开膝双手前撑・沉胯 — riding style, knees apart, hands propped in front, hips lowered (all 5 angles)
- 骑乘风・开膝沉胯・撩发 — riding style, knees apart, hips lowered, lifting hair (all 5 angles)
- 跪立大幅后仰・双手握脚跟 — kneeling deep backbend, hands gripping heels (all 5 angles)
- 跪立・扭腰・单臂上举 — kneeling upright, waist twisted, one arm raised (all 5 angles)
- 猫式（胸贴地翘臀・侧面） — cat pose (chest to floor, hips raised, side) (all 5 angles)
- 四肢着地・单腿后高抬 — on all fours, one leg raised high behind (all 5 angles)
- 开膝正坐・双手前撑（撒娇请求式） — open-knee seiza, hands propped in front (cute pleading style) (all 5 angles)
- 跪立・向前顶胯 — kneeling upright, hips thrust forward (all 5 angles)
- 跪立・侧向支撑・身体柔弯 — kneeling, propped to the side, body softly curved (all 5 angles)
- 跪立・单手伸向脚跟・挺身后仰 — kneeling, one hand reaching for heel, body arched back (all 5 angles)
