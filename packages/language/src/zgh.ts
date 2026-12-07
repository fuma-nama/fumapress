import { zgh as base } from "@fumadocs/language/zgh";
import { extend, type Preset } from "./lib/preset";

/**
 * Standard Moroccan Tamazight
 */
export function zgh(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "ⵜⵉⵎⴰⵜⴰⵔⵉⵏ ⴰⴽⴽ",
    "Back to Home(blog)": "ⵓⵖⴰⵍⴰⵜ ⵖⵔ ⵜⴰⵙⵏⴰ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ",
    "Blog(blog)": "ⴰⴱⵍⵓⴳ",
    "Copied(blog panel)": "ⵉⵜⵜⵓⵙⵏⵖⵍ",
    "Newer post(blog post navigation)": "ⴰⵎⴰⴳⵔⴰⴷ ⴰⵎⴰⵢⵏⵓ",
    "Older post(blog post navigation)": "ⴰⵎⴰⴳⵔⴰⴷ ⴰⵇⴱⵓⵔ",
    "Share(blog panel)": "ⴱⴹⵓⵜ",
    "Table of Contents(blog panel)": "ⵜⴰⴱⴷⴰⵔⵜ ⵏ ⵓⴳⴱⵓⵔ",
    'Tag "{tag}"(blog tag page)': "ⵜⴰⵎⴰⵜⴰⵔⵜ «{tag}»",
    "{count} matching blog posts.(blog tag page)": "ⴰⵎⴹⴰⵏ ⵏ ⵉⵎⴰⴳⵔⴰⴷⵏ: {count}",
    "{count} tags in total.(blog tags page)": "ⴰⵎⴹⴰⵏ ⵏ ⵜⵎⴰⵜⴰⵔⵉⵏ: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "ⵓⵔ ⵉⵖⵓⴷ",
    "Close(feedback popover)": "ⵔⴳⵍⴰⵜ",
    "Feedback(feedback popover)": "ⵜⴰⵎⵔⴰⵔⵓⵜ",
    "Good(feedback)": "ⵉⵖⵓⴷ",
    "How is this guide?(feedback)": "ⵎⴰⵎⴽ ⵜⵥⵕⵎ ⴰⵏⵎⵍⴰⵢ ⴰ?",
    "Leave your feedback...(feedback)(input placeholder)": "ⴰⵔⴰⵜ ⵜⴰⵎⵔⴰⵔⵓⵜ ⵏⵏⵓⵏ...",
    "Submit Again(feedback)": "ⴰⵍⵙⴰⵜ ⴰⵣⴰⵏ",
    "Submit(feedback)": "ⴰⵣⵏⴰⵜ",
    "Thank you for your feedback!(feedback)": "ⵜⴰⵏⵎⵎⵉⵔⵜ ⵅⴼ ⵜⵎⵔⴰⵔⵓⵜ ⵏⵏⵓⵏ!",
    "View on GitHub(feedback)": "ⵥⵕⴰⵜ ⴳ GitHub",
  });
}
