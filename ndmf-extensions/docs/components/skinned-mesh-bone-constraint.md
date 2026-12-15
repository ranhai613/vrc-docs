# RNE Skinned Mesh Bone Constraint

![](./img/skinned-mesh-bone-constraint-inspector.png)

複数ボーンで変形したスキンメッシュの位置と向きにオブジェクトを追従させます。[RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) から BlendShape 追従機能を省略した簡易版です。

[Skinned Mesh Constraint Builder](https://booth.pm/ja/items/8628778) と機能は同じですが、NDMF非破壊であるという利点があります。

## いつ使うもの？

アバターの複数ボーンの影響を受ける衣装に装飾を取り付けるときに使います。たとえば関節付近で単一ボーンへの親子付けでは位置が合わない小物に使えます。

## 非推奨の場合

単一ボーンの影響を受ける衣装に装飾を取り付ける場合は、[MA Bone Proxy](https://modular-avatar.nadena.dev/ja/docs/reference/bone-proxy) を使います。

複数ボーンの影響を受け、かつ BlendShape で形が変わる衣装に装飾を取り付ける場合は、[RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) を使います。

## 設定方法

1. オブジェクトを取り付けたい位置に置き、**RNE Skinned Mesh Bone Constraint** を追加します。
2. **追従先メッシュ（Source Mesh）** に同じアバター内の `Skinned Mesh Renderer` を指定します。
3. **バインド方法（Bind Method）** で最も近い面か頂点を選びます。別の位置を基準にしたい場合は **サンプル位置（Sample Target）** を指定します。空欄の場合はこのオブジェクトの位置が基準です。
4. **バインドをベイク（Bake Binding）** を押します。Prefab を配布する場合は、ベイクしてから保存します。

| Inspector | 動作 |
| --- | --- |
| 追従先メッシュ（Source Mesh） | 追従先の `Skinned Mesh Renderer`。 |
| バインド方法（Bind Method） | **最も近い面（Closest Face）** は三角形上の最近点、**最も近い頂点（Closest Vertex）** は最近傍の頂点を基準にします。 |
| サンプル位置（Sample Target） | メッシュ上の取り付け位置を探す起点。空欄の場合はこのオブジェクトの位置を使います。 |
| バインドをベイク（Bake Binding） | 追従先メッシュのボーンの姿勢に応じた取り付け位置と姿勢を保存します。バインドをベイクした後は、追従先メッシュのボーンの姿勢が変化しても、取り付け位置は変化しません。|

## プレビューとビルド

バインドがベイクされていない場合、ビルド時の位置で取り付け位置が決まります。

バインドをベイクすると、NDMFプレビューで追従を確認できます。

バインドと NDMFプレビューは、BlendShape ウェイトがすべて 0 の形状を基準にします。NDMF はビルド時に必要な VRC Constraint を１つ生成します。

## Prefab で配布する
あなたが衣装クリエイターで、RNE Skinned Mesh Bone Constraint を使った衣装を配布する場合は、Prefab にバインドをベイクしておくことをお勧めします。バインドをベイクしておくと、衣装の利用者はアバターの姿勢が変化しても、取り付け位置が変化しません。
