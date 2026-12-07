import { ar as base } from "@fumadocs/language/ar";
import { extend, type Preset } from "./lib/preset";

/**
 * Arabic
 */
export function ar(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "جميع الوسوم",
    "Back to Home(blog)": "العودة إلى الرئيسية",
    "Blog(blog)": "المدونة",
    "Copied(blog panel)": "تم النسخ",
    "Newer post(blog post navigation)": "المقالة الأحدث",
    "Older post(blog post navigation)": "المقالة الأقدم",
    "Share(blog panel)": "مشاركة",
    "Table of Contents(blog panel)": "جدول المحتويات",
    'Tag "{tag}"(blog tag page)': 'الوسم "{tag}"',
    "{count} matching blog posts.(blog tag page)": "عدد المقالات المطابقة: {count}",
    "{count} tags in total.(blog tags page)": "إجمالي عدد الوسوم: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "سيئ",
    "Close(feedback popover)": "إغلاق",
    "Feedback(feedback popover)": "الملاحظات",
    "Good(feedback)": "جيد",
    "How is this guide?(feedback)": "ما رأيك في هذا الدليل؟",
    "Leave your feedback...(feedback)(input placeholder)": "اترك ملاحظاتك...",
    "Submit Again(feedback)": "الإرسال مرة أخرى",
    "Submit(feedback)": "إرسال",
    "Thank you for your feedback!(feedback)": "شكرًا على ملاحظاتك!",
    "View on GitHub(feedback)": "العرض على GitHub",
  });
}
