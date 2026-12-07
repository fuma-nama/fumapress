import { zhTW as base } from "@fumadocs/language/zh-tw";
import { extend, type Preset } from "./lib/preset";

/**
 * Chinese (Taiwan)
 */
export function zhTW(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "全部標籤",
    "Back to Home(blog)": "返回首頁",
    "Blog(blog)": "部落格",
    "Copied(blog panel)": "已複製",
    "Newer post(blog post navigation)": "較新文章",
    "Older post(blog post navigation)": "較舊文章",
    "Share(blog panel)": "分享",
    "Table of Contents(blog panel)": "目錄",
    'Tag "{tag}"(blog tag page)': '標籤 "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} 篇相關部落格文章。",
    "{count} tags in total.(blog tags page)": "共 {count} 個標籤。",

    // @fumapress/feedback
    "Bad(feedback)": "差",
    "Close(feedback popover)": "關閉",
    "Feedback(feedback popover)": "回饋",
    "Good(feedback)": "好",
    "How is this guide?(feedback)": "這份指南怎麼樣？",
    "Leave your feedback...(feedback)(input placeholder)": "留下你的回饋...",
    "Submit Again(feedback)": "再次提交",
    "Submit(feedback)": "提交",
    "Thank you for your feedback!(feedback)": "感謝你的回饋！",
    "View on GitHub(feedback)": "在 GitHub 上查看",
  });
}
