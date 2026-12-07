import { fa as base } from "@fumadocs/language/fa";
import { extend, type Preset } from "./lib/preset";

/**
 * Persian
 */
export function fa(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "همهٔ برچسب‌ها",
    "Back to Home(blog)": "بازگشت به صفحهٔ اصلی",
    "Blog(blog)": "وبلاگ",
    "Copied(blog panel)": "کپی شد",
    "Newer post(blog post navigation)": "نوشتهٔ جدیدتر",
    "Older post(blog post navigation)": "نوشتهٔ قدیمی‌تر",
    "Share(blog panel)": "اشتراک‌گذاری",
    "Table of Contents(blog panel)": "فهرست مطالب",
    'Tag "{tag}"(blog tag page)': "برچسب «{tag}»",
    "{count} matching blog posts.(blog tag page)": "{count} نوشتهٔ مرتبط در وبلاگ.",
    "{count} tags in total.(blog tags page)": "در مجموع {count} برچسب.",

    // @fumapress/feedback
    "Bad(feedback)": "بد",
    "Close(feedback popover)": "بستن",
    "Feedback(feedback popover)": "بازخورد",
    "Good(feedback)": "خوب",
    "How is this guide?(feedback)": "این راهنما چطور است؟",
    "Leave your feedback...(feedback)(input placeholder)": "بازخورد خود را بنویسید...",
    "Submit Again(feedback)": "ارسال دوباره",
    "Submit(feedback)": "ارسال",
    "Thank you for your feedback!(feedback)": "از بازخورد شما سپاسگزاریم!",
    "View on GitHub(feedback)": "مشاهده در GitHub",
  });
}
