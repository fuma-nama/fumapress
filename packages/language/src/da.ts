import { da as base } from "@fumadocs/language/da";
import { extend, type Preset } from "./lib/preset";

/**
 * Danish
 */
export function da(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Alle tags",
    "Back to Home(blog)": "Tilbage til forsiden",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Kopieret",
    "Newer post(blog post navigation)": "Nyere indlæg",
    "Older post(blog post navigation)": "Ældre indlæg",
    "Share(blog panel)": "Del",
    "Table of Contents(blog panel)": "Indholdsfortegnelse",
    'Tag "{tag}"(blog tag page)': 'Tag "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} matchende blogindlæg.",
    "{count} tags in total.(blog tags page)": "{count} tags i alt.",

    // @fumapress/feedback
    "Bad(feedback)": "Dårlig",
    "Close(feedback popover)": "Luk",
    "Feedback(feedback popover)": "Feedback",
    "Good(feedback)": "God",
    "How is this guide?(feedback)": "Hvordan er denne guide?",
    "Leave your feedback...(feedback)(input placeholder)": "Giv din feedback...",
    "Submit Again(feedback)": "Send igen",
    "Submit(feedback)": "Send",
    "Thank you for your feedback!(feedback)": "Tak for din feedback!",
    "View on GitHub(feedback)": "Se på GitHub",
  });
}
