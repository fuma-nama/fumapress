import { sr as base } from "@fumadocs/language/sr";
import { extend, type Preset } from "./lib/preset";

/**
 * Serbian
 */
export function sr(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Све ознаке",
    "Back to Home(blog)": "Назад на почетну",
    "Blog(blog)": "Блог",
    "Copied(blog panel)": "Копирано",
    "Newer post(blog post navigation)": "Новија објава",
    "Older post(blog post navigation)": "Старија објава",
    "Share(blog panel)": "Поделите",
    "Table of Contents(blog panel)": "Садржај",
    'Tag "{tag}"(blog tag page)': "Ознака „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Број одговарајућих објава: {count}",
    "{count} tags in total.(blog tags page)": "Укупан број ознака: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Лоше",
    "Close(feedback popover)": "Затворите",
    "Feedback(feedback popover)": "Повратне информације",
    "Good(feedback)": "Добро",
    "How is this guide?(feedback)": "Какав је овај водич?",
    "Leave your feedback...(feedback)(input placeholder)": "Оставите повратне информације...",
    "Submit Again(feedback)": "Пошаљите поново",
    "Submit(feedback)": "Пошаљите",
    "Thank you for your feedback!(feedback)": "Хвала на повратним информацијама!",
    "View on GitHub(feedback)": "Погледајте на платформи GitHub",
  });
}
