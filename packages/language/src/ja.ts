import { ja as base } from "@fumadocs/language/ja";
import { extend, type Preset } from "./lib/preset";

/**
 * Japanese
 */
export function ja(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "すべてのタグ",
    "Back to Home(blog)": "ホームに戻る",
    "Blog(blog)": "ブログ",
    "Copied(blog panel)": "コピーしました",
    "Newer post(blog post navigation)": "新しい投稿",
    "Older post(blog post navigation)": "古い投稿",
    "Share(blog panel)": "共有",
    "Table of Contents(blog panel)": "目次",
    'Tag "{tag}"(blog tag page)': "タグ「{tag}」",
    "{count} matching blog posts.(blog tag page)": "{count} 件のブログ投稿が一致しました。",
    "{count} tags in total.(blog tags page)": "合計 {count} 個のタグ。",

    // @fumapress/feedback
    "Bad(feedback)": "良くない",
    "Close(feedback popover)": "閉じる",
    "Feedback(feedback popover)": "フィードバック",
    "Good(feedback)": "良い",
    "How is this guide?(feedback)": "このガイドはいかがでしたか？",
    "Leave your feedback...(feedback)(input placeholder)": "フィードバックを入力...",
    "Submit Again(feedback)": "もう一度送信",
    "Submit(feedback)": "送信",
    "Thank you for your feedback!(feedback)": "フィードバックありがとうございます！",
    "View on GitHub(feedback)": "GitHub で見る",
  });
}
