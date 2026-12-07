import { kk as base } from "@fumadocs/language/kk";
import { extend, type Preset } from "./lib/preset";

/**
 * Kazakh
 */
export function kk(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Барлық тегтер",
    "Back to Home(blog)": "Басты бетке оралу",
    "Blog(blog)": "Блог",
    "Copied(blog panel)": "Көшірілді",
    "Newer post(blog post navigation)": "Жаңарақ жазба",
    "Older post(blog post navigation)": "Ескірек жазба",
    "Share(blog panel)": "Бөлісу",
    "Table of Contents(blog panel)": "Мазмұны",
    'Tag "{tag}"(blog tag page)': "«{tag}» тегі",
    "{count} matching blog posts.(blog tag page)": "Сәйкес жазбалар: {count}",
    "{count} tags in total.(blog tags page)": "Барлық тегтер саны: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Нашар",
    "Close(feedback popover)": "Жабу",
    "Feedback(feedback popover)": "Пікір",
    "Good(feedback)": "Жақсы",
    "How is this guide?(feedback)": "Бұл нұсқаулық қалай?",
    "Leave your feedback...(feedback)(input placeholder)": "Пікіріңізді қалдырыңыз...",
    "Submit Again(feedback)": "Қайта жіберу",
    "Submit(feedback)": "Жіберу",
    "Thank you for your feedback!(feedback)": "Пікіріңіз үшін рақмет!",
    "View on GitHub(feedback)": "GitHub-та көру",
  });
}
