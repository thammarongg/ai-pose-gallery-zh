---
name: costume-reference
description: "Everyday outfit reference library (spring, summer, fall, winter, party and formal wear, swimwear and resort; 1068 sets). Look up complete outfit reference images by season, item, color, or style to use as costume references for image/video generation."
---

# Costume Reference · Everyday

Outfit reference library: 1068 complete outfit reference images (each shows one outfit as a person-free flat-lay or floating display, including shoes, bags, and accessories), with Chinese item tags and English prompt keywords. Images live in the repo's `img/costume/` directory; keep the repo's directory structure intact.

## When to use

When the user wants to change a character's outfit, specify an outfit for a particular season or occasion, or describes clothing that is hard to control precisely with text.

## How to use

1. Use the "Category overview" below to pick a category, then break the user's description into item, color, and material keywords (e.g. `白色 针织 半身裙`: white, knit, skirt). The `服装名称` and `标签` columns are in Chinese; `英文关键词` is in English.
2. Search the `服装名称` (costume name), `标签` (tags), and `英文关键词` (English keywords) columns of `references/catalog.csv` (`grep` for several keywords and intersect the results), and pick the 1-3 closest sets. If unsure, list the candidates' costume names for the user to choose from.
   `catalog.csv` has 1068 rows; use `grep` or column filters to read only the relevant rows, and don't load the whole file into context.
3. Take that row's `图片` (image path) column (a path relative to this skill's root, e.g. `../../img/costume/SPR-0001.webp`) and pass it to the image/video model as a **costume reference image**. State in the prompt: "Reference only the clothing style and color scheme; do not reference the person's face, hairstyle, pose, or background." Append that row's `英文关键词` to improve fidelity.
4. When there is also a character image, the character image supplies the face and hairstyle and the costume image supplies the outfit; if a fixed pose is needed, combine with a pose reference skill.

## Notes

- Reference images are for clothing/portrait feature reference only; generated content must comply with the content policy of the platform used. Do not use them to impersonate real people.
- Image copyright belongs to the original author ギア (ai-costume-gallery.pages.dev / ai-portrait-gallery.pages.dev); Chinese curation by anhao/ai-pose-gallery-zh. For personal creative reference only; commercial use is not permitted.

## Category overview

Bold names are the exact `分类` (category) values. Tags are `标签` values, each followed by an English gloss.

- **春季穿搭** (spring outfits, 215 sets). Common tags: 包 bag, 迷你 mini, 白色 white, 半身裙 skirt, 蝴蝶结 ribbon/bow, 黑色 black, 米色 beige, 象牙白 ivory, 针织 knit, 吊带衫 camisole, 凉鞋 sandals, 开衫 cardigan, 短袜 socks, 夹克 jacket, 连衣裙 dress, 牛仔 denim, 项链 necklace, 中长 midi, 长裤 pants, 蓝色 blue, 百褶 pleated, 绿色 green, 运动鞋 sneakers, 蕾丝 lace, 灰色 gray
- **夏季穿搭** (summer outfits, 254 sets). Common tags: 包 bag, 凉鞋 sandals, 白色 white, 短袜 socks, 黑色 black, 迷你 mini, 项链 necklace, 蕾丝 lace, 半身裙 skirt, 连衣裙 dress, 牛仔 denim, 蝴蝶结 ribbon/bow, 衬衫 shirt, 开衫 cardigan, 银色 silver, 皮质 leather, 蓝色 blue, 运动鞋 sneakers, 短裤 shorts, 托特包 tote, 吊带衫 camisole, 针织 knit, 长裤 pants, 金色 gold, 百褶 pleated
- **秋季穿搭** (fall outfits, 244 sets). Common tags: 包 bag, 黑色 black, 针织 knit, 棕色 brown, 靴子 boots, 迷你 mini, 皮质 leather, 半身裙 skirt, 蝴蝶结 ribbon/bow, 连裤袜 tights, 开衫 cardigan, 连衣裙 dress, 短袜 socks, 长裤 pants, 麂皮 suede, 大衣 coat, 乐福鞋 loafers, 金色 gold, 牛仔 denim, 百褶 pleated, 象牙白 ivory, 项链 necklace, 夹克 jacket, 米色 beige, 酒红色 burgundy
- **冬季穿搭** (winter outfits, 253 sets). Common tags: 针织 knit, 靴子 boots, 黑色 black, 包 bag, 迷你 mini, 毛绒 fur, 半身裙 skirt, 连裤袜 tights, 棕色 brown, 皮质 leather, 灰色 gray, 夹克 jacket, 连衣裙 dress, 象牙白 ivory, 红色 red, 羊毛 wool, 长裤 pants, 大衣 coat, 米色 beige, 短袜 socks, 蝴蝶结 ribbon/bow, 麂皮 suede, 银色 silver, 吊带衫 camisole, 高领 turtleneck
- **派对・礼服** (party · formal wear, 48 sets). Common tags: 连衣裙 dress, 高跟鞋 heels, 迷你 mini, 连裤袜 tights, 缎面 satin, 浅口单鞋 pumps, 手套 gloves, 半身裙 skirt, 吊带衫 camisole, 中长 midi, 蕾丝 lace, 蝴蝶结 ribbon/bow, 薄荷绿 mint green, 包 bag, 薄纱 tulle, 项链 necklace, 黑色 black, 丝绒 velvet, 雪纺 chiffon, 粉色 pink, 蓝色 blue, 米色 beige, 象牙白 ivory, 红色 red, 薰衣草紫 lavender
- **泳装・度假** (swimwear · resort, 54 sets). Common tags: 凉鞋 sandals, 包 bag, 半身裙 skirt, 泳衣 swimsuit, 礼帽 hat, 荷叶边 frill, 衬衫 shirt, 迷你 mini, 薄荷绿 mint green, 开衫 cardigan, 短裤 shorts, 托特包 tote, 蓝色 blue, 金色 gold, 腰带 belt, 墨镜 sunglasses, 蝴蝶结 ribbon/bow, 波点 polka dot, 黑色 black, 针织 knit, 碎花 floral, 长裤 pants, 项链 necklace, 夹克 jacket, 运动鞋 sneakers
