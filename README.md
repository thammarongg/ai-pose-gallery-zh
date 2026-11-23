# AI Character Reference & Compositing Workbench · Chinese Edition (3-in-1)

> **Pose library (1,439 blank-mannequin renders + 1,439 depth maps) + costume library (3,224 outfits: ギア realistic 1,407 + Shisei Chinese historical 57 outfits/227 views + ギア anime 1,320 + CharaDB anime 440) + portrait library (1,499 people) = 6,162 fully Chinese reference records / 12,022 local high-res images, plus 1,760 reference images loaded from source sites**, integrated with a **workbench that connects directly to 5 AI image APIs** and a **native ComfyUI custom node plugin (`custom_nodes`)**.

![Gallery overview preview](docs/preview.jpg)

![AI character studio preview](docs/studio.jpg)

<details><summary>Mobile preview</summary>

![Mobile preview](docs/mobile.jpg)

</details>

**Upstream live demo (Chinese edition):** <https://ai-pose-gallery.anhao.app/>
**Original sites:**
- Pose library (blank mannequin): <https://ai-pose-gallery.pages.dev/>
- Pose depth map library (Depth): <https://ai-pose-depth-gallery.pages.dev/>
- Costume library: <https://ai-costume-gallery.pages.dev/>
- Portrait library: <https://ai-portrait-gallery.pages.dev/>

