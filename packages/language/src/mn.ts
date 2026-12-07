import { mn as base } from "@fumadocs/language/mn";
import { extend, type Preset } from "./lib/preset";

/**
 * Mongolian
 */
export function mn(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Бүх шошго",
    "Back to Home(blog)": "Нүүр хуудас руу буцах",
    "Blog(blog)": "Блог",
    "Copied(blog panel)": "Хуулсан",
    "Newer post(blog post navigation)": "Шинэ нийтлэл",
    "Older post(blog post navigation)": "Хуучин нийтлэл",
    "Share(blog panel)": "Хуваалцах",
    "Table of Contents(blog panel)": "Агуулгын жагсаалт",
    'Tag "{tag}"(blog tag page)': "«{tag}» шошго",
    "{count} matching blog posts.(blog tag page)": "Тохирох нийтлэл: {count}",
    "{count} tags in total.(blog tags page)": "Нийт шошго: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Муу",
    "Close(feedback popover)": "Хаах",
    "Feedback(feedback popover)": "Санал хүсэлт",
    "Good(feedback)": "Сайн",
    "How is this guide?(feedback)": "Энэ заавар ямар байна вэ?",
    "Leave your feedback...(feedback)(input placeholder)": "Санал хүсэлтээ үлдээнэ үү...",
    "Submit Again(feedback)": "Дахин илгээх",
    "Submit(feedback)": "Илгээх",
    "Thank you for your feedback!(feedback)": "Санал хүсэлт илгээсэнд баярлалаа!",
    "View on GitHub(feedback)": "GitHub дээр харах",
  });
}
