# 作成例 {#examples}

- ニーハイ

??? note "作り方"

    `マスクモード` を `ニーハイ` に設定し、必要に応じて `ストッキング高さオフセット`で高さを調整します。

![](img/pose_default_kneehigh.png)

- パンティストッキング

??? note "作り方"

    `マスクモード` を `パンティストッキング` に設定し、必要に応じて `ストッキング高さオフセット`で高さを調整します。下着が貫通するときは `出力 > 詳細設定 > 法線オフセット` を少し上げてください。

![](img/pose_default_pantyhose.png)

- 腕ストッキング

??? note "作り方"

    `腕ストッキング` を有効にして、必要に応じて `腕ストッキング長さオフセット` で長さを調整します。

![](img/pose_default_arm.png)

- 全身タイツ

??? note "作り方"

    `全身タイツ` を有効にして、必要に応じて `首マスク` で首周辺をカットします。ニーハイ・パンティストッキング・腕ストッキングが有効な時は、境界が濃くなります。

![](img/pose_default_fullbody.png)

- 左右で高さの違う/片方だけのニーハイ・腕ストッキング

??? note "作り方"

    `左右の高さオフセットを分ける` を有効にして、左右それぞれのオフセットを調整します。片方だけにする場合は、無効にしたい方のチェック（右ニーハイ・左ニーハイ・右腕ストッキング・左腕ストッキング）を外してください。

![](img/pose_default_asymmetry.png)

- 網タイツ

??? note "作り方"

    `網目パターン` を有効にして、必要に応じて `網目サイズ`、`網目線の太さ`、`円周方向の網目数` を調整します。

![](img/pose_default_fishnet.png)

- ノースリーブ

??? note "作り方"

    [除去コライダー](advanced-exclusion-colliders.md) を使用します。
    
    `全身タイツ` を有効にして、`首マスク` を有効にします。ヒエラルキーに空のGameObjectを追加して、その子に空のGameObjectをいくつか追加します。子オブジェクトに球体、カプセル、ボックスコライダーのコンポーネントを追加します。

    ![](img/pose_default_sleeveless_collider_objects.png)
    ![](img/add_colliders.png)

    球体コライダーで腕を覆い、カプセルコライダーで側面を、ボックスコライダーで背中を覆うと、きれいにノースリーブになります。コライダーの位置やサイズを調整して、好みの袖口の形にしてください。

    ![](img/pose_default_sleeveless_collider_whole.png)
    ![](img/pose_default_sleeveless_collider_close.png)

    `除去コライダー` を有効にして、作成したコライダーオブジェクトのルートオブジェクトを `ルート` に指定します。`濃くする長さ` を調整して、袖口の暗い境界の幅を調整してください。


![](img/pose_default_sleeveless_front.png)
![](img/pose_default_sleeveless_back.png)

- かかと、つま先を切り取る

??? note "作り方"

    [除去コライダー](advanced-exclusion-colliders.md) を使用します。

    ヒエラルキーにGameObjectを追加して、子オブジェクトにカプセルコライダーを追加します。カプセルコライダーを横に並べます。
    
    ![](img/pose_default_cut_toe_collider_objects.png)
    ![](img/pose_default_cut_toe_collider_whole.png)
    
    `除去コライダー` を有効にして、作成したコライダーオブジェクトのルートオブジェクトを `ルート` に指定します。`濃くする長さ` を調整して、かかと・つま先周辺の暗い境界の幅を調整してください。

![](img/pose_default_cut_toe.png)

- 破れタイツ

??? note "作り方"

    [除去コライダー](advanced-exclusion-colliders.md) を使用します。

    ヒエラルキーに `Assets/ranhai613/StockingGenerator/Colliders/ripping_mold.prefab` を追加します。子オブジェクトにメッシュコライダーが複数配置されているので、位置やサイズを調整して、破れタイツの形を作ります。メッシュ同士の位置が近すぎると、除去範囲がつながってしまうので注意してください。
    
    ![](img/torn_collider.png)
    
    `除去コライダー` を有効にして、作成したコライダーオブジェクトのルートオブジェクトを `ルート` に指定します。`濃くする長さ` を0にしてください。もし他の部分の切り抜きで暗い境界を設定しているときは、`2つ目のルート` を有効にして、破れタイツ用のルートを指定し、`2つ目の濃くする長さ` を0にしてください。

![](img/torn.png)
