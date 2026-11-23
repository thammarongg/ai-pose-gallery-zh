# PixAI three-image generation

In API Settings, choose PixAI and enter your API key, then return to the Studio, choose Tsubaki.3 or Tsubaki.3 Flash, and prepare one portrait, one costume, and one pose image. By default, the original images are uploaded through this site's `/api/proxy`, and then a single-image generation task is submitted. The key passes through this site's proxy and PixAI, so use a trusted deployment.

- Tsubaki.3: `2024383379556065549`; the model's default tier is pro, with ultra optional (requires account support).
- Tsubaki.3 Flash: `2050048243034896798`; the default tier is flash, and no negative prompt is sent.
- Both models share the three-image order, aspect ratio, resolution, and optional seed; they don't support extra images, composites, arbitrary models, LoRA, or batch output.
- PNG, JPEG, WebP, and GIF are detected from the image bytes, and generic Content-Types are accepted; AVIF is decoded and converted to PNG before upload. Each side of an image must be under 4000 px; oversized images are scaled proportionally to a longest side of 3999 px, and each processed image can be at most 10 MiB. Remote assets must allow cross-origin reads from the browser; if that fails, download the image and upload it to the slot.
- A new task may briefly be unqueryable, so 404s within the first minute after submission are retried with backoff. The normal polling interval is 2 seconds; network errors, 429s, and service errors use backoff.
- Task creation is never retried automatically. If the submission result is unknown, check your PixAI tasks first; once you have the task ID, you can recover by querying only, or discard the local record after confirming.
- Pause only stops local tracking and keeps the record; it does not cancel the server task. The paused state persists across refreshes. After switching providers, tasks still recover through their original provider.
- After a result downloads successfully, it is saved to IndexedDB, deduplicated by provider, official URL, and task ID; download, auth, network, timeout, and persistence errors keep the recovery record. Task and history snapshots don't contain the key.

Development, preview, Pages Function, and Worker share the same proxy validation. By default, only the exact origin `https://api.pixai.art` is added; upstream redirects are not followed. The upload buffer is limited to 10 MiB and sent as a fixed-length byte array, so Workers computes Content-Length automatically. Media URLs are downloaded directly without credentials; no general-purpose media proxy is exposed.

## 2026-11-12 verification

Baseline HEAD: `488939139c69acfe078372b39d4bd0c457dc060e`.

| Environment / model | Result |
| --- | --- |
| Vite browser / Flash | Three-image upload, creation, refresh recovery, download, and local history save passed. Task `2077568313410979079`, actual tier flash, paidQuota 5500. |
| Vite browser / T3 | Same three-image set: generation, refresh recovery, download, and local history save passed. Task `2077568624975913757`, actual tier pro, paidQuota 6700; about 67 seconds from creation to completion. |
| Cloudflare remote preview | A real WebP upload returned 200 and a media ID; querying a completed task returned 200 with a no-store response. PixAI accepted the Workers fixed-length request body; the raw upstream request headers were not captured. |
| Recovery failure drills | The task was kept after a network failure while downloading the result; after pausing, a refresh made no query; after switching to Gemini, recovery still queried PixAI and saved successfully; the two history entries kept two unique IDs. |

Build and lint passed. Automated tests cover legacy configuration, legacy ComfyUI tasks, credential exclusion from snapshots, three-image order, Flash parameters, downscaling, proxy boundaries, legacy-provider POST, no retry on creation, and recovery behavior.

Fixes from real testing: T3 does not accept the standard mode from the documentation example and returns an explicit 422, so mode is not sent by default and the model's default tier is used. Flash differs from T3 in mode and negative prompt support; they are not assumed to be identical.

The sample images are a qualitative check: the main costume items and the seated pose are recognizable, but portrait likeness and style adherence remain subjective, so they don't guarantee results for any three images. Not covered: ultra, all aspect ratios/resolutions, direct CORS, and regression against a real ComfyUI service. The Cloudflare verification covered proxy uploads and task GETs on a temporary remote preview; full frontend generation and saving were done in the Vite browser environment. Nothing was released to production.

References: [Image generation](https://platform.pixai.art/en/docs/api-v2/image/createImage), [Upload](https://platform.pixai.art/en/docs/api/media/uploadMedia), [Model list API](https://api.pixai.art/v2/generation-model/search?usageType=MODEL&keyword=Tsubaki.3), [T3 actual modes](https://api.pixai.art/v2/generation-model/2024383379556065549/inference-profiles), [Flash actual modes](https://api.pixai.art/v2/generation-model/2050048243034896798/inference-profiles).

## Fixes after manual acceptance feedback

Previously, only the three gallery images used in the initial acceptance test had been downloaded locally. Other missing `/img/` images fell back to the Vite SPA's `200 text/html` response, which produced misleading format/CORS errors.

- Missing local assets now return an explicit 404, and the frontend reports missing images, web page responses, invalid images, and remote read failures separately.
- Formats are detected from the actual image bytes, CDNs returning application/octet-stream are accepted, and decodable AVIF is converted to PNG.
- The current development worktree has been filled in with all 12022 in-repo img/thumbs files, and a check found 0 missing. A normal full checkout doesn't need this; a sparse checkout must include data, img, and thumbs.
- Swapped the three reference images for costume `SPR-0002`, portrait `fa66e42698e`, and pose `full_single_P015_front`, none previously downloaded, and generated Flash task `2077587862473000166` with a real key in the same Vite browser. The task completed in about 38 seconds from creation to completion, paidQuota 5500; the result was downloaded as an image data URL and written to IndexedDB, a refresh made no POST, and the new history ID was unique.
- The first test with the new assets hit a single connection error during the first upload only, before the create endpoint was called; after confirming no task had been created, the retry succeeded.
- Added regression tests for image byte detection, HTML/404 errors, and AVIF transcoding; all 15 tests passed, and build and lint passed.
