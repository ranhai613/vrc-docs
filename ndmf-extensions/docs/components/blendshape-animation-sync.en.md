# RNE Blendshape Animation Sync

![](./img/blendshape-animation-sync-inspector.png)

Synchronize an animation clip with a BlendShape on a reference mesh. A BlendShape weight of 0% maps to the start of the clip, 50% to the midpoint, and 100% to the end.

??? tip "Why I made this"
    I wanted a PhysBone attached at the tip of the chest to move as the avatar's chest-size BlendShape changed. This used to require making an animation by hand. Outfit creators worked around this by distributing separate prefab variants for different BlendShape values. That took more work, and the PhysBone could end up in the wrong place if someone chose a value outside the prefab's intended range. I made this component to synchronize the PhysBone's position with the BlendShape weight.

## When to use it

Use it when a body-shape BlendShape needs to drive the position or scale of an avatar accessory. For example, a chest-size BlendShape can drive the position of a PhysBone attached at the tip of the chest.

## When to use another component

Use [MA Blendshape Sync](https://modular-avatar.nadena.dev/docs/reference/blendshape-sync) when the target is a BlendShape on a skinned mesh. RNE Blendshape Animation Sync is useful for driving the Transform of an object with a PhysBone or Particle System attached.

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

!!! note
    Transform values are **additive**. For example, if you assign sync clips for both `BreastBig` and `BreastBigPlus` and set both BlendShapes to 50%, the component adds the midpoint values from both clips. This lets the PhysBone at the tip of the chest move naturally when several BlendShapes change at once.

    Other properties use standard override layers. If an existing animation or more than one BlendShape drives the same non-Transform property, the component skips that property.

## Preview and build

NDMF preview shows Transform position, rotation, and scale. Other animated properties are unavailable in preview. During the build, the component adds synchronization layers for FX animations that drive the reference BlendShape.
