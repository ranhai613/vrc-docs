# RNE Skinned Mesh Constraint

![](./img/skinned-mesh-constraint-inspector.png)

Attach an object to a skinned mesh so it follows the surface as multiple bones and BlendShapes deform it.

The main difference from [Skinned Mesh Constraint Builder](https://booth.pm/ja/items/8628778) is that this component also supports BlendShape deformation.

!!! info "Check Out!"
    [Demo on X showing a Particle System attached at the nipple following the chest bones and chest-size BlendShape](https://x.com/ranhai613_vrc/status/2131412769048244639?a=mQAFYVj0k3AlZG_o7Nk&s=20)

??? tip "Why I made this"
    I wanted to make a breast milk effect that needed a Particle System attached at the nipple. The Particle System had to follow the nipple as the chest-size BlendShape changed. I made this component to attach objects to a skinned mesh surface that deforms with both bones and BlendShapes.

## When to use it

Use it to attach an accessory to clothing influenced by **both** multiple bones and BlendShapes. For example, it can make a Particle System follow the nipple as the chest bones move and the chest BlendShape weights change.

## When to use another component

If the attachment only needs to follow multiple bones or BlendShapes, use one of the simpler components. The table below shows which setup to use.

| What the attachment needs to follow | Component |
| --- | --- |
| **Multiple** bones and BlendShape deformation | [RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) |
| **Multiple** bones only | [RNE Skinned Mesh Bone Constraint](skinned-mesh-bone-constraint.md) |
| A **single** bone and BlendShape deformation | [MA Bone Proxy](https://modular-avatar.nadena.dev/docs/reference/bone-proxy) with [RNE Skinned Mesh Blendshape Constraint](skinned-mesh-blendshape-constraint.md) |
| A **single** bone only | [MA Bone Proxy](https://modular-avatar.nadena.dev/docs/reference/bone-proxy) |

## Setup

1. Position the accessory where it should attach and add **RNE Skinned Mesh Constraint** to it under the same avatar.
2. Assign the **Source Mesh** and choose a **Bind Method** and **Mode**. If the object's origin is away from the attachment point, assign a separate Transform as the **Sample Target**.
3. Select **Bake Binding** to save the attachment point and pose.

| Inspector field | What it controls |
| --- | --- |
| Source Mesh | The `Skinned Mesh Renderer` to follow. |
| Bind Method | **Closest Face** finds the closest point on a triangle. **Closest Vertex** uses the nearest vertex. |
| Mode | **Baked Blend Shape Rotation**, the default, approximates rotation with a single Parent Constraint. **Surface Orientation** calculates and follows the orientation of the deformed triangle in real time. It uses multiple Parent Constraints for greater accuracy. |
| Sample Target | The starting position for finding the attachment point. Leave it empty to use the position of this object. |
| Bake Binding | Saves the attachment point and pose based on the source mesh's current bone pose and BlendShape weights. Later changes to either do not change which point on the mesh the object is attached to. |

## Preview and build

If the binding is unbaked, the attachment point is determined from the object's position at build time.

After baking, use NDMF preview to check how the object follows the surface.

NDMF generates the required VRC Constraints during the build. A binding is skipped if the destination already has a constraint or its dependencies would form a cycle.

## Distributing a prefab

If you distribute an outfit that uses this component, bake the binding into the prefab. This preserves the intended attachment point even if the recipient uses a different pose or different BlendShape weights.
