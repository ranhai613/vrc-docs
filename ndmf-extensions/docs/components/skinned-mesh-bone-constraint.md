# RNE Skinned Mesh Bone Constraint

ボーンで変形したスキンメッシュの位置と向きにオブジェクトを追従させます。複数ボーンのウェイトを持つ箇所に対応するため、たとえば関節付近で単一ボーンへの親子付けでは位置が合わない小物に使えます。

## 設定

1. オブジェクトを取り付けたい位置に置き、**RNE Skinned Mesh Bone Constraint** を追加します。
2. **追従先メッシュ（Source Mesh）** に同じアバター内の `Skinned Mesh Renderer` を指定します。
3. **バインド方法（Bind Method）** で最も近い面か頂点を選びます。別の位置を基準にしたい場合は **サンプル位置（Sample Target）** を指定します。空欄の場合はこのオブジェクトの位置が基準です。
4. **バインドをベイク（Bake Binding）** を押します。Prefab を配布する場合は、ベイクしてから保存します。

## プレビューとビルド

バインドと NDMF プレビューは、BlendShape ウェイトがすべて 0 の形状を基準にします。ベイク後に **RNE Skinned Mesh Constraint** プレビューを有効にし、ボーンの姿勢を変えて取り付け位置を確認します。NDMF はビルド時に必要な VRC Constraint を生成します。

BlendShape の変形も反映させたい場合は、[RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) を使います。
