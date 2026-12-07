import { th as base } from "@fumadocs/language/th";
import { extend, type Preset } from "./lib/preset";

/**
 * Thai
 */
export function th(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "แท็กทั้งหมด",
    "Back to Home(blog)": "กลับสู่หน้าแรก",
    "Blog(blog)": "บล็อก",
    "Copied(blog panel)": "คัดลอกแล้ว",
    "Newer post(blog post navigation)": "โพสต์ที่ใหม่กว่า",
    "Older post(blog post navigation)": "โพสต์ที่เก่ากว่า",
    "Share(blog panel)": "แชร์",
    "Table of Contents(blog panel)": "สารบัญ",
    'Tag "{tag}"(blog tag page)': 'แท็ก "{tag}"',
    "{count} matching blog posts.(blog tag page)": "บล็อกโพสต์ที่ตรงกัน {count} รายการ",
    "{count} tags in total.(blog tags page)": "แท็กทั้งหมด {count} รายการ",

    // @fumapress/feedback
    "Bad(feedback)": "ไม่ดี",
    "Close(feedback popover)": "ปิด",
    "Feedback(feedback popover)": "ความคิดเห็น",
    "Good(feedback)": "ดี",
    "How is this guide?(feedback)": "คู่มือนี้เป็นอย่างไรบ้าง?",
    "Leave your feedback...(feedback)(input placeholder)": "แสดงความคิดเห็นของคุณ...",
    "Submit Again(feedback)": "ส่งอีกครั้ง",
    "Submit(feedback)": "ส่ง",
    "Thank you for your feedback!(feedback)": "ขอบคุณสำหรับความคิดเห็นของคุณ!",
    "View on GitHub(feedback)": "ดูบน GitHub",
  });
}
