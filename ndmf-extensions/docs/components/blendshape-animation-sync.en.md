# RNE Blendshape Animation Sync

Use a BlendShape weight to control which point of an animation clip to sample. A weight of 0% selects the start, 50% selects the midpoint, and 100% selects the end. For example, a body-shape BlendShape can drive position or scale corrections for an accessory.

## Setup

1. Add **RNE Blendshape Animation Sync** to an object inside the avatar.
2. Add an entry under **Bindings** and fill in the three fields below.
3. Set the animation targets in the clip using paths relative to the avatar root. Enable the preview and change the reference BlendShape weight to check the result.

| Inspector field | What to select |
| --- | --- |
| Reference Mesh | A `Skinned Mesh Renderer` in the avatar that contains the BlendShape. |
| Blendshape | The BlendShape that drives the clip. |
| Sync Clip | The animation clip that maps to the 0–100% weight range. |

Add another binding entry to set up another BlendShape or clip.

## Preview and build

The NDMF **RNE Blendshape Animation Sync** preview shows Transform position, rotation and scale. Check other animated properties on the avatar processed by NDMF. During the build, the sync is applied to FX animations that drive the reference BlendShape.
