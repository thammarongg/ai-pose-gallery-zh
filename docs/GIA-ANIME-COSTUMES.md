# Costume asset sources and updates

The existing realistic costume IDs and the 440 CharaDB IDs remain unchanged.

## ギア anime costumes

- Original site: [衣装集 アニメ版](https://ai-costume-anime-gallery.pages.dev/), by ギア (@giaaibusi).
- Includes 1,320 metadata records with IDs of the form `gia-anime-<original ID>`. The top-level category is `二次元` (anime); the eight Chinese categories, names, and tags reuse those of the corresponding realistic entries.
- The pinned reference snapshot comes from [hongye007/open-pose-costume](https://github.com/hongye007/open-pose-costume/blob/f08f2e48675caeec85f091dde308cd906582b50f/data/source/costume-anime.json), revision `f08f2e48675caeec85f091dde308cd906582b50f`.
- The project stores only the metadata snapshot and its SHA-256. Thumbnails, preview images, and original PNGs are requested directly from the original site; they are not bulk-downloaded or mirrored. Image usage terms are governed by the original author's statement; this project's code license must not be read as a license to redistribute the images.
- If the original site is unavailable, image loading is affected. The historical snapshot is used to keep the catalog stable and traceable; it is not an image backup.

## Reproduction and verification

Run `python scripts/import_gia_anime.py` to rebuild the catalog and source records from the pinned snapshot; it does not download images. Before updating the snapshot, review the original author's statement and the upstream revision, then update the pinned hash and count checks.

The total number of costumes is 3,167: 1,407 original realistic, 440 CharaDB, and 1,320 ギア anime. ComfyUI only allows original-image URLs exactly listed in the catalog, keeps CharaDB JPEG, and supports ギア PNG/WebP. Limits are 10 MiB, 20 megapixels, and a 20-second timeout; upstream redirects and arbitrary URLs are rejected. Unknown external source IDs raise an explicit error.
