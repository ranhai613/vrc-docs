# RNE Skinned Mesh Blendshape Constraint

取り付け面の BlendShape に応じて、オブジェクトのローカル位置と回転を変化させます。ボーン追従を親子関係や MA Bone Proxy で設定している小物に、体型などの BlendShape による変形を追加で反映させる用途に向いています。

## 設定

1. 追従させたいボーンの下に小物を配置します。
2. 小物に **RNE Skinned Mesh Blendshape Constraint** を追加し、**追従先メッシュ（Source Mesh）** に BlendShape を持つメッシュを指定します。
3. **バインド方法（Bind Method）** で最も近い面か頂点を選びます。別の位置を基準にしたい場合は **サンプル位置（Sample Target）** を指定します。空欄の場合はこのオブジェクトの位置が基準です。
4. **バインドをベイク（Bake Binding）** を押します。Prefab を配布する場合は、ベイクしてから保存します。

## プレビューとビルド

バインドをベイクすると、NDMF の **RNE Skinned Mesh Constraint** プレビューで BlendShape による補正を確認できます。ビルド時はローカル位置・回転のアニメーションが生成されます。このコンポーネント自体は VRC Constraint を生成しません。

複数ボーンの変形にも追従させたい場合は、[RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) を使います。
