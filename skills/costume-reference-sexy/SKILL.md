---
name: costume-reference-sexy
description: "Lingerie, sleepwear, and sexy outfit reference library (adult, 18+; 339 sets). Look up outfit reference images by item, color, or style to use as costume references for image generation."
---

# Costume Reference · Lingerie & Sexy

Outfit reference library: 339 complete outfit reference images (each shows one outfit as a person-free flat-lay or floating display, including shoes, bags, and accessories), with Chinese item tags and English prompt keywords. Images live in the repo's `img/costume/` directory; keep the repo's directory structure intact.

## When to use

When the user wants to change a character's outfit, specify an outfit for a particular season or occasion, or describes clothing that is hard to control precisely with text.

## How to use

1. Use the "Category overview" below to pick a category, then break the user's description into item, color, and material keywords (e.g. `白色 针织 半身裙`: white, knit, skirt). The `服装名称` and `标签` columns are in Chinese; `英文关键词` is in English.
2. Search the `服装名称` (costume name), `标签` (tags), and `英文关键词` (English keywords) columns of `references/catalog.csv` (`grep` for several keywords and intersect the results), and pick the 1-3 closest sets. If unsure, list the candidates' costume names for the user to choose from.
   `catalog.csv` has 339 rows; use `grep` or column filters to read only the relevant rows, and don't load the whole file into context.
3. Take that row's `图片` (image path) column (a path relative to this skill's root, e.g. `../../img/costume/LNG-0105.webp`) and pass it to the image/video model as a **costume reference image**. State in the prompt: "Reference only the clothing style and color scheme; do not reference the person's face, hairstyle, pose, or background." Append that row's `英文关键词` to improve fidelity.
4. When there is also a character image, the character image supplies the face and hairstyle and the costume image supplies the outfit; if a fixed pose is needed, combine with a pose reference skill.

## Notes

- Reference images are for clothing/portrait feature reference only; generated content must comply with the content policy of the platform used. Do not use them to impersonate real people.
- This skill contains adult (18+) content; do not use it to generate content involving minors or illegal content.
- Image copyright belongs to the original author ギア (ai-costume-gallery.pages.dev / ai-portrait-gallery.pages.dev); Chinese curation by anhao/ai-pose-gallery-zh. For personal creative reference only; commercial use is not permitted.

## Category overview

Bold names are the exact `分类` (category) values. Tags are `标签` values, each followed by an English gloss.

- **内衣・睡衣** (lingerie · sleepwear, 199 sets). Common tags: 蕾丝 lace, 长筒丝袜 stockings, 缎面 satin, 文胸 bra, 内裤 briefs, 短裤 shorts, 高跟鞋 heels, 吊带衫 camisole, 黑色 black, 蝴蝶结 ribbon/bow, 颈链 choker, 短袜 socks, 腰带 belt, 粉色 pink, 罩衫 robe, 开衫 cardigan, 藏青色 navy, 红色 red, 象牙白 ivory, 白色 white, 荷叶边 frill, 碎花 floral, 项链 necklace, 银色 silver, 发箍 headband
- **性感穿搭** (sexy outfits, 140 sets). Common tags: 迷你 mini, 连衣裙 dress, 长筒丝袜 stockings, 白色 white, 高跟鞋 heels, 靴子 boots, 半身裙 skirt, 黑色 black, 荷叶边 frill, 束腰胸衣 corset, 发箍 headband, 红色 red, 手套 gloves, 百褶 pleated, 短袜 socks, 缎面 satin, 礼帽 hat, 粉色 pink, 蕾丝 lace, 丝绒 velvet, 蝴蝶结 ribbon/bow, 围裙 apron, 颈链 choker, 针织 knit, 高领 turtleneck
