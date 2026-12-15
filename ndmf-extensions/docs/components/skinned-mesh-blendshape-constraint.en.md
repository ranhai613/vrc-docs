# RNE Skinned Mesh Blendshape Constraint

![](./img/skinned-mesh-blendshape-constraint-inspector.png)

Make an object's local position and rotation follow BlendShape deformation at the attachment surface. This is the BlendShape-only version of [RNE Skinned Mesh Constraint](skinned-mesh-constraint.md).

## When to use it

Use it when a BlendShape that changes the avatar's body shape should also drive an accessory's position and rotation. For example, a chest-size BlendShape can drive the position and rotation of a PhysBone attached at the tip of the chest.

This is especially useful for accessories that already follow a bone through [MA Bone Proxy](https://modular-avatar.nadena.dev/docs/reference/bone-proxy) and also need to follow BlendShape deformation.

## When to use another component

Use [RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) if the attachment surface is influenced by multiple bones and the object needs to follow their deformation as well.

## Setup

1. Place the accessory under the bone it should follow.
2. Add **RNE Skinned Mesh Blendshape Constraint** to the accessory and assign the mesh with the BlendShapes as the **Source Mesh**.
3. Choose the closest face or vertex as the **Bind Method**. Assign a **Sample Target** to search from a separate position. Leave it empty to search from the position of this object.
4. Choose **Bake Binding**. If you are distributing a prefab, bake the binding before saving it.

| Inspector field | What it controls |
| --- | --- |
| Source Mesh | The `Skinned Mesh Renderer` to follow. |
| Bind Method | **Closest Face** finds the closest point on a triangle. **Closest Vertex** uses the nearest vertex. |
| Sample Target | The starting position for finding the attachment point. Leave it empty to use this object's position. |
| Bake Binding | Saves the attachment point and pose based on the source mesh's current BlendShape weights. Later weight changes do not change which point on the mesh the object is attached to. |

## Preview and build

If the binding is unbaked, the attachment point is determined from the object's position at build time.

After baking, use NDMF preview to check the BlendShape corrections.

The build generates local position and rotation animations. This component does not generate a VRC Constraint.

## Distributing a prefab

If you distribute an outfit that uses this component, bake the binding into the prefab. This preserves the intended attachment point even if the recipient uses different BlendShape weights.
