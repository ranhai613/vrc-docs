# 高级用法：排除碰撞体 {#advanced-exclusion-colliders}

排除碰撞体会移除指定碰撞体体积内的布料区域。当自动遮罩包含不想要的区域，或需要在复杂形状周围制作干净的自定义裁剪时很有用。编辑时请打开 Scene 视图右上角的 Gizmos，以便查看碰撞体。

![](img/gizmos_on.png)

## 基本流程 {#exclusion-colliders-workflow}

1. 在头像附近创建一个空 GameObject。
2. 在其下方添加空 GameObject，向这些子对象添加碰撞体组件，并放置到想要移除的区域。

![](img/pose_default_sleeveless_collider_objects.png)
![](img/add_colliders.png)
![](img/pose_default_sleeveless_collider_whole.png)

3. 在工具中启用 `排除碰撞体`。
4. 将父对象指定到 `根对象`。

![](img/assigne_root.png)

5. 调整 `加深长度`，控制移除区域周围的深色布料边缘。
6. 生成丝袜并确认结果。

只会使用处于启用状态的 GameObject 上启用的碰撞体。目标碰撞体会从根对象及其子对象中收集。

## 使用第二个根对象 {#second-root}

当一组碰撞体和另一组碰撞体需要不同的深色边界宽度时，请使用 `第二个根对象`。例如：

- 根对象：对较大的排除区域使用普通的 `加深长度`。
- 第二个根对象：对孔洞、破损布料等裁剪区域使用长度为 0 的 `加深长度`。

两个根对象都会从 Alpha 遮罩中移除像素。它们的深色边界宽度会分别应用到生成的主颜色贴图。

## Tips {#tips}

- 尽量使用简单的碰撞体形状。这样更容易调整和预览。
- 对于 mesh collider，启用 `Convex` 可能会简化碰撞体形状，并改变移除区域。
- 增大贴图尺寸可以让排除碰撞体的边缘更准确。
- 如果结果没有变化，请确认碰撞体 GameObject 处于激活状态，并且 Collider 组件已启用。
