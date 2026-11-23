# Local ComfyUI three-image compositing (Qwen Image Edit 2509)

Portrait (Image 1: face and identity) + costume (Image 2: style, material, color) + pose (Image 3: action and composition) → one composited character image.

## Required models (official ComfyUI Comfy-Org/Qwen-Image_ComfyUI repository)

| Purpose | File | Directory | Size |
| --- | --- | --- | --- |
| Diffusion model | `qwen_image_edit_2509_fp8_e4m3fn.safetensors` | `models/diffusion_models` or `models/unet` | 20.4 GB |
| Text/vision encoder | `qwen_2.5_vl_7b_fp8_scaled.safetensors` | `models/text_encoders` | 9.4 GB |
| VAE | `qwen_image_vae.safetensors` | `models/vae` | 254 MB |
| 4-step acceleration LoRA (2509-specific) | `Qwen-Image-Edit-2509-Lightning-4steps-V1.0-bf16.safetensors` | `models/loras` | 850 MB |

No custom nodes are needed; the built-in nodes in ComfyUI 0.3.60 or later are enough (tested on 0.43.0).

## Workflow

`src/workflows/qwen_image_edit_2509_3img.api.json` (API format; can be sent directly with `POST /prompt`, or exported from the Studio with "Export .json").

- `UNETLoader → LoraLoaderModelOnly(Lightning) → ModelSamplingAuraFlow(shift=3) → CFGNorm → KSampler(4 steps, cfg=1, euler/simple)`, matching the official template.
- All three images are fed into `TextEncodeQwenImageEditPlus` (vision-language understanding, referred to as "Image 1/Image 2/Image 3").
- **Only the portrait and costume** are passed through `ReferenceLatent` as pixel-level references; the pose image is used only for semantic understanding.
  In testing, when the line-art mannequin pose image was also used as a pixel reference, the output copied the mannequin's joint balls and segmented lines.
- The output size is scaled to about 1 MP using the pose image's aspect ratio (`megapixels` on node 10).
- With cfg=1 the negative prompt has no effect, so requirements like "no text/watermark" go in the positive prompt.

The old Qwen-Image 2.1 preset is still available, but it requires installing the 2.1 models separately; before submitting, the Studio checks for and lists any missing model files.

## Running locally

```bash
corepack pnpm install
corepack pnpm dev
```

Open http://localhost:5173/studio and choose "Local ComfyUI" as the API protocol.
When running locally, set the ComfyUI address to `/comfy` (the default): Vite proxies `/comfy/*` same-origin to `http://127.0.0.1:8000`,
so you don't need to change ComfyUI's `--enable-cors-header`. If ComfyUI runs on a different port:

```bash
COMFYUI_URL=http://127.0.0.1:8188 corepack pnpm dev
```

For a direct connection (no proxy), ComfyUI must be started with `--enable-cors-header "<web page origin>"`; this flag accepts only one origin.

## VRAM and speed (tested on RTX 4070 SUPER 12 GB / 32 GB RAM)

- The first generation takes about 50 seconds (including model loading); each image after that takes about 25–30 seconds.
- The 20 GB fp8 model exceeds 12 GB of VRAM, so ComfyUI automatically offloads part of it to system RAM; no extra setup is needed.
- 8 GB GPUs: set `megapixels` on node 10 to 0.6 and close other programs using the GPU. When VRAM runs out, the Studio shows a notice and calls `/free` to release VRAM.

## Known limitations

- Some random seeds produce meaningless "logo" text in a corner; regenerate with a different seed.
- When the costume name doesn't match the image (e.g., the name says "denim" (`牛仔`) but the image shows pink), the image takes precedence, but this isn't guaranteed to be correct every time.
