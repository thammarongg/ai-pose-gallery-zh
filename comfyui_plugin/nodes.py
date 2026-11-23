# -*- coding: utf-8 -*-
"""ComfyUI custom nodes: AI character 3-in-1 reference gallery (pose + costume + portrait + 3-in-1 recipe)."""

from __future__ import annotations

from typing import TYPE_CHECKING

from .routes import find_item, open_reference_image, select_costume_view

if TYPE_CHECKING:
    from PIL import Image

RESIZE_MODES = [
    "Original size",
    "Custom size (center crop)",
    "Custom size (pad)",
]

STYLE_PRESETS = {
    "HD Japanese anime": (
        "Japanese anime illustration style with refined facial features, a blend of cel shading and painterly rendering, clear luminous lighting, high-quality masterpiece",
        "anime illustration, cel shading and soft lighting, clean lineart, masterpiece, best quality",
    ),
    "Photorealistic portrait": (
        "Cinematic photorealistic portrait photography, 85mm prime lens, realistic skin texture, natural depth of field and soft lighting, 8K ultra-detailed",
        "photorealistic portrait photography, 85mm lens, realistic skin texture, cinematic lighting, 8k",
    ),
    "Korean semi-painterly illustration": (
        "Elegant Korean-style semi-painterly character art, smooth delicate highlights, soft sense of volume, refined color palette",
        "semi-realistic anime character art, smooth rendering, luminous highlights, refined color palette",
    ),
    "Clean character sheet": (
        "Game character design sheet, clean light gray or pure white background, crisp silhouette, rich detail in fabric materials and folds",
        "character design reference sheet, clean light background, crisp silhouette, detailed fabric folds",
    ),
}


def _pil_to_comfy_tensor(img: Image.Image):
    import numpy as np
    import torch

    rgb = img.convert("RGB")
    arr = np.asarray(rgb, dtype=np.float32) / 255.0
    return torch.from_numpy(arr).unsqueeze(0)


def _load_pil_image(
    rel_path: str,
    resize_mode: str = "Original size",
    width: int = 1024,
    height: int = 1280,
    flip_horizontal: bool = False,
) -> Image.Image:
    from PIL import Image, ImageOps

    img = open_reference_image(rel_path)
    img = ImageOps.exif_transpose(img).convert("RGB")

    if flip_horizontal:
        img = ImageOps.mirror(img)

    target_w = max(64, int(width))
    target_h = max(64, int(height))

    if resize_mode == "Custom size (center crop)":
        img = ImageOps.fit(img, (target_w, target_h), method=Image.Resampling.LANCZOS)
    elif resize_mode == "Custom size (pad)":
        img = ImageOps.pad(
            img,
            (target_w, target_h),
            method=Image.Resampling.LANCZOS,
            color=(245, 245, 247),
        )

    return img


def _en(item: dict, field: str, default=""):
    """English value from the record's `en` block, falling back to the Chinese field."""
    value = (item.get("en") or {}).get(field)
    if value:
        return value
    return item.get(field, default)


def _build_pose_prompts(item: dict) -> tuple[str, str]:
    title = _en(item, "姿势名称") or _en(item, "标题") or "standard pose"
    system = _en(item, "体系")
    cat = _en(item, "分类")
    angle = _en(item, "角度") or "正面"
    zh = f"{angle} view, pose: {title} ({system} · {cat})"
    en = f"{angle} view, pose: {title} ({cat})"
    return zh, en


def _build_costume_prompts(item: dict) -> tuple[str, str]:
    title = _en(item, "服装名称") or _en(item, "标题")
    cat = _en(item, "分类")
    tags = ", ".join((_en(item, "标签", None) or [])[:8])
    desc_en = item.get("关键词", "") or title
    zh = f"wearing {cat}: {title}" + (f" (details: {tags})" if tags else "")
    return zh, desc_en


def _build_portrait_prompts(item: dict) -> tuple[str, str]:
    title = _en(item, "标题")
    section = _en(item, "分区")
    hair_len = _en(item, "发长")
    hair_style = _en(item, "发型名称") or _en(item, "发型")
    zh = f"face and hairstyle: {hair_len}, {hair_style} ({section}, {title})"
    en = f"character hairstyle and face reference: {hair_len}, {hair_style}"
    return zh, en


def _pose_image_rel_path(item: dict, use_depth: bool = False) -> str:
    raw = str(item.get("原图", "")).lstrip("/")
    if use_depth and raw.startswith("img/") and not raw.startswith("img/depth/"):
        stem = raw[len("img/") :].rsplit(".", 1)[0]
        return f"img/depth/{stem}.webp"
    return raw


