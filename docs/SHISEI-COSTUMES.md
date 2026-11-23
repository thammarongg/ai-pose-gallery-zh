# Shisei Chinese historical costumes

## Shisei Chinese historical costumes

- Source: [wquguru/shisei](https://github.com/wquguru/shisei), pinned revision `8f61ceab10e45f8d3afd254900903733a0ba76ee`.
- Only the HC-type costumes in `data/costumes.json` are imported: 60 candidates, of which C007, C014, and C015 have no images, for a final 57 outfits and 227 valid views. No Shisei poses are imported.
- The top-level category is `现实` (real-world), the category is `中国历代` (Chinese historical), and IDs look like `shisei-C001`. Each outfit gets one card; its detail view supports whichever of the front, three-quarter, side, and back views actually exist.
- Labeled **Shisei / wquguru · AI-generated costume reference · CC0**. These assets are creative references, not professional reconstructions of historical clothing.
- The original project's images and its own data are CC0 1.0. The original [LICENSE-images](../data/shisei/LICENSE-images) and [NOTICE](../data/shisei/NOTICE) from the pinned version are kept with the assets. CC0 itself does not require attribution; this project still displays the source.
- Includes the original w300/w900 WebP files, 227 of each, for 454 files totaling 6,054,726 bytes (about 5.77 MiB), not re-encoded. Each file's pinned source URL, size, and SHA-256 are recorded in `data/shisei/images-manifest.json`.

## Updating and reproduction

Run `python scripts/import_shisei_costumes.py` to rebuild the Chinese catalog and manifest from the pinned snapshot without network access. If images are missing, add `--download-shisei`; if the raw domain is unreachable, add `--github-cli /path/to/gh` to fetch the same files at the pinned revision through a logged-in CLI, without reading or printing the token.

The total number of costumes is 1,904: 1,407 original realistic, 440 CharaDB, and 57 Chinese historical; old IDs are kept. Recipes store selectedView along with the compatible legacy image fields, so old recipes can still be read. The ComfyUI costume and character recipe nodes add an optional costume_view, defaulting to front; a non-default view that doesn't exist raises an explicit error. Before updating the snapshot, review the pinned revision, license, and catalog counts, then update the pinned hashes in the script.
