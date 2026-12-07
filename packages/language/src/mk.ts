import { mk as base } from "@fumadocs/language/mk";
import { extend, type Preset } from "./lib/preset";

/**
 * Macedonian
 */
export function mk(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Сите ознаки",
    "Back to Home(blog)": "Назад на почетната страница",
    "Blog(blog)": "Блог",
    "Copied(blog panel)": "Копирано",
    "Newer post(blog post navigation)": "Понова објава",
    "Older post(blog post navigation)": "Постара објава",
    "Share(blog panel)": "Споделете",
    "Table of Contents(blog panel)": "Содржина",
    'Tag "{tag}"(blog tag page)': "Ознака „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Соодветни објави: {count}",
    "{count} tags in total.(blog tags page)": "Вкупно ознаки: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Лошо",
    "Close(feedback popover)": "Затворете",
    "Feedback(feedback popover)": "Повратни информации",
    "Good(feedback)": "Добро",
    "How is this guide?(feedback)": "Каков е овој водич?",
    "Leave your feedback...(feedback)(input placeholder)": "Оставете повратни информации...",
    "Submit Again(feedback)": "Испратете повторно",
    "Submit(feedback)": "Испратете",
    "Thank you for your feedback!(feedback)": "Ви благодариме за повратните информации!",
    "View on GitHub(feedback)": "Погледнете на GitHub",
  });
}