class PoseGalleryNode:
    """Pick a pose reference from the 1,439-image 3D mannequin pose library and output an IMAGE plus a prompt."""

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "image_id": (
                    "STRING",
                    {"default": "full_single_P001_front", "multiline": False},
                ),
                "resize_mode": (RESIZE_MODES, {"default": "Original size"}),
                "width": ("INT", {"default": 1024, "min": 64, "max": 4096, "step": 8}),
                "height": ("INT", {"default": 1280, "min": 64, "max": 4096, "step": 8}),
                "flip_horizontal": ("BOOLEAN", {"default": False}),
            },
            "optional": {
                "use_depth": ("BOOLEAN", {"default": False}),
            },
        }

    RETURN_TYPES = ("IMAGE", "STRING", "STRING")
    RETURN_NAMES = ("Pose image", "Image ID", "Pose prompt")
    FUNCTION = "load_pose"
    CATEGORY = "AI Character 3-in-1 Reference Gallery"

    def load_pose(
        self,
        image_id: str = "full_single_P001_front",
        resize_mode: str = "Original size",
        width: int = 1024,
        height: int = 1280,
        flip_horizontal: bool = False,
        use_depth: bool = False,
    ):
        item = find_item("pose", image_id)
        pil_img = _load_pil_image(
            _pose_image_rel_path(item, use_depth=use_depth),
            resize_mode=resize_mode,
            width=width,
            height=height,
            flip_horizontal=flip_horizontal,
        )
        zh_prompt, _ = _build_pose_prompts(item)
        return (_pil_to_comfy_tensor(pil_img), item["id"], zh_prompt)


class CostumeGalleryNode:
    """Pick a costume and an available view from the outfit library and output an IMAGE plus a descriptive costume prompt and a tag-style costume prompt."""

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "image_id": ("STRING", {"default": "SPR-0001", "multiline": False}),
                "resize_mode": (RESIZE_MODES, {"default": "Original size"}),
                "width": ("INT", {"default": 1024, "min": 64, "max": 4096, "step": 8}),
                "height": ("INT", {"default": 1280, "min": 64, "max": 4096, "step": 8}),
                "flip_horizontal": ("BOOLEAN", {"default": False}),
            },
            "optional": {"costume_view": (["front", "diag", "side", "back"], {"default": "front"})},
        }

    RETURN_TYPES = ("IMAGE", "STRING", "STRING", "STRING")
    RETURN_NAMES = ("Costume image", "Image ID", "Costume description", "Costume prompt (tags)")
    FUNCTION = "load_costume"
    CATEGORY = "AI Character 3-in-1 Reference Gallery"

    def load_costume(
        self,
        image_id: str = "SPR-0001",
        resize_mode: str = "Original size",
        width: int = 1024,
        height: int = 1280,
        flip_horizontal: bool = False,
        costume_view: str = "front",
    ):
        item = select_costume_view(find_item("costume", image_id), costume_view)
        pil_img = _load_pil_image(
            item["原图"],
            resize_mode=resize_mode,
            width=width,
            height=height,
            flip_horizontal=flip_horizontal,
        )
        zh_prompt, en_prompt = _build_costume_prompts(item)
        return (_pil_to_comfy_tensor(pil_img), item["id"], zh_prompt, en_prompt)


class PortraitGalleryNode:
    """Pick a portrait reference from the 1,499-image portrait and hairstyle library and output an IMAGE plus a hairstyle description."""

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "image_id": ("STRING", {"default": "f71f980dde3", "multiline": False}),
                "resize_mode": (RESIZE_MODES, {"default": "Original size"}),
                "width": ("INT", {"default": 1024, "min": 64, "max": 4096, "step": 8}),
                "height": ("INT", {"default": 1280, "min": 64, "max": 4096, "step": 8}),
                "flip_horizontal": ("BOOLEAN", {"default": False}),
            }
        }

    RETURN_TYPES = ("IMAGE", "STRING", "STRING")
    RETURN_NAMES = ("Portrait image", "Image ID", "Portrait hairstyle description")
    FUNCTION = "load_portrait"
    CATEGORY = "AI Character 3-in-1 Reference Gallery"

    def load_portrait(
        self,
        image_id: str = "f71f980dde3",
        resize_mode: str = "Original size",
        width: int = 1024,
        height: int = 1280,
        flip_horizontal: bool = False,
    ):
        item = find_item("portrait", image_id)
        pil_img = _load_pil_image(
            item["原图"],
            resize_mode=resize_mode,
            width=width,
            height=height,
            flip_horizontal=flip_horizontal,
        )
        zh_prompt, _ = _build_portrait_prompts(item)
        return (_pil_to_comfy_tensor(pil_img), item["id"], zh_prompt)


