# Examples {#examples}

- Knee-high stockings

??? note "How to make this"

    Set `Mask Mode` to `KneeHigh`, then adjust `Stocking Height Offset` as needed.

![](img/pose_default_kneehigh.png)

- Pantyhose

??? note "How to make this"

    Set `Mask Mode` to `Pantyhose`, then adjust `Stocking Height Offset` as needed. If underwear clips through the stocking, slightly increase `Output > Advanced Settings > Normal Offset`.

![](img/pose_default_pantyhose.png)

- Arm stockings

??? note "How to make this"

    Enable `Arm Stocking`, then adjust `Arm Length Offset` as needed.

![](img/pose_default_arm.png)

- Full body tights

??? note "How to make this"

    Enable `Full body tights`, then use `Neck Mask` if you want to cut the mask around the neck. When knee-high, pantyhose, or arm stocking boundaries are enabled, the boundary areas are darkened.

![](img/pose_default_fullbody.png)

- Asymmetric or single-side knee-high / arm stockings

??? note "How to make this"

    Enable `Separate left/right height offsets`, then adjust each side. To generate only one side, disable the side you do not want with `Right KneeHigh`, `Left KneeHigh`, `Right Arm Stocking`, or `Left Arm Stocking`.

![](img/pose_default_asymmetry.png)

- Fishnet tights

??? note "How to make this"

    Enable `Fishnet Pattern`, then adjust `Fishnet Cell Size`, `Fishnet Line Width`, and `Fishnet Around Cells` as needed.

![](img/pose_default_fishnet.png)

- Sleeveless tights

??? note "How to make this"

    Use [Exclusion Colliders](advanced-exclusion-colliders.md).

    Enable `Full body tights`, then enable `Neck Mask`. Add an empty GameObject to the hierarchy, then add several empty GameObjects under it. Add sphere, capsule, and box collider components to the child objects.

    ![](img/pose_default_sleeveless_collider_objects.png)
    ![](img/add_colliders.png)

    Cover the arms with sphere colliders, the sides with capsule colliders, and the back with a box collider to create a clean sleeveless shape. Adjust collider position and size until the arm openings match the shape you want.

    ![](img/pose_default_sleeveless_collider_whole.png)
    ![](img/pose_default_sleeveless_collider_close.png)

    Enable `Exclusion Colliders`, assign the root object of the colliders to `Root`, and adjust `Dark Length` to control the dark edge around the arm openings.

![](img/pose_default_sleeveless_front.png)
![](img/pose_default_sleeveless_back.png)

- Cut out the heel and toes

??? note "How to make this"

    Use [Exclusion Colliders](advanced-exclusion-colliders.md).

    Add a GameObject to the hierarchy, then add child objects with capsule colliders. Place the capsule colliders side by side.

    ![](img/pose_default_cut_toe_collider_objects.png)
    ![](img/pose_default_cut_toe_collider_whole.png)

    Enable `Exclusion Colliders`, assign the root object of the colliders to `Root`, and adjust `Dark Length` to control the dark edge around the heel and toe cuts.

![](img/pose_default_cut_toe.png)

- Torn tights

??? note "How to make this"

    Use [Exclusion Colliders](advanced-exclusion-colliders.md).

    Add `Assets/ranhai613/StockingGenerator/Colliders/ripping_mold.prefab` to the hierarchy. It contains multiple mesh colliders as child objects. Move and resize them to create the torn shape. Be careful when mesh colliders are too close to each other, because the removed areas may connect.

    ![](img/torn_collider.png)

    Enable `Exclusion Colliders`, assign the root object of the colliders to `Root`, and set `Dark Length` to 0. If you are also using dark edges for other cutout areas, enable `2nd Root`, assign the root for the torn tights, and set `2nd Dark Length` to 0.

![](img/torn.png)