**Original gallery author:** ギア (@giaaibusi); anime costume author: たき AI ([@taki_auto](https://x.com/taki_auto) · [CharaDB](https://charadb-2fi.pages.dev/)).
**Chinese edition maintainer:** Anhao · [X @anhao_ai](https://x.com/anhao_ai)
**Upstream GitHub (Chinese edition):** <https://github.com/anhao/ai-pose-gallery-zh>
**This English fork:** <https://github.com/thammarongg/ai-pose-gallery-zh>

> ⚠️ **Disclaimer (required reading)**:
> 1. **Learning and creative use only**: This project and its plugin/workflows are **for personal learning, figure and motion study, lawful artistic creation, and technical exchange only**. Any use that violates laws or regulations, produces illegal or pornographic content, or infringes the lawful rights of others (such as face-swapping real people without authorization) is strictly prohibited.
> 2. **NSFW content notice**: The galleries include some 18+ adult-oriented mannequin poses and lingerie/sexy outfit references. These are hidden by **Safe Mode (SFW)**, which is on by default. **Minors are strictly prohibited from unlocking or accessing them.**
> 3. **Source and copyright notice**: The original pose, realistic costume, and portrait reference images come from the public sites of the original author **ギア (@giaaibusi)**; the 440 anime costumes come from **たき AI (@taki_auto)**'s [CharaDB](https://charadb-2fi.pages.dev/) (see its [LICENSE](https://github.com/taki-ttt/charadb/blob/main/LICENSE)). Copyright belongs to the respective original authors. This repository is only a Chinese translation and compilation, archived for engineering study; repackaging and reselling the gallery images is prohibited. Users bear sole legal responsibility for any consequences of improper use.

---

## What this is

The original sites are three AI art reference galleries (poses, costumes, portraits) published by ギア (@giaaibusi). All of their metadata is in Japanese, spread across three separate sites. This repository (v2.0) **merges the three sites into one, translates everything into Chinese, and adds an AI character studio and a native ComfyUI plugin**:

1. **Full local mirror of three libraries across four sites (11,568 images)**: includes every thumbnail and high-res original from the pose library (2,878 blank-mannequin images + 2,878 depth map WebP images), the costume library (2,814 WebP images), and the portrait library (2,998 images, full-size `1600×2000` high-res WebP). Supports fully offline browsing and static hosting.
2. **Fully Chinese metadata for the original galleries**: pose systems, pose categories, costume styles, outfit tags, portrait sections, hair lengths, and 51 detailed hairstyles are all translated into idiomatic Chinese, so the auto-assembled image prompts contain no stray Japanese.
3. **3-in-1 AI character studio (Web Studio)**: a responsive multi-page app (PC / tablet / phone) built with **React 19 + Tailwind CSS 4 + TypeScript 7 + shadcn/ui + TanStack Router**:
   - Pick any **portrait + costume + pose (with one-click switching between blank mannequin and depth map)** from the three libraries to build a recipe, or randomize a character in one click;
   - Add multiple custom extra reference images by drag and drop, clipboard paste (`Cmd+V` / `Ctrl+V`), or URL;
   - Built-in **direct connections to 5 AI image APIs** (Google Gemini, OpenAI GPT Image, Alibaba Cloud Bailian Qwen, ByteDance Volcano Ark Doubao, **local ComfyUI**), with generation history persisted locally in **IndexedDB**.
4. **Native ComfyUI custom node plugin (`custom_nodes`)**: this repository is also a plug-and-play ComfyUI plugin! `git clone` it into `ComfyUI/custom_nodes/` to get 4 custom nodes on the ComfyUI canvas: **pose / costume / portrait / 3-in-1 character recipe** (the pose and recipe nodes include a `use_depth` depth map toggle that can feed ControlNet Depth directly), plus a built-in **visual pop-up image picker for all 6,162 Chinese records**.

---

## Core features

### 1. Three reference libraries (poses / costumes / portraits)
- **Pose reference library (`/poses`)**: 4 systems (full-body single · standard `全身单人・标准系` / full-body single · sexy `全身单人・性感系` / upper-body single `上半身单人` / intimate couple `双人缠绵`), 26 motion categories, 288 pose groups, and 5 views (front / front three-quarter / side / back / top-down). Supports **grouped-by-pose / single-image** browsing modes, multi-angle switching inside cards, and **one-click `[ Blank mannequin | Depth map ]` switching for preview and download**.
- **Costume reference library (`/costumes`)**: 8 outfit categories (spring / summer / autumn / winter / lingerie & sleepwear / sexy outfits / swimwear & resort / party & formal wear), 86 detailed Chinese tags, and English prompt keywords.
- **Portrait reference library (`/portraits`)**: 2 sections (front-face reference `正脸参考` 893 / styling & mood `造型氛围` 606), 4 hair lengths (short `短发` / medium `中发` / medium-long `中长发` / long `长发`), and 51 detailed hairstyles, with one-click filters for **curated collections** and **popularity rankings**.
- **Consistent interaction**: real-time Chinese keyword search, lightbox preview and download of high-res originals, and one-click "Add to recipe".

### 2. AI character studio (`/studio`)
- **3+N reference image combinations**: 3 core slots (portrait / costume / pose, with a built-in `[ Mannequin | Depth ]` live toggle in the pose slot) plus any number of custom extra reference images (click to upload, drag files, paste from clipboard, or enter an image URL).
- **Reference composite preview and export**: view the high-res 3-in-1 reference composite in a dialog (`1800×1200`, composited live on Canvas) and download the composite PNG in one click.
- **12 style presets & fully Chinese structured prompts**: 12 built-in styles: No preset (follow reference images), realistic portrait photo shoot, Japanese/Korean magazine editorial, vintage film photo, 2.5D game concept art, Japanese anime illustration, Makoto Shinkai-style animated film, Japanese black-and-white manga screentone, 3D next-gen character render, 3D designer toy figure, cyberpunk neon, and character sheet (plain white background). Prompts are assembled automatically from the selected materials.
- **5 AI image APIs with advanced parameters**:
  - **Google Gemini**: `gemini-3.1-flash-image-preview`, `gemini-3-pro-image-preview`, `gemini-2.5-flash-image` (supports aspect ratio `aspectRatio` and resolution `1K/2K/4K`)
  - **OpenAI GPT Image**: `gpt-image-2.5`, `gpt-image-2`, `gpt-image-1.5`, `gpt-image-1` (supports `/v1/images/edits` with JSON URL passthrough / multipart upload, size, quality, and background transparency)
  - **Alibaba Cloud Bailian Qwen**: `qwen-image-3.0-pro`, `qwen-image-2.1-pro`, `qwen-image-2.0-pro`, `qwen-image-edit-plus` (supports `multimodal-generation` multi-image reference input, smart rewrite `prompt_extend`, and a watermark toggle)
  - **ByteDance Volcano Ark Doubao**: `doubao-seedream-5-0`, `doubao-seedream-4-5-251128`, `doubao-seedream-4-0-250828`, `doubao-seededit-3-0-i2i-250628` (supports multi-image fusion `image: [...]` and 2K/4K resolution)
  - **Local ComfyUI workflow engine**: automatically uploads the 3-in-1 composite and the individual portrait/costume/pose images to local ComfyUI (`/upload/image`), fills placeholders in a custom API workflow or auto-detects nodes, submits to the `/prompt` queue, and polls to retrieve the finished image. Supports importing/exporting generic `.api.json` workflow templates.
- **Cross-page background generation & IndexedDB history**: switching pages does not interrupt an in-progress generation request. Results are saved automatically to browser IndexedDB (avoiding `localStorage` size limits), with prompt reuse and original-image download.

> For the model list, workflow notes, and local setup for local ComfyUI three-image compositing (Qwen Image Edit 2509), see [docs/comfyui-local.md](docs/comfyui-local.md).

> For dynamic advanced parameters after importing an API workflow, character sheet reference uploads, and optional display declarations, see [ComfyUI workflow advanced parameters](docs/comfyui-workflow-parameters.md).

> For WebSocket live progress, HTTP fallback, and recovery after refresh, see [ComfyUI task connection and recovery](docs/comfyui-task-tracking.md).

### 3. Native ComfyUI custom node plugin (`comfyui_plugin/`)
After cloning this repository into `ComfyUI/custom_nodes/ai-pose-gallery-zh`, 4 nodes appear under **AI Character 3-in-1 Reference Gallery** in the ComfyUI canvas right-click menu:
- **AI Pose Reference (`PoseGalleryNode`)**: outputs `Pose image (IMAGE)`, `Image ID`, and `Pose prompt` (the `use_depth` toggle switches the output between blank mannequin and depth map)
- **AI Costume Reference (`CostumeGalleryNode`)**: outputs `Costume image (IMAGE)`, `Image ID`, `Costume description` (Chinese), and `Costume prompt (tags)` (English)
- **AI Portrait Reference (`PortraitGalleryNode`)**: outputs `Portrait image (IMAGE)`, `Image ID`, and `Portrait hairstyle description`
- **AI Character 3-in-1 Recipe (`CharacterRecipeNode`)**: a single node that outputs `Portrait image`, `Costume image`, `Pose image` (supports use_depth depth map switching), and `3-in-1 collage`, plus the auto-assembled `Recipe prompt` (Chinese) and `Recipe prompt (tags)` (English). It includes a built-in **visual pop-up image picker for all 6,162 Chinese records (with a 🌗 depth map preview toggle)** and live thumbnail previews inside the node.

---

## Dataset size

| Library | Categories / systems | Records | Local image files |
| --- | --- | ---: | ---: |
| **Pose library (Pose, blank mannequin)** | Full-body standard (365) · Full-body sexy (399) · Upper body (400) · Intimate couple (275) | 1,439 | 2,878 (thumbnails `.jpg` + originals `.png`) |
| **Pose depth maps (Pose Depth)** | One-to-one with the 1,439 pose IDs (`POSE-DB-02`) | 1,439 (shared index) | 2,878 (thumbnails `.webp` + originals `.webp`) |
| **Costume library (ギア realistic)** | Spring (215) · Summer (254) · Autumn (244) · Winter (253) · Lingerie & sleepwear (199) · Sexy (140) · Swimwear (54) · Formal wear (48) | 1,407 | 2,814 (thumbnails `.webp` + originals `.webp`) |
| **Chinese historical costumes (Shisei)** | Costumes from the Shang through Qing dynasties (front / three-quarter / side / back views) | 57 (227 views) | 454 (thumbnails `.webp` + originals `.png`) |
| **Anime costumes (ギア anime)** | Spring · Summer · Autumn · Winter · Lingerie & sleepwear · Sexy · Swimwear · Formal wear | 1,320 | Hotlinked from the original site; no images stored in the repo or release package |
| **Anime costumes (CharaDB)** | 15 categories, with Chinese names and original Danbooru tags | 440 | Hotlinked from the original site; no images stored in the repo or release package |
| **Portrait library (Portrait)** | Front-face reference (893) · Styling & mood (606) / Short hair (727) · Medium hair (376) · Medium-long hair (260) · Long hair (136) | 1,499 | 2,998 (thumbnails `.webp` + `1600×2000` originals `.webp`) |
| **Total** | **Fully Chinese index of 3 libraries (including mannequin + depth dual views)** | **6,162** | **12,022** |

---

## Using it in ComfyUI (two modes)

### Mode A: Install as a native ComfyUI plugin (pick images inside the ComfyUI canvas)

No extra Python dependencies needed (it reuses ComfyUI's bundled `torch`, `numpy`, `Pillow`, and `aiohttp`):

```bash
cd /path/to/ComfyUI/custom_nodes
git clone --depth 1 https://github.com/thammarongg/ai-pose-gallery-zh.git
```

After restarting ComfyUI:
1. Right-click an empty area of the canvas → **Add Node** → **AI Character 3-in-1 Reference Gallery**;
2. Choose **AI Character 3-in-1 Recipe (3-in-1 Recipe)** or one of the individual pose / costume / portrait nodes;
3. Click the **🎨 Open 3-in-1 picker** button on the node (or click the node's thumbnail directly). In the dialog, filter by category, view, or hair length, or search in Chinese, then fill the node in one click; it outputs an `IMAGE` tensor and Chinese/English prompts.

### Mode B: Connect the Web studio directly to the local ComfyUI API

If you pick images in the web app (online or via local `pnpm dev`) and want to generate directly with ComfyUI on your machine:
1. Start local ComfyUI with the CORS flag enabled:
   ```bash
   python main.py --enable-cors-header "*"
   ```
2. Open the workbench's **API Settings** page → switch to **Local ComfyUI** → click **Test connection** (default `http://127.0.0.1:8188`);
3. Import a `.json` file you saved from ComfyUI via `Workflow -> Export (API)` (supports the `{{prompt}}`, `{{seed}}`, `{{width}}`, `{{height}}`, `{{composite_image}}`, `{{portrait_image}}`, `{{costume_image}}`, and `{{pose_image}}` placeholders, or lets the system auto-match `CLIPTextEncode` / `KSampler` / `LoadImage` nodes). You can also export the built-in generic workflow template from the **Studio** in one click.

---

## Tech stack and directory structure

- **Frontend framework**: React 19.3 + TypeScript 7.0 + Vite 8 (Rolldown)
- **Routing and state**: TanStack Router + TanStack Query + IndexedDB local storage
- **Styling and components**: Tailwind CSS 4.3 + shadcn/ui (Radix UI) + Lucide Icons
- **ComfyUI plugin**: Python (`aiohttp` + `Pillow` + `torch`) + LiteGraph Frontend Extension
- **Code quality**: Oxlint + Oxfmt

```text
.
├── __init__.py             # ComfyUI custom node plugin root entry (NODE_CLASS_MAPPINGS / WEB_DIRECTORY)
├── comfyui_plugin/         # Native ComfyUI plugin module
│   ├── nodes.py            # The 4 ComfyUI nodes: pose / costume / portrait / 3-in-1 character recipe
│   ├── routes.py           # ComfyUI PromptServer routes for the local catalog and static image serving
│   └── web/                # ComfyUI canvas node thumbnail preview and visual pop-up picker for 4,785 images (extension.js / style.css)
├── src/
│   ├── components/         # Shared components, AppLayout responsive navigation, GalleryLightbox, RecipeDock
│   ├── routes/             # Page routes: overview (index), poses, costumes, portraits, studio, settings, guide
│   ├── services/           # Clients for the 5 AI image APIs (aiGenerator.ts) and Canvas compositing (canvasComposer.ts)
│   ├── store/              # Global recipe, generation state, and IndexedDB history management (studioStore.tsx)
│   ├── lib/                # Data loader (dataLoader.ts) and IndexedDB utilities (idbStorage.ts)
│   └── types/              # Data structures for the three libraries and type definitions for the 5 AI APIs (gallery.ts)
├── functions/api/proxy.ts  # Cloudflare Pages Functions / Workers same-origin CORS proxy (/api/proxy)
├── worker.ts               # Cloudflare Workers entry (static ASSETS + /api/proxy route)
├── wrangler.jsonc          # Cloudflare Workers configuration
├── data/
│   ├── pose.json / pose-zh.json                 # Pose library original data & Chinese data (1,439 records)
│   ├── costume.json / costume-zh.json           # Costume library original data & Chinese data (1,407 records)
│   ├── portrait.json / portrait-zh.json         # Portrait library original data & Chinese data (1,499 records)
│   ├── meta-zh.json / *-meta-zh.json            # Chinese category metadata and popularity rankings for the three libraries
│   └── translations.csv                         # Japanese ⇄ Chinese translation table
├── thumbs/                 # Thumbnails (poses at the root + depth/ + costume/ + portrait/)
├── img/                    # High-res originals (poses at the root + depth/ + costume/ + portrait/)
├── scripts/
│   ├── download.py         # Concurrent downloader for the four sites (supports DATASET=all|pose|depth|costume|portrait)
│   ├── i18n.py             # Japanese-to-Chinese dictionary and portrait hairstyle / costume tag mappings
│   ├── apply_translation.py# Generates the fully Chinese *-zh.json data and search index for the three libraries
│   ├── verify.py           # Checks local image integrity (existence / size / file header)
│   └── build.sh            # Builds the Cloudflare release directory dist/
├── skills/                 # Claude Code / Agent skill packs for pose, costume, and portrait lookup
└── README.md
```

---

## Local development and build

Requires **Node.js 20+** and **pnpm**:

```bash
# 1. Install dependencies
pnpm install

# 2. Start the local dev server (default http://localhost:5173)
pnpm dev

# 3. Type check + production build + lint
pnpm build && pnpm lint
```

### Data and image maintenance scripts (Python 3)

```bash
# Fetch/fill in images from the three sites (existing files are skipped; supports resuming)
python3 scripts/download.py
WORKERS=64 python3 scripts/download.py   # Adjust the number of concurrent threads

# After editing the scripts/i18n.py dictionary, regenerate the Chinese JSON for the three libraries
python3 scripts/apply_translation.py

# Check that all image files are complete
python3 scripts/verify.py
```

---

## Deploying to Cloudflare (Workers / Pages)

This project ships with [wrangler.jsonc](wrangler.jsonc) and [worker.ts](worker.ts) and supports both **Cloudflare Workers (with static Assets + the `/api/proxy` same-origin proxy)** and **Cloudflare Pages** deployment. The repository is about `1.1 GB` in total with about `11,600` files, every file `< 2 MB`, well within Cloudflare's free-tier limits (≤ 25 MiB per file, ≤ 20,000 files).

> 💡 **Custom proxy domain allowlist (optional)**: by default `/api/proxy` allows the five official AI API domains and is enabled automatically when you switch to Alibaba Cloud Bailian (Qwen) or Volcano Ark (Doubao). To forward to a custom relay through the server-side proxy, set a comma-separated origin allowlist in a Cloudflare environment variable or in `vars.PROXY_ALLOWED_ORIGINS` in `wrangler.jsonc` (supports exact domains and wildcard subdomains, e.g. `https://api.example.com,https://*.openai.com`).

### Option 1: Cloudflare Workers automatic/CLI deployment (recommended; the built-in `/api/proxy` solves CORS for Qwen/Doubao)

```bash
# 1. Build the frontend and the static asset directory dist/
bash scripts/build.sh

# 2. Verify locally or in a preview environment
npx wrangler versions upload

# 3. Deploy to Cloudflare Workers for production
npx wrangler deploy
```

If you connect GitHub in the Cloudflare Dashboard to build Workers automatically:
- **Build command**: `bash scripts/build.sh`
- **Deploy command**: `npx wrangler deploy`
- **Environment variable (optional)**: `SITE_URL=https://your-domain.example` adds the canonical / `og:url` / absolute `og:image` tags and generates `sitemap.xml`. Without it, those tags and the sitemap are omitted; `robots.txt` is always generated.

### Option 2: Cloudflare Pages deployment

1. Log in to the Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Select this repository → production branch `main`
3. Build settings:

   | Field | Value |
   | --- | --- |
   | Framework preset | `None` (or `Vite`) |
   | Build command | `bash scripts/build.sh` |
   | Build output directory | `dist` |
   | Environment variable (optional) | `SITE_URL` = your site URL, e.g. `https://your-domain.example` |

---

## Agent skills (Skills)

`skills/` provides 9 Agent skills in `SKILL.md` format that let AI agents look up pose, costume, and portrait references. The original skills' `references/catalog.csv` files point to this repository's `img/` with **relative paths** (`../../img/…`); the anime skill uses original-site URLs and does not duplicate the images:

| Skill | Images | Scope |
| --- | ---: | --- |
| `pose-reference-standard` | 365 | Full-body single · standard (`全身单人・标准系`) |
| `pose-reference-upper` | 400 | Upper-body single (`上半身单人`) |
| `pose-reference-sexy` | 399 | Full-body single · sexy (`全身单人・性感系`) (18+) |
| `pose-reference-couple` | 275 | Intimate couple (`双人缠绵`) (18+) |
| `pose-reference-all` | 1,439 | All poses |
| `costume-reference` | 1,068 | Costumes: spring/summer/autumn/winter · party & formal wear · swimwear & resort (search by item / color / English keyword) |
| `costume-reference-anime` | 440 | CharaDB anime costumes, online reference images, separate source restrictions |
| `costume-reference-sexy` | 339 | Costumes: lingerie & sleepwear · sexy outfits (18+) |
| `portrait-reference` | 1,499 | Portraits: front-face reference · styling & mood, searchable by hair length / 51 hairstyles |

```bash
git clone --depth 1 https://github.com/thammarongg/ai-pose-gallery-zh.git ~/ai-pose-gallery-zh
mkdir -p ~/.claude/skills
for d in ~/ai-pose-gallery-zh/skills/*-reference*; do ln -s "$d" ~/.claude/skills/; done
```

The original skills read `img/` through relative paths, so **symlink** them instead of copying, and keep the whole repository. `costume-reference-anime` uses original-site URLs, stores no images, and is subject to separate source restrictions. When combining references, you must comply with each source's terms separately.

---

## Anime costumes (CharaDB)

Adds **440** anime costumes from the public version of **たき AI ([@taki_auto](https://x.com/taki_auto))**'s [CharaDB](https://charadb-2fi.pages.dev/). Both the costume page and the ComfyUI image picker support filtering by the **`[ All | Real-world | Anime ]`** top-level category, 15 second-level categories, and item color tags, and support search by Chinese name, English Danbooru tag, and ID.

- **Images loaded online**: per the [original author's LICENSE](https://github.com/taki-ttt/charadb/blob/main/LICENSE) (tags are CC0; images are for reference only, redistribution is prohibited, and use involving real people or minors is prohibited), this repository includes only the Chinese translations and tag metadata (`data/costume-anime-zh.json`). Images are loaded directly from the original site and are not packaged or distributed with this repository.
- **Data update script**:
  ```bash
  python3 scripts/import_charadb.py
  ```

## Disclaimer and copyright notice (Disclaimer)

1. **Lawful use and learning purposes only (illegal use strictly prohibited)**
   - This project (including the frontend workbench, ComfyUI plugin, workflow templates, and Agent skills) is **for personal learning, human anatomy study, drawing pose reference, and technical exchange only**.
   - **Using this project for any illegal purpose is strictly prohibited**, including but not limited to producing or distributing obscene or pornographic material, violent or terrorist content, or false or illegal information, or using photos of real people without their explicit authorization for face-swapping/deepfake synthesis or any other act that infringes on others' portrait, privacy, or reputation rights.
   - This workbench is a purely frontend/local tool. All AI image generation requests are executed by cloud APIs that users configure themselves or by the user's own local ComfyUI environment; the platform does not collect or store any images users upload or any generated results. **Users bear full legal responsibility for the materials they upload and the content they generate; the authors and contributors of this repository are not responsible for any improper or illegal conduct by users.**
2. **NSFW (18+) content notice**
   - The galleries include some adult-oriented 3D mannequin poses (full-body single · sexy, intimate couple) and sexy/lingerie outfit references, intended to help illustrators and creators practice figure motion and lighting.
   - The site and plugin enable **Safe Mode (SFW)** by default to hide these categories; **minors under 18 are strictly prohibited from turning off Safe Mode or accessing this content**.
3. **Data sources and copyright ownership**
   - Copyright in the original pose (`ai-pose-gallery.pages.dev`), costume (`ai-costume-gallery.pages.dev`), and portrait (`ai-portrait-gallery.pages.dev`, CC0 1.0 license) images and original data in this repository belongs to the original author **ギア (@giaaibusi)**.
   - This repository is only a Chinese localization and frontend engineering practice archive and claims no rights to the original images. **Extracting images from this repository for commercial resale or paid distribution is strictly prohibited.** If the original author has any objection to the mirrored archive, please contact the maintainer and it will be handled immediately.
4. **Open-source license**
   - The frontend application code (`src/`), the ComfyUI plugin (`comfyui_plugin/`), and the data processing scripts (`scripts/`) are open-sourced under the [MIT License](LICENSE); this license **does not cover** the images and original data in `img/`, `thumbs/`, and `data/`.
