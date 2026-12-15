# Ranhai's NDMF Extensions

Ranhai's NDMF Extensions（RNE）は、VRChat アバター向けの NDMF 拡張です。BlendShape のウェイトに応じてアニメーションを動かしたり、形が変わるスキンメッシュの表面に小物を追従させたりできます。

## インストール

**動作要件**　Unity 2022.3.22f1、VRChat SDK - Avatars 3.10.7 以上 4.0.0 未満、NDMF 1.15.1 以上 2.0.0 未満。

<a class="md-button md-button--primary" href="vcc://vpm/addRepo?url=https%3A%2F%2Franhai613.github.io%2Fndmf-extensions%2Findex.json">VCC に追加</a>

1. ボタンを押し、VRChat Creator Companion（VCC）でリポジトリの追加を確認します。
2. VCC でアバタープロジェクトの **Manage Project** を開き、**Ranhai's NDMF Extensions** をインストールします。
3. Unity で設定するオブジェクトを選び、**Add Component → Ranhai's NDMF Extensions** からコンポーネントを追加します。

### VCC が開かない場合

次の URL をコピーし、VCC の **Settings → Packages → Add Repository** に貼り付けて追加します。

```text
https://ranhai613.github.io/ndmf-extensions/index.json
```

## コンポーネントの選び方

| やりたいこと | コンポーネント |
| --- | --- |
| BlendShape の値でアニメーションクリップの再生位置を動かす | [RNE Blendshape Animation Sync](components/blendshape-animation-sync.md) |
| 複数ボーンと BlendShape の両方で変形する面に取り付ける | [RNE Skinned Mesh Constraint](components/skinned-mesh-constraint.md) |
| ボーンには既に追従していて、BlendShape の変形も反映したい | [RNE Skinned Mesh Blendshape Constraint](components/skinned-mesh-blendshape-constraint.md) |
| 複数ボーンで変形する面に取り付け、BlendShape の影響を除く | [RNE Skinned Mesh Bone Constraint](components/skinned-mesh-bone-constraint.md) |

[リリースノート](release-notes.md) · [GitHub](https://github.com/ranhai613/ndmf-extensions)
