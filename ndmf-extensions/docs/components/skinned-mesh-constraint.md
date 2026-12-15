# RNE Skinned Mesh Constraint

オブジェクトをスキンメッシュの表面に取り付け、複数のボーンと BlendShape による変形に追従させます。たとえば、体型や腕の姿勢で形が変わる衣装に装飾を取り付けるときに使います。

## 設定

1. 同じアバター内で小物を取り付けたい位置に置き、**RNE Skinned Mesh Constraint** を追加します。
2. **追従先メッシュ**を指定し、**バインド方法**と**拘束モード**を選びます。小物の原点と取り付け位置が離れている場合は、**サンプル位置**に別の Transform を指定します。
3. 取り付け位置と姿勢を保存する場合は **バインドをベイク（Bake Binding）** を押します。

| Inspector | 動作 |
| --- | --- |
| 追従先メッシュ（Source Mesh） | 追従先の `Skinned Mesh Renderer`。 |
| バインド方法（Bind Method） | **最も近い面（Closest Face）** は三角形上の最近点、**最も近い頂点（Closest Vertex）** は最近傍の頂点を基準にします。 |
| 拘束モード（Mode） | **ベイク済みブレンドシェイプ回転（Baked Blend Shape Rotation）** は既定値です。１つの Parent Constraint で回転を近似します。**面の向き（Surface Orientation）** は変形した三角形の向きに追従します。 |
| サンプル位置（Sample Target） | メッシュ上の取り付け位置を探す起点。空欄の場合はこのオブジェクトの位置を使います。 |

## プレビューとビルド

バインドをベイクし、NDMF の **RNE Skinned Mesh Constraint** プレビューで確認します。NDMF はビルド時に必要な VRC Constraint を生成します。取り付けるオブジェクトに既存の Constraint がある場合や、追従関係が循環する場合は、ビルドでその取り付けがスキップされます。

## Prefab で配布する

アバター上で取り付けを確認してからバインドをベイクし、Prefab を保存します。受け取り側で保存済みの取り付け面を特定できない場合は、対応するメッシュを指定し直して、**バインドを消去（Clear Binding）** してから再度ベイクします。
