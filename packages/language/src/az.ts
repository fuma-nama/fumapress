import { az as base } from "@fumadocs/language/az";
import { extend, type Preset } from "./lib/preset";

/**
 * Azerbaijani
 */
export function az(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Bütün teqlər",
    "Back to Home(blog)": "Ana səhifəyə qayıdın",
    "Blog(blog)": "Bloq",
    "Copied(blog panel)": "Kopyalandı",
    "Newer post(blog post navigation)": "Daha yeni yazı",
    "Older post(blog post navigation)": "Daha köhnə yazı",
    "Share(blog panel)": "Paylaşın",
    "Table of Contents(blog panel)": "Mündəricat",
    'Tag "{tag}"(blog tag page)': '"{tag}" teqi',
    "{count} matching blog posts.(blog tag page)": "{count} uyğun bloq yazısı.",
    "{count} tags in total.(blog tags page)": "Cəmi {count} teq.",

    // @fumapress/feedback
    "Bad(feedback)": "Pis",
    "Close(feedback popover)": "Bağlayın",
    "Feedback(feedback popover)": "Rəy",
    "Good(feedback)": "Yaxşı",
    "How is this guide?(feedback)": "Bu bələdçi necədir?",
    "Leave your feedback...(feedback)(input placeholder)": "Rəyinizi bildirin...",
    "Submit Again(feedback)": "Yenidən göndərin",
    "Submit(feedback)": "Göndərin",
    "Thank you for your feedback!(feedback)": "Rəyiniz üçün təşəkkür edirik!",
    "View on GitHub(feedback)": "GitHub-da baxın",
  });
}
