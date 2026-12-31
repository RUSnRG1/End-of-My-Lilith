// 記事はここへ追加
// title: 記事のタイトル, date: 記事の日付(YYYY-MM-DD), image: サムネイル画像のパス(省略可)
const blogData = [
    { title: "残りは少ないよ、あなたの2026年", date: "2026-12-31" },
    { title: "スマホを持たずにディズニーランド", date: "2026-12-13", image: "Blog/source/2026-12-13/de (22).jpg"},
    { title: "新刊解説、あるいは次作暗示", date: "2026-11-09", image: "Blog/source/2026-11-09/jack.JPG"},
    { title: "同人再録：おひとり様女装コスプレロケ撮影遠征記", date: "2026-10-16", image: "Blog/source/2026-10-16/cos_0.jpg"},
    { title: "ワルプルギスの廻天の感想とか", date: "2026-08-30", image: "Blog/source/2026-08-30/QB.jpg" },
    { title: "変なPC買った", date: "2026-08-08", image: "Blog/source/2026-08-08/サムネ.jpg"},
    { title: "頒布していない新刊の感想が来る", date: "2026-08-02", image: "Blog/source/2026-08-02/1.jpg"},
    { title: "Vernalagniaの解説", date: "2026-06-13" },
    { title: "お前もLaTeXで原稿を書かないか？", date: "2026-04-25" },
    { title: "名義変更の巻", date: "2026-04-01" },
    { title: "新刊解説", date: "2025-11-22" },
    { title: "日記", date: "2025-11-01" },
    { title: "社会人生活1年、サークル参加8回", date: "2025-03-30" },
    { title: "冬コミ　新刊告知", date: "2024-12-21" },
    { title: "『春怨』の補足：モブについて", date: "2024-11-18" },
    { title: "世はまさに、大個人サイト時代！", date: "2024-11-17" },
    { title: "社会人生活7ヵ月、サークル参加6回", date: "2024-11-08" },
    { title: "投稿テスト", date: "2024-11-04" },
];

// Node.jsの生成スクリプトからも同じデータを使えるようにしてるよ。
if (typeof module !== "undefined" && module.exports) {
    module.exports = blogData;
}
