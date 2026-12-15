# RNE Skinned Mesh Constraint

![](./img/skinned-mesh-constraint-inspector.png)

オブジェクトをスキンメッシュの表面に取り付け、複数のボーンと BlendShape による変形に追従させます。

[Skinned Mesh Constraint Builder](https://booth.pm/ja/items/8628778) との最大の違いは、BlendShape の変形に対応していることです！

!!! Info "Check Out!"
    [X：乳首につけたParticle Systemが胸のボーンや胸の大きさのBlendShapeに応じて追従する様子](https://x.com/ranhai613_vrc/status/2131412769048244639?a=mQAFYVj0k3AlZG_o7Nk&s=20)

??? Tip "作った動機"
    母乳ギミックを作ろうと思ったときに、胸の先端（乳首）に Particle System を取り付ける必要がありました。それによって、胸の大きさの BlendShape の値に応じて、胸の先端の位置を同期させる必要がありました。そこで、スキンメッシュの表面にオブジェクトを取り付け、複数のボーンと BlendShape による変形に追従させるコンポーネントを作りました。

## いつ使うもの？

アバターの複数ボーンの影響を受け、**かつ** BlendShape で形が変わる衣装に装飾を取り付けるときに使います。たとえば、胸のボーンと BlendShape の値に応じて、胸の先端（乳首）に Particle System を追従させることができます。

## 非推奨の場合

「複数ボーンの影響を受け、**かつ** BlendShape で形が変わる」という条件に当てはまらない場合です。条件に１つだけ当てはまる場合は、簡易版のコンポーネント（[RNE Skinned Mesh Bone Constraint](skinned-mesh-bone-constraint.md)、[RNE Skinned Mesh BlendShape Constraint](skinned-mesh-blendshape-constraint.md)）を使うことをお勧めします。以下が条件に合わせたコンポーネントです。

| 条件 | コンポーネント |
| --- | --- |
| **複数**ボーンの影響を受け、**かつ** BlendShape の変形への対応が**必要** | [RNE Skinned Mesh Constraint](skinned-mesh-constraint.md) |
| **複数**ボーンの影響を受ける**が** BlendShape の変形への対応は**いらない** | [RNE Skinned Mesh Bone Constraint](skinned-mesh-bone-constraint.md) |
| **単一**ボーンの影響を受け、 BlendShape の変形への対応が**必要** | [MA Bone Proxy](https://modular-avatar.nadena.dev/ja/docs/reference/bone-proxy) と [RNE Skinned Mesh BlendShape Constraint](skinned-mesh-blendshape-constraint.md) の組み合わせ|
| **単一**ボーンの影響を受け、 BlendShape の変形への対応は**いらない** | [MA Bone Proxy](https://modular-avatar.nadena.dev/ja/docs/reference/bone-proxy) |

## 設定方法

1. 同じアバター内で小物を取り付けたい位置に置き、**RNE Skinned Mesh Constraint** を追加します。
2. **追従先メッシュ**を指定し、**バインド方法**と**拘束モード**を選びます。小物の原点と取り付け位置が離れている場合は、**サンプル位置**に別の Transform を指定します。
3. 取り付け位置と姿勢を保存する場合は **バインドをベイク（Bake Binding）** を押します。

| Inspector | 動作 |
| --- | --- |
| 追従先メッシュ（Source Mesh） | 追従先の `Skinned Mesh Renderer`。 |
| バインド方法（Bind Method） | **最も近い面（Closest Face）** は三角形上の最近点、**最も近い頂点（Closest Vertex）** は最近傍の頂点を基準にします。 |
| 拘束モード（Mode） | **ベイク済みブレンドシェイプ回転（Baked Blend Shape Rotation）** は既定値です（Parent Constraint を１つ使用、軽量）。１つの Parent Constraint で回転を近似します。**面の向き（Surface Orientation）** は変形した三角形の向きをリアルタイムで計算、追従します（Parent Constraint を複数使用、正確）。 |
| サンプル位置（Sample Target） | メッシュ上の取り付け位置を探す起点。空欄の場合はこのオブジェクトの位置を使います。 |
| バインドをベイク（Bake Binding） | 追従先メッシュのボーンと BlendShape の値に応じた取り付け位置と姿勢を保存します。バインドをベイクした後は、追従先メッシュのボーンや BlendShape の値が変化しても、取り付け位置は変化しません。 |

## プレビューとビルド

バインドがベイクされていない場合、ビルド時の位置で取り付け位置が決まります。

バインドをベイクすると、NDMFプレビューで追従を確認できます。

NDMF はビルド時に必要な VRC Constraint を生成します。取り付けるオブジェクトに既存の Constraint がある場合や、追従関係が循環する場合は、ビルドでその取り付けがスキップされます。

## Prefab で配布する

あなたが衣装クリエイターで、RNE Skinned Mesh Constraint を使った衣装を配布する場合は、Prefab にバインドをベイクしておくことをお勧めします。バインドをベイクしておくと、衣装の利用者はアバターの姿勢や BlendShape の値が変化しても、取り付け位置が変化しません。
