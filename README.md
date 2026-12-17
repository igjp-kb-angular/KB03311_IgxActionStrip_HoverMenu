# IgxActionStrip を用いて UI 要素にメニューを追加

IgxActionStrip を使って、段落の上にマウスを乗せたときだけ、操作メニューを重ねて表示するサンプルです。
IgxActionStrip は CSS の `position` が `absolute` の状態で生成されるため、親要素に `position: relative` を指定しておきます。
親要素の `mouseenter` と `mouseleave` で `show()` と `hide()` を呼び出して、メニューを表示、非表示にしています。メニューのボタンで、段落の取り消し線を付けたり外したりできます。

詳しい解説は、KB 記事「[IgxActionStrip を用いて UI 要素にメニューを追加](https://kb.jp.infragistics.com/?p=3311)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 親要素のマウス操作で IgxActionStrip の `show()` と `hide()` を呼び出し、IgxActionStrip の中に 2 つのボタン (復元と削除) を配置しています。
- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで、段落に取り消し線のクラス `text-strike-through` を付けたり外したりしています。
- [src/app/home/home.scss](src/app/home/home.scss): 親要素の `position: relative` と、`action-strip-theme` による IgxActionStrip の配色を指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```
