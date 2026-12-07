import { uz as base } from "@fumadocs/language/uz";
import { extend, type Preset } from "./lib/preset";

/**
 * Uzbek
 */
export function uz(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Barcha teglar",
    "Back to Home(blog)": "Bosh sahifaga qaytish",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Nusxalandi",
    "Newer post(blog post navigation)": "Yangiroq post",
    "Older post(blog post navigation)": "Eskiroq post",
    "Share(blog panel)": "Ulashish",
    "Table of Contents(blog panel)": "Mundarija",
    'Tag "{tag}"(blog tag page)': "“{tag}” tegi",
    "{count} matching blog posts.(blog tag page)": "{count} ta mos blog posti.",
    "{count} tags in total.(blog tags page)": "Jami {count} ta teg.",

    // @fumapress/feedback
    "Bad(feedback)": "Yomon",
    "Close(feedback popover)": "Yopish",
    "Feedback(feedback popover)": "Fikr-mulohaza",
    "Good(feedback)": "Yaxshi",
    "How is this guide?(feedback)": "Bu qo‘llanma qanday?",
    "Leave your feedback...(feedback)(input placeholder)": "Fikr-mulohazangizni qoldiring...",
    "Submit Again(feedback)": "Qayta yuborish",
    "Submit(feedback)": "Yuborish",
    "Thank you for your feedback!(feedback)": "Fikr-mulohazangiz uchun rahmat!",
    "View on GitHub(feedback)": "GitHub’da ko‘rish",
  });
}
