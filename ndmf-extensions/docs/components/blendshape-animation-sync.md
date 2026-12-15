# RNE Blendshape Animation Sync

![](./img/blendshape-animation-sync-inspector.png)

参照メッシュの BlendShape とアニメーションクリップを同期します。Blendshape ウェイト 0% がクリップの先頭、50% が中間、100% が末尾に対応します。

??? Tip "作った動機"
    アバターの胸の大きさの BlendShape に応じて、胸の先につけた揺れもの（PhysBone）の位置を同期させたいと思ったのがきっかけです。これまでは、BlendShape の値に応じて PhysBone の位置を同期させるには自分でアニメーションを作る必要がありました。しかしそれは汎用的ではなく、衣装クリエイターの方々は、代替案として胸の大きさの BlendShape の値に応じた差分 Prefab を作って配布していました。しかしその方法では、Prefab が想定する BlendShape の値の範囲外の値を設定した場合、胸の先につけた揺れもの（PhysBone）の位置が不自然になってしまいます。さらに、衣装クリエイターの方々は、胸の大きさの BlendShape の値に応じた差分 Prefab を作る手間が増えてしまいます。そこで、BlendShape の値に応じて PhysBone の位置を同期させるコンポーネントを作りました。

## いつ使うもの？

アバターの体型を変える BlendShape の値に応じて、アバターの小物の位置やスケールを同期させたいときに使います。たとえば、胸の大きさを変える BlendShape の値に応じて、胸の先につけた揺れもの（PhysBone）の位置を同期させることができます。

## 非推奨の場合

同期させたい対象がスキンメッシュの BlendShape なら、 [MA Blendshape Sync](https://modular-avatar.nadena.dev/ja/docs/reference/blendshape-sync) を使うべきです。RNE Blendshape Animation Sync は、PhysBone や Particle System などがアタッチされたオブジェクトの Transform を同期させたい場合に役に立ちます。

## 設定方法

1. アバター内のオブジェクトに **RNE Blendshape Animation Sync** を追加します。
2. **バインド設定（Bindings）** に項目を追加し、下表の３項目を指定します。
3. 同期クリップのアニメーション対象は、アバターのルートからの相対パスで設定します。プレビューを有効にし、参照先の BlendShape を動かして確認します。

| Inspector | 指定するもの |
| --- | --- |
| 参照メッシュ（Reference Mesh） | BlendShape を持つアバター内の `Skinned Mesh Renderer`。 |
| ブレンドシェイプ（Blendshape） | 同期の入力となる BlendShape。 |
| 同期クリップ（Sync Clip） | 入力の 0〜100% に対応するアニメーションクリップ。 |

別の BlendShape やアニメーションクリップを追加するには、バインド設定の行を増やします。

!!! Note
    Transform プロパティの値は**加算**です。例えば、 BreastBig と BreastBigPlus の両方の BlendShape に対する 同期クリップを設定した場合、BreastBig の値が 50%、BreastBigPlus の値が 50% のとき、同期クリップの中間の値がそれぞれ加算されます。これは、胸の先端につけた揺れもの（PhysBone）が、複数の BlendShape の値が同時に変化した場合でも、自然な位置に移動することを意図しています。

    他のプロパティは加算ではなく通常の置き換えレイヤーで管理されます。既存のアニメーションや複数の BlendShape が同じプロパティ（Transform以外）を操作する場合は処理がスキップされます。

## プレビューとビルド

NDMFプレビューでは、Transform の位置・回転・スケールを確認できます。その他のアニメーションプロパティはプレビューに対応していません。ビルドでは、参照 BlendShape を動かす FX アニメーションに同期用のレイヤーが追加されます。
