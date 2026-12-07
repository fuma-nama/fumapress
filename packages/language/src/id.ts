import { id as base } from "@fumadocs/language/id";
import { extend, type Preset } from "./lib/preset";

/**
 * Indonesian
 */
export function id(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Semua Tag",
    "Back to Home(blog)": "Kembali ke Beranda",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Disalin",
    "Newer post(blog post navigation)": "Postingan lebih baru",
    "Older post(blog post navigation)": "Postingan lebih lama",
    "Share(blog panel)": "Bagikan",
    "Table of Contents(blog panel)": "Daftar Isi",
    'Tag "{tag}"(blog tag page)': 'Tag "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} postingan blog yang cocok.",
    "{count} tags in total.(blog tags page)": "Total {count} tag.",

    // @fumapress/feedback
    "Bad(feedback)": "Buruk",
    "Close(feedback popover)": "Tutup",
    "Feedback(feedback popover)": "Masukan",
    "Good(feedback)": "Bagus",
    "How is this guide?(feedback)": "Bagaimana panduan ini?",
    "Leave your feedback...(feedback)(input placeholder)": "Berikan masukan Anda...",
    "Submit Again(feedback)": "Kirim Lagi",
    "Submit(feedback)": "Kirim",
    "Thank you for your feedback!(feedback)": "Terima kasih atas masukan Anda!",
    "View on GitHub(feedback)": "Lihat di GitHub",
  });
}
