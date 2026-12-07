import { ms as base } from "@fumadocs/language/ms";
import { extend, type Preset } from "./lib/preset";

/**
 * Malay
 */
export function ms(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Semua Tag",
    "Back to Home(blog)": "Kembali ke Laman Utama",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Disalin",
    "Newer post(blog post navigation)": "Catatan lebih baharu",
    "Older post(blog post navigation)": "Catatan lebih lama",
    "Share(blog panel)": "Kongsi",
    "Table of Contents(blog panel)": "Isi Kandungan",
    'Tag "{tag}"(blog tag page)': 'Tag "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} catatan blog yang sepadan.",
    "{count} tags in total.(blog tags page)": "Sejumlah {count} tag.",

    // @fumapress/feedback
    "Bad(feedback)": "Teruk",
    "Close(feedback popover)": "Tutup",
    "Feedback(feedback popover)": "Maklum Balas",
    "Good(feedback)": "Bagus",
    "How is this guide?(feedback)": "Bagaimanakah panduan ini?",
    "Leave your feedback...(feedback)(input placeholder)": "Berikan maklum balas anda...",
    "Submit Again(feedback)": "Hantar Semula",
    "Submit(feedback)": "Hantar",
    "Thank you for your feedback!(feedback)": "Terima kasih atas maklum balas anda!",
    "View on GitHub(feedback)": "Lihat di GitHub",
  });
}
