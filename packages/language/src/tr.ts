import { tr as base } from "@fumadocs/language/tr";
import { extend, type Preset } from "./lib/preset";

/**
 * Turkish
 */
export function tr(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Tüm etiketler",
    "Back to Home(blog)": "Ana sayfaya dönün",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Kopyalandı",
    "Newer post(blog post navigation)": "Daha yeni yazı",
    "Older post(blog post navigation)": "Daha eski yazı",
    "Share(blog panel)": "Paylaşın",
    "Table of Contents(blog panel)": "İçindekiler",
    'Tag "{tag}"(blog tag page)': '"{tag}" etiketi',
    "{count} matching blog posts.(blog tag page)": "{count} eşleşen blog yazısı.",
    "{count} tags in total.(blog tags page)": "Toplam {count} etiket.",

    // @fumapress/feedback
    "Bad(feedback)": "Kötü",
    "Close(feedback popover)": "Kapatın",
    "Feedback(feedback popover)": "Geri bildirim",
    "Good(feedback)": "İyi",
    "How is this guide?(feedback)": "Bu kılavuz nasıl?",
    "Leave your feedback...(feedback)(input placeholder)": "Geri bildiriminizi yazın...",
    "Submit Again(feedback)": "Tekrar gönderin",
    "Submit(feedback)": "Gönderin",
    "Thank you for your feedback!(feedback)": "Geri bildiriminiz için teşekkürler!",
    "View on GitHub(feedback)": "GitHub'da görüntüleyin",
  });
}
