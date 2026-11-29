# -*- coding: utf-8 -*-
"""
ComfyUI custom node entry point: AI character 3-in-1 reference gallery (Pose + Costume + Portrait).
Clone this repo into ComfyUI/custom_nodes/ai-pose-gallery-zh to use it directly inside ComfyUI.
"""

from .comfyui_plugin import (
    NODE_CLASS_MAPPINGS,
    NODE_DISPLAY_NAME_MAPPINGS,
    register_routes,
)

WEB_DIRECTORY = "./comfyui_plugin/web"

register_routes()

__all__ = ["NODE_CLASS_MAPPINGS", "NODE_DISPLAY_NAME_MAPPINGS", "WEB_DIRECTORY"]
