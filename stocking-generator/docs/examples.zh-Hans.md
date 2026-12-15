# 制作示例 {#examples}

- 过膝袜

??? note "制作方法"

    将 `遮罩模式` 设置为 `过膝袜`，然后根据需要调整 `丝袜高度偏移`。

![](img/pose_default_kneehigh.png)

- 连裤袜

??? note "制作方法"

    将 `遮罩模式` 设置为 `连裤袜`，然后根据需要调整 `丝袜高度偏移`。如果内衣穿进丝袜，请稍微增大 `输出 > 高级设置 > 法线偏移`。

![](img/pose_default_pantyhose.png)

- 手臂丝袜

??? note "制作方法"

    启用 `手臂丝袜`，然后根据需要调整 `手臂长度偏移`。

![](img/pose_default_arm.png)

- 连体裤袜

??? note "制作方法"

    启用 `连体裤袜`。如果想在颈部周围裁剪遮罩，请使用 `颈部遮罩`。启用过膝袜、连裤袜或手臂丝袜边界时，边界区域会被加深。

![](img/pose_default_fullbody.png)

- 左右高度不同，或只生成单侧过膝袜/手臂丝袜

??? note "制作方法"

    启用 `分开左右高度偏移`，然后分别调整左右两侧。如果只想生成单侧，请关闭不需要的一侧，例如 `右侧过膝袜`、`左侧过膝袜`、`右臂丝袜` 或 `左臂丝袜`。

![](img/pose_default_asymmetry.png)

- 渔网袜

??? note "制作方法"

    启用 `渔网图案`，然后根据需要调整 `网格尺寸`、`网线宽度` 和 `圆周方向网格数`。

![](img/pose_default_fishnet.png)

- 无袖连体裤袜

??? note "制作方法"

    使用 [排除碰撞体](advanced-exclusion-colliders.md)。

    启用 `连体裤袜`，然后启用 `颈部遮罩`。在层级中添加一个空 GameObject，并在其下方添加几个空 GameObject。向子对象添加球体、胶囊和盒形碰撞体组件。

    ![](img/pose_default_sleeveless_collider_objects.png)
    ![](img/add_colliders.png)

    用球体碰撞体覆盖手臂，用胶囊碰撞体覆盖侧面，用盒形碰撞体覆盖背部，可以制作干净的无袖形状。调整碰撞体的位置和大小，直到袖口符合想要的形状。

    ![](img/pose_default_sleeveless_collider_whole.png)
    ![](img/pose_default_sleeveless_collider_close.png)

    启用 `排除碰撞体`，将碰撞体的根对象指定到 `根对象`，并调整 `加深长度` 来控制袖口周围的深色边缘。

![](img/pose_default_sleeveless_front.png)
![](img/pose_default_sleeveless_back.png)

- 裁掉脚跟和脚尖

??? note "制作方法"

    使用 [排除碰撞体](advanced-exclusion-colliders.md)。

    在层级中添加一个 GameObject，并在子对象中添加胶囊碰撞体。将胶囊碰撞体横向排列。

    ![](img/pose_default_cut_toe_collider_objects.png)
    ![](img/pose_default_cut_toe_collider_whole.png)

    启用 `排除碰撞体`，将碰撞体的根对象指定到 `根对象`，并调整 `加深长度` 来控制脚跟和脚尖裁剪边缘的深色宽度。

![](img/pose_default_cut_toe.png)

- 破损连裤袜

??? note "制作方法"

    使用 [排除碰撞体](advanced-exclusion-colliders.md)。

    将 `Assets/ranhai613/StockingGenerator/Colliders/ripping_mold.prefab` 添加到层级中。它的子对象中包含多个 mesh collider。移动并缩放它们来制作破损形状。mesh collider 彼此太近时，移除区域可能会连接在一起，请注意。

    ![](img/torn_collider.png)

    启用 `排除碰撞体`，将碰撞体的根对象指定到 `根对象`，并将 `加深长度` 设为 0。如果其他裁剪区域也需要深色边缘，请启用 `第二个根对象`，指定破损连裤袜用的根对象，并将 `第二个加深长度` 设为 0。

![](img/torn.png)
