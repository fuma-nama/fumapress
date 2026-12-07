import { uk as base } from "@fumadocs/language/uk";
import { extend, type Preset } from "./lib/preset";

/**
 * Ukrainian
 */
export function uk(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Усі теги",
    "Back to Home(blog)": "На головну",
    "Blog(blog)": "Блог",
    "Copied(blog panel)": "Скопійовано",
    "Newer post(blog post navigation)": "Новіший допис",
    "Older post(blog post navigation)": "Старіший допис",
    "Share(blog panel)": "Поділитися",
    "Table of Contents(blog panel)": "Зміст",
    'Tag "{tag}"(blog tag page)': "Тег «{tag}»",
    "{count} matching blog posts.(blog tag page)": "Відповідних дописів: {count}",
    "{count} tags in total.(blog tags page)": "Усього тегів: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Погано",
    "Close(feedback popover)": "Закрити",
    "Feedback(feedback popover)": "Відгук",
    "Good(feedback)": "Добре",
    "How is this guide?(feedback)": "Як вам цей посібник?",
    "Leave your feedback...(feedback)(input placeholder)": "Залиште відгук...",
    "Submit Again(feedback)": "Надіслати ще раз",
    "Submit(feedback)": "Надіслати",
    "Thank you for your feedback!(feedback)": "Дякуємо за відгук!",
    "View on GitHub(feedback)": "Переглянути на GitHub",
  });
}
