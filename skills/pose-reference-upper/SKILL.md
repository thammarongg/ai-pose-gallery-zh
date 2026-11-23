---
name: pose-reference-upper
description: "Upper-body single-figure pose reference library (cute, sexy, and emphasis sets; partly adult content). Look up white-mannequin reference images by pose name and camera angle to use as pose references for half-body compositions."
---

# Pose Reference · Upper Body

Human pose reference library (upper body): 400 white-mannequin pose images at 900×1200, covering 80 poses from 5 camera angles (see the angle legend below). Images live in the repo's `img/` directory, and the `图片` (image path) column holds paths relative to this skill's root, so keep the repo's directory structure intact.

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

### 上半身单人 · 可爱系 (upper body, single · cute)
- 胸前双手比心 — heart hands at chest (all 5 angles)
- 头顶双臂比心 — arms forming a heart over head (all 5 angles)
- 脸侧手指比心 — finger heart beside face (all 5 angles)
- 下巴下比双V — double V under chin (all 5 angles)
- 辣妹V（手背朝外比V） — gyaru V (V sign with back of hand out) (all 5 angles)
- 握拳贴脸（撒娇） — fists against cheeks (acting cute) (all 5 angles)
- 兔耳手势 — bunny-ears hand gesture (all 5 angles)
- 招财猫猫爪手势 — beckoning-cat paw gesture (all 5 angles)
- 咆哮手势（嗷呜） — roar gesture (rawr) (all 5 angles)
- 嘘——（食指抵唇） — shush (index finger to lips) (all 5 angles)
- 歪头＋手遮单眼（眨眼风） — head tilt + hand over one eye (wink style) (all 5 angles)
- 飞吻 — blowing a kiss (all 5 angles)
- 双掌托腮（花苞手势） — chin on both palms (flower-bud pose) (all 5 angles)
- 食指戳脸 — index finger poking cheek (all 5 angles)
- 萌袖风・双手掩口 — sweater-paws style, hands over mouth (all 5 angles)
- 拜托手势（双手合十） — pleading gesture (palms pressed together) (all 5 angles)
- 抱紧自己・害羞姿势 — hugging self, shy pose (all 5 angles)
- 手指取景框 — finger frame (all 5 angles)
- 将发丝挽至耳后 — tucking hair behind ear (all 5 angles)
- 双手捧脸 — both hands cupping face (all 5 angles)
- 敬礼姿势 — salute (all 5 angles)
- 手指镜头 — pointing at the camera (all 5 angles)
- 打哈欠伸懒腰（单手掩口） — yawning and stretching (one hand over mouth) (all 5 angles)
- 单手比心＋另一手抚胸 — one-hand heart + other hand on chest (all 5 angles)
- 从双手指缝间窥视 — peeking through fingers (all 5 angles)

