# ComfyUI workflow advanced parameters

After you import an API workflow and connect to ComfyUI, the advanced section detects editable booleans, numbers, strings, and enums from the actual node definitions. Linked inputs, hidden inputs, and force-linked inputs don't get edit controls.

Unmodified parameters keep the original workflow's values. Changes apply only to the copy that is submitted and exported, never rewriting the imported original, and can be reset one by one or all at once. Switching workflows won't misapply overrides keyed to old node IDs to the new graph.

## Optional display declarations

The `studio` metadata below is an extension convention of this project, not a ComfyUI standard. A plain API workflow without these declarations still has its editable parameters detected.

```json
{
  "32": {
    "class_type": "PrimitiveInt",
    "inputs": { "value": 0 },
    "_meta": {
      "title": "Output mode",
      "studio": {
        "controls": [{
          "input": "value",
          "label": "Output type",
          "description": "Choose the output form this workflow implements.",
          "group": "Output",
          "options": [
            { "value": 0, "label": "Single character" },
            { "value": 1, "label": "Character sheet" }
          ]
        }]
      }
    }
  }
}
```

`controls` lists real, existing fields as recommended parameters and can provide names, descriptions, groups, and enum labels; it cannot create fields that don't exist, change link types, or bypass the value range defined by the node. Editable fields without a recommendation go into the collapsed "Other parameters" section. `hiddenInputs` can list field names you don't want shown or overridden, such as comparison operators for internal routing, regular expressions, and fixed configuration.

Automatically computed boolean links don't become manual toggles. If a workflow needs "Auto / On / Off", it should provide a real mode constant and implement the matching branches inside the graph.

## Advanced reference images

Image loader nodes that aren't bound to the three main slots or the reference composite mapping can have replacement images uploaded in the advanced section. Ordinary image nodes keep the original workflow's image when nothing is uploaded; character sheet nodes that accept empty values are explicitly cleared when nothing is provided.

After you add `_meta.studio.imageRole: "character_sheet"` to a full character sheet loader node, it appears as a character sheet input and is excluded from automatic mapping to the three main slots. Uploaded images are read with the same longest-side-1024 handling and saved in IndexedDB; the localStorage recipe backup doesn't include these images.

A character sheet as input and a character sheet page as output serve different purposes. The metadata only describes inputs and controls; the actual generation capability must be implemented by the nodes and links in the API workflow.

## Allowed reference combinations

A workflow can declare the allowed sets of input nodes in one node's `_meta.studio.referenceCombinations`, for example:

```json
[["1", "2"], ["1", "3"], ["2", "3"], ["1", "2", "3"], ["31"]]
```

The web page matches sets exactly against the images the user actually provided; images left over in the JSON don't count as user-provided. Older workflows that don't declare this field still follow the original mapping and required-input checks.

"Export current API" includes the selected advanced parameters and the current prompt; image uploads happen at submission time, so exporting doesn't bundle the browser's images into the JSON. You can also export the original API from the JSON editor dialog.

Some ComfyUI canvas-to-API tools keep only node titles and drop custom `studio` metadata. To keep the recommended controls and combination declarations, use an API file that contains those declarations.
