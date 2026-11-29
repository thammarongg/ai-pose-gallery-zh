---
name: costume-reference-anime
description: "Search the Chinese names, categories, and Danbooru tags of the 440 anime-style outfits in the public CharaDB release. Images must be loaded online from the original site and are subject to that source's separate terms."
---

# Anime Costume Reference

Search `references/catalog.csv` by Chinese name (`服装名称`, costume name), category (`分类`), English keywords (`英文关键词`), or `charadb-Oxxx` ID (`ID`). The data was imported from a pinned official commit; images are not distributed with the repo. See `NOTICE.md` at the repo root for full source notes and `data/charadb/source.json` for the source version.

1. By default, offer 1-3 candidates with their name, ID, original English tags, and source link. Do not randomly mix in real-world clothing.
2. First tell the user: CharaDB images are for reference only. They must not be used to depict real people or minors, and redistributing, reposting, or reselling the original or edited images is prohibited. The images are not covered by MIT/CC0, and no attribution is required. No additional permission has been obtained for remote display or for sending images to a model, so hotlinking must not be assumed to be automatically allowed.
3. Only after the user has explicitly chosen an entry and confirmed that the intended use meets the author's terms, read that entry's exact original-site image URL from the CSV (`图片URL`, image URL) as the reference. Do not rewrite it into any other remote address, and do not bulk-download, keep mirrors, or commit images. Before sending an image to a model, tell the user it will be sent to the service they chose.
4. Do not use these images for dressing real people or for works involving minors. If a compliant use cannot be confirmed, use only the CC0 tags and provide the original-site link. The face, hairstyle, pose, and background of the character in a reference image should not be treated as costume requirements.
5. Keep the English tags verbatim, and add your own character tags as needed. Entries with `敏感=True` (`敏感` = sensitive) are excluded by default; include them as candidates only when an adult user explicitly requests suitable adult-oriented material. This field is not an age or content detector.

Original site: https://charadb-2fi.pages.dev/ . [Official license](https://github.com/taki-ttt/charadb/blob/main/LICENSE). Offline, you can still search the CSV and copy tags; images and generated references require the source to be online. Do not substitute a third-party mirror on your own.
