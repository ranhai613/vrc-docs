# RNE Skinned Mesh Blendshape Constraint

![](./img/skinned-mesh-blendshape-constraint-inspector.png)

取り付け面の BlendShape による変形に応じて、オブジェクトのローカル位置と回転を追従させます。[RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) からボーン追従機能を省略した簡易版です。

## いつ使うもの？

アバターの体型を変える BlendShape の値に応じて、アバターの小物の位置や回転を同期させたいときに使います。たとえば、胸の大きさを変える BlendShape の値に応じて、胸の先につけた揺れもの（PhysBone）の位置や回転を同期させることができます。

特に [MA Bone Proxy](https://modular-avatar.nadena.dev/ja/docs/reference/bone-proxy) でボーン追従を設定している小物に、体型などの BlendShape による変形を追加で反映させる用途に向いています。

## 非推奨の場合

取り付け面が複数ボーンの影響を受け、それにも追従させたい場合は、[RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) を使います。

## 設定方法

1. 追従させたいボーンの下に小物を配置します。
2. 小物に **RNE Skinned Mesh Blendshape Constraint** を追加し、**追従先メッシュ（Source Mesh）** に BlendShape を持つメッシュを指定します。
3. **バインド方法（Bind Method）** で最も近い面か頂点を選びます。別の位置を基準にしたい場合は **サンプル位置（Sample Target）** を指定します。空欄の場合はこのオブジェクトの位置が基準です。
4. **バインドをベイク（Bake Binding）** を押します。Prefab を配布する場合は、ベイクしてから保存します。

| Inspector | 動作 |
| --- | --- |
| 追従先メッシュ（Source Mesh） | 追従先の `Skinned Mesh Renderer`。 |
| バインド方法（Bind Method） | **最も近い面（Closest Face）** は三角形上の最近点、**最も近い頂点（Closest Vertex）** は最近傍の頂点を基準にします。 |
| サンプル位置（Sample Target） | メッシュ上の取り付け位置を探す起点。空欄の場合はこのオブジェクトの位置を使います。 |
| バインドをベイク（Bake Binding） | 追従先メッシュの BlendShape の値に応じた取り付け位置と姿勢を保存します。バインドをベイクした後は、追従先メッシュの BlendShape の値が変化しても、取り付け位置は変化しません。 |

## プレビューとビルド

バインドがベイクされていない場合、ビルド時の位置で取り付け位置が決まります。

バインドをベイクすると、NDMFプレビューで BlendShape による補正を確認できます。

ビルド時はローカル位置・回転のアニメーションが生成されます。このコンポーネント自体は VRC Constraint を生成しません。

## Prefab で配布する
あなたが衣装クリエイターで、RNE Skinned Mesh Blendshape Constraint を使った衣装を配布する場合は、Prefab にバインドをベイクしておくことをお勧めします。バインドをベイクしておくと、衣装の利用者はアバターの BlendShape の値が変化しても、取り付け位置が変化しません。
