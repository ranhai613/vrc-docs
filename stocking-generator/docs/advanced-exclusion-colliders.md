# Advanced Usage: Exclusion Colliders {#advanced-exclusion-colliders}

Exclusion Colliders remove fabric inside the specified collider volumes. They are useful when the automatic mask includes areas you want to remove, or when you need clean custom cuts around complex shapes. Enable Gizmos in the upper-right of the Scene view to see colliders while editing.

![](img/gizmos_on.png)

## Basic Workflow {#exclusion-colliders-workflow}

1. Create an empty GameObject near the avatar.
2. Add empty GameObjects under it, add collider components to those child objects, and place the colliders so they cover the areas to remove.

![](img/pose_default_sleeveless_collider_objects.png)
![](img/add_colliders.png)
![](img/pose_default_sleeveless_collider_whole.png)

3. Enable `Exclusion Colliders` in the tool.
4. Assign the parent object to `Root`.

![](img/assigne_root.png)

5. Adjust `Dark Length` to control the dark fabric edge around the removed area.
6. Generate the stocking and check the result.

Only enabled colliders on active GameObjects are used. Target colliders are collected from the root and its children.

## Using 2nd Root {#second-root}

Use `2nd Root` when one collider group and another collider group need different dark boundary widths. For example:

- Root: use the normal `Dark Length` for large exclusion areas.
- 2nd Root: use a `Dark Length` of 0 for holes, torn fabric, or similar cutout areas.

Both roots remove pixels from the alpha mask. Their dark boundary widths are applied separately to the generated main color texture.

## Tips {#tips}

- Use simple collider shapes where possible. They are easier to adjust and preview.
- For mesh colliders, enabling `Convex` may simplify the collider shape and change the removed area.
- Increasing the texture size makes exclusion collider edges more accurate.
- If nothing changes, confirm the collider GameObject is active and the Collider component is enabled.
