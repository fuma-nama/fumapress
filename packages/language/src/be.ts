import { be as base } from "@fumadocs/language/be";
import { extend, type Preset } from "./lib/preset";

/**
 * Belarusian
 */
export function be(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Усе тэгі",
    "Back to Home(blog)": "Вярнуцца на галоўную",
    "Blog(blog)": "Блог",
    "Copied(blog panel)": "Скапіявана",
    "Newer post(blog post navigation)": "Навейшы допіс",
    "Older post(blog post navigation)": "Старэйшы допіс",
    "Share(blog panel)": "Падзяліцца",
    "Table of Contents(blog panel)": "Змест",
    'Tag "{tag}"(blog tag page)': "Тэг «{tag}»",
    "{count} matching blog posts.(blog tag page)": "Адпаведных допісаў: {count}",
    "{count} tags in total.(blog tags page)": "Усяго тэгаў: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Дрэнна",
    "Close(feedback popover)": "Закрыць",
    "Feedback(feedback popover)": "Водгук",
    "Good(feedback)": "Добра",
    "How is this guide?(feedback)": "Як вам гэта кіраўніцтва?",
    "Leave your feedback...(feedback)(input placeholder)": "Пакіньце свой водгук...",
    "Submit Again(feedback)": "Адправіць яшчэ раз",
    "Submit(feedback)": "Адправіць",
    "Thank you for your feedback!(feedback)": "Дзякуй за ваш водгук!",
    "View on GitHub(feedback)": "Паглядзець на GitHub",
  });
}
