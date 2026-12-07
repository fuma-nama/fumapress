import { zhCN as base } from "@fumadocs/language/zh-cn";
import { extend, type Preset } from "./lib/preset";

/**
 * Chinese (China)
 */
export function zhCN(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "全部标签",
    "Back to Home(blog)": "返回首页",
    "Blog(blog)": "博客",
    "Copied(blog panel)": "已复制",
    "Newer post(blog post navigation)": "较新文章",
    "Older post(blog post navigation)": "较旧文章",
    "Share(blog panel)": "分享",
    "Table of Contents(blog panel)": "目录",
    'Tag "{tag}"(blog tag page)': '标签 "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} 篇相关博客文章。",
    "{count} tags in total.(blog tags page)": "共 {count} 个标签。",

    // @fumapress/feedback
    "Bad(feedback)": "差",
    "Close(feedback popover)": "关闭",
    "Feedback(feedback popover)": "反馈",
    "Good(feedback)": "好",
    "How is this guide?(feedback)": "这份指南怎么样？",
    "Leave your feedback...(feedback)(input placeholder)": "留下你的反馈...",
    "Submit Again(feedback)": "再次提交",
    "Submit(feedback)": "提交",
    "Thank you for your feedback!(feedback)": "感谢你的反馈！",
    "View on GitHub(feedback)": "在 GitHub 上查看",
  });
}
