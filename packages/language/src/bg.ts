import { bg as base } from "@fumadocs/language/bg";
import { extend, type Preset } from "./lib/preset";

/**
 * Bulgarian
 */
export function bg(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Всички етикети",
    "Back to Home(blog)": "Към началната страница",
    "Blog(blog)": "Блог",
    "Copied(blog panel)": "Копирано",
    "Newer post(blog post navigation)": "По-нова публикация",
    "Older post(blog post navigation)": "По-стара публикация",
    "Share(blog panel)": "Споделете",
    "Table of Contents(blog panel)": "Съдържание",
    'Tag "{tag}"(blog tag page)': "Етикет „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Съответстващи публикации: {count}",
    "{count} tags in total.(blog tags page)": "Общо етикети: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Лошо",
    "Close(feedback popover)": "Затворете",
    "Feedback(feedback popover)": "Обратна връзка",
    "Good(feedback)": "Добре",
    "How is this guide?(feedback)": "Как ви се струва това ръководство?",
    "Leave your feedback...(feedback)(input placeholder)": "Оставете обратна връзка...",
    "Submit Again(feedback)": "Изпратете отново",
    "Submit(feedback)": "Изпратете",
    "Thank you for your feedback!(feedback)": "Благодарим за обратната връзка!",
    "View on GitHub(feedback)": "Вижте в GitHub",
  });
}
