import { vi as base } from "@fumadocs/language/vi";
import { extend, type Preset } from "./lib/preset";

/**
 * Vietnamese
 */
export function vi(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Tất cả thẻ",
    "Back to Home(blog)": "Về trang chủ",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Đã sao chép",
    "Newer post(blog post navigation)": "Bài viết mới hơn",
    "Older post(blog post navigation)": "Bài viết cũ hơn",
    "Share(blog panel)": "Chia sẻ",
    "Table of Contents(blog panel)": "Mục lục",
    'Tag "{tag}"(blog tag page)': 'Thẻ "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} bài viết phù hợp.",
    "{count} tags in total.(blog tags page)": "Tổng cộng {count} thẻ.",

    // @fumapress/feedback
    "Bad(feedback)": "Chưa tốt",
    "Close(feedback popover)": "Đóng",
    "Feedback(feedback popover)": "Phản hồi",
    "Good(feedback)": "Tốt",
    "How is this guide?(feedback)": "Bạn thấy hướng dẫn này thế nào?",
    "Leave your feedback...(feedback)(input placeholder)": "Để lại phản hồi của bạn...",
    "Submit Again(feedback)": "Gửi lại",
    "Submit(feedback)": "Gửi",
    "Thank you for your feedback!(feedback)": "Cảm ơn phản hồi của bạn!",
    "View on GitHub(feedback)": "Xem trên GitHub",
  });
}
