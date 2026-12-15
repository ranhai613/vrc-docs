# RNE Skinned Mesh Blendshape Constraint

Change an object's local position and rotation as BlendShapes deform the attachment surface. Use it for an accessory that already follows a bone through parenting or MA Bone Proxy and also needs to follow a body-shape BlendShape.

## Setup

1. Place the accessory under the bone it should follow.
2. Add **RNE Skinned Mesh Blendshape Constraint** to the accessory and assign the mesh with the BlendShapes as the **Source Mesh**.
3. Choose the closest face or vertex as the **Bind Method**. Assign a **Sample Target** to search from a separate position. Leave it empty to search from the position of this object.
4. Choose **Bake Binding**. If you are distributing a prefab, bake the binding before saving it.

## Preview and build

After baking, check the BlendShape corrections with the NDMF **RNE Skinned Mesh Constraint** preview. The build generates local position and rotation animation without adding a VRC Constraint for this component.

Use [RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) if the attachment also needs to follow deformation from multiple bones.
