import { ru as base } from "@fumadocs/language/ru";
import { extend, type Preset } from "./lib/preset";

/**
 * Russian
 */
export function ru(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Все теги",
    "Back to Home(blog)": "На главную",
    "Blog(blog)": "Блог",
    "Copied(blog panel)": "Скопировано",
    "Newer post(blog post navigation)": "Более новая запись",
    "Older post(blog post navigation)": "Более старая запись",
    "Share(blog panel)": "Поделиться",
    "Table of Contents(blog panel)": "Содержание",
    'Tag "{tag}"(blog tag page)': "Тег «{tag}»",
    "{count} matching blog posts.(blog tag page)": "Подходящих записей: {count}",
    "{count} tags in total.(blog tags page)": "Всего тегов: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Плохо",
    "Close(feedback popover)": "Закрыть",
    "Feedback(feedback popover)": "Отзыв",
    "Good(feedback)": "Хорошо",
    "How is this guide?(feedback)": "Как вам это руководство?",
    "Leave your feedback...(feedback)(input placeholder)": "Оставьте отзыв...",
    "Submit Again(feedback)": "Отправить ещё раз",
    "Submit(feedback)": "Отправить",
    "Thank you for your feedback!(feedback)": "Спасибо за отзыв!",
    "View on GitHub(feedback)": "Посмотреть на GitHub",
  });
}
