# RNE Blendshape Animation Sync

参照メッシュの BlendShape ウェイトに応じて、アニメーションクリップのどの時点の値を使うかを決めます。ウェイト 0% がクリップの先頭、50% が中間、100% が末尾です。たとえば、体型を変える BlendShape の値に合わせて、小物の位置やスケールを補正できます。

## 設定

1. アバター内のオブジェクトに **RNE Blendshape Animation Sync** を追加します。
2. **バインド設定（Bindings）** に項目を追加し、下表の３項目を指定します。
3. 同期クリップのアニメーション対象は、アバターのルートからの相対パスで設定します。プレビューを有効にし、参照先の BlendShape を動かして確認します。

| Inspector | 指定するもの |
| --- | --- |
| 参照メッシュ（Reference Mesh） | BlendShape を持つアバター内の `Skinned Mesh Renderer`。 |
| ブレンドシェイプ（Blendshape） | 同期の入力となる BlendShape。 |
| 同期クリップ（Sync Clip） | 入力の 0〜100% に対応するアニメーションクリップ。 |

別の BlendShape やアニメーションクリップを追加するには、バインド設定の行を増やします。

## プレビューとビルド

NDMF の **RNE Blendshape Animation Sync** プレビューでは、Transform の位置・回転・スケールを確認できます。その他のアニメーションプロパティは、NDMF が処理したアバターで確認します。ビルドでは、参照 BlendShape を動かす FX アニメーションに同期結果が反映されます。
