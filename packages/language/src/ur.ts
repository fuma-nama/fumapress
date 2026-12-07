import { ur as base } from "@fumadocs/language/ur";
import { extend, type Preset } from "./lib/preset";

/**
 * Urdu
 */
export function ur(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "تمام ٹیگز",
    "Back to Home(blog)": "مرکزی صفحے پر واپس جائیں",
    "Blog(blog)": "بلاگ",
    "Copied(blog panel)": "کاپی ہو گیا",
    "Newer post(blog post navigation)": "نئی پوسٹ",
    "Older post(blog post navigation)": "پرانی پوسٹ",
    "Share(blog panel)": "شیئر کریں",
    "Table of Contents(blog panel)": "فہرستِ مضامین",
    'Tag "{tag}"(blog tag page)': 'ٹیگ "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} مماثل بلاگ پوسٹس۔",
    "{count} tags in total.(blog tags page)": "کل {count} ٹیگز۔",

    // @fumapress/feedback
    "Bad(feedback)": "برا",
    "Close(feedback popover)": "بند کریں",
    "Feedback(feedback popover)": "رائے",
    "Good(feedback)": "اچھا",
    "How is this guide?(feedback)": "یہ گائیڈ کیسی ہے؟",
    "Leave your feedback...(feedback)(input placeholder)": "اپنی رائے دیں...",
    "Submit Again(feedback)": "دوبارہ جمع کرائیں",
    "Submit(feedback)": "جمع کرائیں",
    "Thank you for your feedback!(feedback)": "آپ کی رائے کا شکریہ!",
    "View on GitHub(feedback)": "GitHub پر دیکھیں",
  });
}
