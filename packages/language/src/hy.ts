import { hy as base } from "@fumadocs/language/hy";
import { extend, type Preset } from "./lib/preset";

/**
 * Armenian
 */
export function hy(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Բոլոր պիտակները",
    "Back to Home(blog)": "Վերադառնալ գլխավոր էջ",
    "Blog(blog)": "Բլոգ",
    "Copied(blog panel)": "Պատճենված է",
    "Newer post(blog post navigation)": "Ավելի նոր գրառում",
    "Older post(blog post navigation)": "Ավելի հին գրառում",
    "Share(blog panel)": "Կիսվեք",
    "Table of Contents(blog panel)": "Բովանդակություն",
    'Tag "{tag}"(blog tag page)': "«{tag}» պիտակ",
    "{count} matching blog posts.(blog tag page)": "Համապատասխան գրառումներ՝ {count}",
    "{count} tags in total.(blog tags page)": "Ընդամենը պիտակներ՝ {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Վատ",
    "Close(feedback popover)": "Փակեք",
    "Feedback(feedback popover)": "Կարծիք",
    "Good(feedback)": "Լավ",
    "How is this guide?(feedback)": "Ինչպե՞ս է այս ուղեցույցը",
    "Leave your feedback...(feedback)(input placeholder)": "Թողեք ձեր կարծիքը...",
    "Submit Again(feedback)": "Կրկին ուղարկեք",
    "Submit(feedback)": "Ուղարկեք",
    "Thank you for your feedback!(feedback)": "Շնորհակալություն ձեր կարծիքի համար։",
    "View on GitHub(feedback)": "Դիտեք GitHub-ում",
  });
}
