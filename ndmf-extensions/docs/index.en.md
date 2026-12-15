# Ranhai's NDMF Extensions

Ranhai's NDMF Extensions (RNE) is an NDMF extension for VRChat avatars. It lets you drive an animation from a BlendShape weight or attach an object to a skinned mesh so it follows the surface as it deforms.

## Installation

**Requirements** · Unity 2022.3.22f1, VRChat SDK - Avatars 3.10.7 or newer below 4.0.0, and NDMF 1.15.1 or newer below 2.0.0.

<a class="md-button md-button--primary" href="vcc://vpm/addRepo?url=https%3A%2F%2Franhai613.github.io%2Fndmf-extensions%2Findex.json">Add to Creator Companion</a>

1. Select the button and confirm that you want to add the repository in VRChat Creator Companion (VCC).
2. Open **Manage Project** for your avatar project in VCC and install **Ranhai's NDMF Extensions**.
3. In Unity, select the object you want to configure and choose a component from **Add Component → Ranhai's NDMF Extensions**.

### If VCC does not open

Copy the URL below and add it under **Settings → Packages → Add Repository** in VCC.

```text
https://ranhai613.github.io/ndmf-extensions/index.json
```

## Choose a component

| What you want to do | Component |
| --- | --- |
| Use a BlendShape value to control the position within an animation clip | [RNE Blendshape Animation Sync](components/blendshape-animation-sync.md) |
| Attach an object to a surface deformed by multiple bones and BlendShapes | [RNE Skinned Mesh Constraint](components/skinned-mesh-constraint.md) |
| Add BlendShape motion to an object that already follows a bone | [RNE Skinned Mesh Blendshape Constraint](components/skinned-mesh-blendshape-constraint.md) |
| Attach an object to a surface deformed by multiple bones and ignore BlendShape motion | [RNE Skinned Mesh Bone Constraint](components/skinned-mesh-bone-constraint.md) |

[Release notes](release-notes.md) · [GitHub](https://github.com/ranhai613/ndmf-extensions)
