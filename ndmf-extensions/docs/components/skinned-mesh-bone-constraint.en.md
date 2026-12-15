# RNE Skinned Mesh Bone Constraint

![](./img/skinned-mesh-bone-constraint-inspector.png)

Make an object follow the position and orientation of a skinned mesh surface deformed by multiple bones. This is the bone-only version of [RNE Skinned Mesh Constraint](skinned-mesh-constraint.md).

It provides the same functionality as [Skinned Mesh Constraint Builder](https://booth.pm/ja/items/8628778) and works non-destructively through NDMF.

## When to use it

Use it to attach accessories to clothing influenced by multiple avatar bones. For example, it can keep an accessory in place near a joint where parenting it to a single bone would give the wrong position.

## When to use another component

Use [MA Bone Proxy](https://modular-avatar.nadena.dev/docs/reference/bone-proxy) to attach an accessory to clothing influenced by a single bone.

Use [RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) if the clothing is influenced by multiple bones and the attachment also needs to follow BlendShape deformation.

## Setup

1. Place the object where it should attach and add **RNE Skinned Mesh Bone Constraint**.
2. Assign a `Skinned Mesh Renderer` within the same avatar as the **Source Mesh**.
3. Choose the closest face or vertex as the **Bind Method**. Assign a **Sample Target** to search from a separate position. Leave it empty to search from the position of this object.
4. Choose **Bake Binding**. If you are distributing a prefab, bake the binding before saving it.

| Inspector field | What it controls |
| --- | --- |
| Source Mesh | The `Skinned Mesh Renderer` to follow. |
| Bind Method | **Closest Face** finds the closest point on a triangle. **Closest Vertex** uses the nearest vertex. |
| Sample Target | The starting position for finding the attachment point. Leave it empty to use this object's position. |
| Bake Binding | Saves the attachment point and pose based on the source mesh's current bone pose. Later pose changes do not change which point on the mesh the object is attached to. |

## Preview and build

If the binding is unbaked, the attachment point is determined from the object's position at build time.

After baking, use NDMF preview to check how the object follows the surface.

Binding and NDMF preview use the surface with all BlendShape weights set to zero. NDMF generates one VRC Constraint during the build.

## Distributing a prefab

If you distribute an outfit that uses this component, bake the binding into the prefab. This preserves the intended attachment point even if the recipient's avatar is in a different pose.
