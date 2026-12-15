# Q&A {#qa}

## Stocking generation takes too long. {#qa-slow-generation}

Possible causes include large texture sizes, high smoothing iteration counts, or enabling `Apply Smooth Iterations to each BlendShape frame (slow)`. Lowering these settings will shorten generation time. When adjusting the result, it is also recommended to reduce texture sizes to something like 1024, then increase them only for the final output.

- Reduce `Material > Advanced Settings > Main Color Texture Size` and `Stocking Alpha Mask > Advanced Settings > Mask Texture Size`.
- Reduce `Output > Advanced Settings > Smooth Iterations`.
- Disable `Output > Advanced Settings > Apply Smooth Iterations to each BlendShape frame (slow)`.

## The Generate Stocking button is disabled. What should I check? {#qa-generate-disabled}

Make sure `Skinned Mesh Renderer` is assigned, the renderer has a mesh, and a valid material is assigned.

## The generated mask is empty or missing. Why? {#qa-empty-mask}

The source mesh may not have UV0, the expected bones may not be found, or the selected `Mask Mode` may not match the avatar rig. Try another `Mask Mode`, confirm the mesh has UVs, and check the Console for `StockingGenerator` warnings.

## Underwear clips through the body. What should I do? {#qa-clipping}

Slightly increase `Normal Offset`.

## Why are BlendShapes not matching perfectly? {#qa-blendshape}

Enable `Apply Smooth Iterations to each BlendShape frame (slow)` when using smoothing. This takes longer but can make blend shape deformation more consistent.

## How do I make only arm stockings? {#qa-arm-only}

Set `Mask Mode` to `Naked`, enable `Arm Stocking`, then enable the left and/or right arm options.

## How do I make pantyhose or full body tights? {#qa-pantyhose-fullbody}

Use `Mask Mode > Pantyhose` for lower body pantyhose. Enable `Full body tights` for a full body style, then optionally enable `Neck Mask` to cut around the neck.

## The foot area should be bare. Which option should I use? {#qa-bare-foot}

Enable `Exclude Foot`, then adjust `Foot Boundary Offset` until the cut is in the desired position.

## Exclusion Colliders do not affect the result. What should I check? {#qa-exclusion-colliders}

Confirm `Exclusion Colliders` is enabled, `Root` is assigned, the collider GameObjects are active, and each Collider component is enabled. Also make sure the colliders actually overlap the body mesh area you want to remove.

## When should I use 2nd Root? {#qa-second-root}

Use it when you need two collider groups with different dark boundary widths. If both groups can share the same dark edge width, one root is enough.

## Where are generated assets saved? {#qa-output-folder}

They are saved in `Output Folder`. By default, this is `Assets/ranhai613/StockingGenerator/Generated`.
