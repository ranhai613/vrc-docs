# RNE Skinned Mesh Constraint

Attach an object to a skinned mesh so it follows the surface as multiple bones and BlendShapes deform it. For example, use it for an accessory attached to clothing that changes shape with both body proportions and arm poses.

## Setup

1. Position the accessory where it should attach and add **RNE Skinned Mesh Constraint** to it under the same avatar.
2. Assign the **Source Mesh** and choose a **Bind Method** and **Mode**. If the object's origin is away from the attachment point, assign a separate Transform as the **Sample Target**.
3. Select **Bake Binding** to save the attachment point and pose.

| Inspector field | What it controls |
| --- | --- |
| Source Mesh | The `Skinned Mesh Renderer` to follow. |
| Bind Method | **Closest Face** finds the closest point on a triangle. **Closest Vertex** uses the nearest vertex. |
| Mode | **Baked Blend Shape Rotation**, the default, approximates rotation with one Parent Constraint. **Surface Orientation** follows the orientation of the deformed triangle. |
| Sample Target | The starting position for finding the attachment point. Leave it empty to use the position of this object. |

## Preview and build

Bake the binding, then check it with the NDMF **RNE Skinned Mesh Constraint** preview. NDMF generates the required VRC Constraints during the build. A binding is skipped if the destination already has a constraint or its dependencies would form a cycle.

## Distributing a prefab

Check the attachment on the avatar, bake the binding, and save the prefab. If the recipient's avatar cannot resolve the saved surface, assign a compatible mesh, choose **Clear Binding**, and bake again.
