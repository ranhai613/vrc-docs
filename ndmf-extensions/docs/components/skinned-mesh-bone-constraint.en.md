# RNE Skinned Mesh Bone Constraint

Make an object follow the position and orientation of a surface deformed by bones. It supports areas weighted to multiple bones, such as a point near a joint where parenting an accessory to a single bone gives the wrong position.

## Setup

1. Place the object where it should attach and add **RNE Skinned Mesh Bone Constraint**.
2. Assign a `Skinned Mesh Renderer` within the same avatar as the **Source Mesh**.
3. Choose the closest face or vertex as the **Bind Method**. Assign a **Sample Target** to search from a separate position. Leave it empty to search from the position of this object.
4. Choose **Bake Binding**. If you are distributing a prefab, bake the binding before saving it.

## Preview and build

Binding and NDMF preview use the surface with all BlendShape weights set to zero. After baking, enable the **RNE Skinned Mesh Constraint** preview and change the bone pose to check the attachment position. NDMF generates the required VRC Constraints during the build.

Use [RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) if the attachment should also follow BlendShape deformation.