### 上半身单人 · 性感・大胆系 (upper body, single · sexy · bold)
- 双手捧胸 — both hands cupping breasts (all 5 angles)
- 双手揉胸 — both hands fondling breasts (all 5 angles)
- 手掌遮掩（双手遮蔽） — palms covering (covered with both hands) (all 5 angles)
- 单手遮掩・一手扶腰 — one hand covering, other hand on hip (all 5 angles)
- 单手揉胸・单手撩发 — one hand fondling breast, other hand lifting hair (all 5 angles)
- 褪下肩带动作 — slipping off a shoulder strap (all 5 angles)
- 双手撩发大幅后仰 — both hands lifting hair, deep lean back (all 5 angles)
- 双手抱头・展露腋下 — hands behind head, armpits exposed (all 5 angles)
- 手指沿胸下缘滑动 — fingers tracing the underside of the breasts (all 5 angles)
- 手指抵唇＋单手抚胸 — finger to lips + one hand on chest (all 5 angles)
- 指尖遮掩胸前 — fingertips covering chest (all 5 angles)
- 单手抚胸・单手抚腹 — one hand on chest, other hand on belly (all 5 angles)
- 双手后撑・挺胸突出 — hands propped behind, chest thrust out (all 5 angles)
- 俯卧单手托胸 — lying face down, one hand supporting breast (all 5 angles)
- 四肢着地・挺背后仰仰望 — on all fours, back arched, leaning back and looking up (all 5 angles)
- 四肢着地・单手抚胸 — on all fours, one hand on chest (all 5 angles)
- 豹式伸展（正面） — panther stretch (front) (all 5 angles)
- 跪立后仰・手触脚跟 — kneeling backbend, hands touching heels (all 5 angles)
- 跪立・双手抱后脑 — kneeling upright, hands behind head (all 5 angles)
- 手指含于唇边 — finger held at the lips (all 5 angles)
- 抓握颈侧后仰 — gripping side of neck, leaning back (all 5 angles)
- 双手向内挤并挺出 — both hands squeezing inward, chest pushed out (all 5 angles)
- 侧卧・抱胸 — lying on side, arms around chest (all 5 angles)
- 仰卧・双手抚胸 — lying on back, both hands on chest (all 5 angles)
- 仰卧・双臂上举挺身 — lying on back, arms raised, body arched (all 5 angles)
- 前倾・手放大腿内侧 — leaning forward, hands on inner thighs (all 5 angles)
- 背后解挂钩动作 — unhooking behind the back (all 5 angles)
- 单手遮掩・另一手托起 — one hand covering, other hand lifting (all 5 angles)
- 手探入胸前沟壑 — hand slipped into cleavage (all 5 angles)
- 俯视视角・双手抚胸・上目线 — high-angle view, hands on chest, upward gaze (all 5 angles)

### 上半身单人 · 挤胸・强调事业线系 (upper body, single · chest squeeze · cleavage emphasis)
- 双手比心贴脸（前倾挤胸） — heart hands against face (leaning forward, chest squeezed) (all 5 angles)
- 雏人形式（双手扶膝） — hina-doll style (hands on knees) (all 5 angles)
- 手肘挤胸・扭转腰身 — elbows squeezing chest, waist twisted (all 5 angles)
- 耸肩挤胸（双手下方交叠） — shoulders raised, chest squeezed (hands overlapped below) (all 5 angles)
- 双臂于胸下交叉托起 — arms crossed under chest, lifting (all 5 angles)
- 双手自下托起 — both hands lifting from below (all 5 angles)
- 胸伏桌面 — chest resting on a table (all 5 angles)
- 前臂竖立・从两侧夹紧 — forearms upright, pressing in from both sides (all 5 angles)
- 单臂托起胸部 — one arm lifting chest (all 5 angles)
- 俯视构图・双手放锁骨 — high-angle composition, hands on collarbones (all 5 angles)
- 双手掐腰挺胸 — hands on waist, chest out (all 5 angles)
- 双手从两侧挤胸 — both hands squeezing chest from the sides (all 5 angles)
- 双手背后交握・挺胸 — hands clasped behind back, chest out (all 5 angles)
- 跪立・双手前撑・身体前压 — kneeling upright, hands propped in front, body pressed forward (all 5 angles)
- 单肘撑膝托腮 — one elbow on knee, chin in hand (all 5 angles)
- 双臂抱胸 — arms folded across chest (all 5 angles)
- 单手挤胸・单手抚发 — one hand squeezing chest, other hand in hair (all 5 angles)
- 单肩下沉・身体前倾 — one shoulder dropped, leaning forward (all 5 angles)
- 俯卧肘撑挤胸 — lying face down on elbows, chest squeezed (all 5 angles)
- 后仰・双臂夹紧 — leaning back, arms pressed in (all 5 angles)
- 单臂绕腰・一手抚颈 — one arm around waist, other hand on neck (all 5 angles)
- 双手置上胸向内挤 — hands on upper chest, pressing inward (all 5 angles)
- 手背托腮前倾 — chin on back of hand, leaning forward (all 5 angles)
- 四肢着地俯视（胸口视角） — on all fours, high angle (chest view) (all 5 angles)
- 双臂环抱托胸 — arms wrapped around, lifting chest (all 5 angles)