class CharacterRecipeNode:
    """3-in-1 character recipe node: outputs the portrait, costume, and pose images, a side-by-side 3-in-1 collage, and auto-assembled sentence-style and tag-style composite prompts."""

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "portrait_id": (
                    "STRING",
                    {"default": "f71f980dde3", "multiline": False},
                ),
                "costume_id": ("STRING", {"default": "SPR-0001", "multiline": False}),
                "pose_id": (
                    "STRING",
                    {"default": "full_single_P001_front", "multiline": False},
                ),
                "style_preset": (
                    list(STYLE_PRESETS.keys()),
                    {"default": "HD Japanese anime"},
                ),
                "extra_prompt": (
                    "STRING",
                    {
                        "default": "",
                        "multiline": True,
                        "placeholder": "Optional extra prompt (e.g. silver eyes, backlit by a classroom window, hair blowing in a light breeze)",
                    },
                ),
                "resize_mode": (RESIZE_MODES, {"default": "Custom size (center crop)"}),
                "width": ("INT", {"default": 1024, "min": 64, "max": 4096, "step": 8}),
                "height": ("INT", {"default": 1280, "min": 64, "max": 4096, "step": 8}),
                "flip_pose_horizontal": ("BOOLEAN", {"default": False}),
            },
            "optional": {
                "use_depth": ("BOOLEAN", {"default": False}),
                "costume_view": (["front", "diag", "side", "back"], {"default": "front"}),
            },
        }

    RETURN_TYPES = ("IMAGE", "IMAGE", "IMAGE", "IMAGE", "STRING", "STRING")
    RETURN_NAMES = (
        "Portrait image",
        "Costume image",
        "Pose image",
        "3-in-1 collage",
        "Recipe prompt",
        "Recipe prompt (tags)",
    )
    FUNCTION = "build_recipe"
    CATEGORY = "AI Character 3-in-1 Reference Gallery"

    def build_recipe(
        self,
        portrait_id: str = "f71f980dde3",
        costume_id: str = "SPR-0001",
        pose_id: str = "full_single_P001_front",
        style_preset: str = "HD Japanese anime",
        extra_prompt: str = "",
        resize_mode: str = "Custom size (center crop)",
        width: int = 1024,
        height: int = 1280,
        flip_pose_horizontal: bool = False,
        use_depth: bool = False,
        costume_view: str = "front",
    ):
        portrait_item = find_item("portrait", portrait_id)
        costume_item = select_costume_view(find_item("costume", costume_id), costume_view)
        pose_item = find_item("pose", pose_id)

        portrait_pil = _load_pil_image(
            portrait_item["原图"], resize_mode=resize_mode, width=width, height=height
        )
        costume_pil = _load_pil_image(
            costume_item["原图"], resize_mode=resize_mode, width=width, height=height
        )
        pose_pil = _load_pil_image(
            _pose_image_rel_path(pose_item, use_depth=use_depth),
            resize_mode=resize_mode,
            width=width,
            height=height,
            flip_horizontal=flip_pose_horizontal,
        )

        # Build the side-by-side 3-in-1 reference collage (portrait | costume | pose)
        from PIL import Image, ImageOps

        panel_h = max(256, int(height))
        panel_w = max(256, int(width))
        p1 = ImageOps.fit(
            portrait_pil, (panel_w, panel_h), method=Image.Resampling.LANCZOS
        )
        p2 = ImageOps.fit(
            costume_pil, (panel_w, panel_h), method=Image.Resampling.LANCZOS
        )
        p3 = ImageOps.fit(pose_pil, (panel_w, panel_h), method=Image.Resampling.LANCZOS)
        gap = 12
        composite = Image.new("RGB", (panel_w * 3 + gap * 2, panel_h), (24, 24, 29))
        composite.paste(p1, (0, 0))
        composite.paste(p2, (panel_w + gap, 0))
        composite.paste(p3, ((panel_w + gap) * 2, 0))

        portrait_zh, portrait_en = _build_portrait_prompts(portrait_item)
        costume_zh, costume_en = _build_costume_prompts(costume_item)
        pose_zh, pose_en = _build_pose_prompts(pose_item)
        style_zh, style_en = STYLE_PRESETS.get(
            style_preset, STYLE_PRESETS["HD Japanese anime"]
        )

        extra_clean = (extra_prompt or "").strip()
        zh_parts = [
            f"Combine the reference images into one complete character illustration: {style_zh}. ",
            f"[Face and hairstyle] {portrait_zh}; ",
            f"[Outfit and accessories] {costume_zh}; ",
            f"[Body pose and composition] {pose_zh}. ",
        ]
        if extra_clean:
            zh_parts.append(f"[Extra details] {extra_clean}. ")
        zh_parts.append(
            "The face should look natural and lively, the outfit should fit the body's movement, limb perspective and hand anatomy should be accurate, and the lighting should be consistent."
        )

        en_parts = [
            style_en,
            portrait_en,
            f"wearing {costume_en}",
            pose_en,
        ]
        if extra_clean:
            en_parts.append(extra_clean)

        return (
            _pil_to_comfy_tensor(portrait_pil),
            _pil_to_comfy_tensor(costume_pil),
            _pil_to_comfy_tensor(pose_pil),
            _pil_to_comfy_tensor(composite),
            "".join(zh_parts),
            ", ".join(en_parts),
        )


NODE_CLASS_MAPPINGS = {
    "PoseGalleryNode": PoseGalleryNode,
    "CostumeGalleryNode": CostumeGalleryNode,
    "PortraitGalleryNode": PortraitGalleryNode,
    "CharacterRecipeNode": CharacterRecipeNode,
}

NODE_DISPLAY_NAME_MAPPINGS = {
    "PoseGalleryNode": "AI Pose Reference (Pose Gallery)",
    "CostumeGalleryNode": "AI Costume Reference (Costume Gallery)",
    "PortraitGalleryNode": "AI Portrait Reference (Portrait Gallery)",
    "CharacterRecipeNode": "AI Character 3-in-1 Recipe",
}
