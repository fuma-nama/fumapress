import { is as base } from "@fumadocs/language/is";
import { extend, type Preset } from "./lib/preset";

/**
 * Icelandic
 */
export function is(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Öll merki",
    "Back to Home(blog)": "Til baka á forsíðu",
    "Blog(blog)": "Blogg",
    "Copied(blog panel)": "Afritað",
    "Newer post(blog post navigation)": "Nýrri færsla",
    "Older post(blog post navigation)": "Eldri færsla",
    "Share(blog panel)": "Deila",
    "Table of Contents(blog panel)": "Efnisyfirlit",
    'Tag "{tag}"(blog tag page)': "Merki „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Samsvarandi bloggfærslur: {count}",
    "{count} tags in total.(blog tags page)": "Merki alls: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Slæmt",
    "Close(feedback popover)": "Loka",
    "Feedback(feedback popover)": "Endurgjöf",
    "Good(feedback)": "Gott",
    "How is this guide?(feedback)": "Hvernig er þessi leiðarvísir?",
    "Leave your feedback...(feedback)(input placeholder)": "Skiljið eftir endurgjöf...",
    "Submit Again(feedback)": "Senda aftur",
    "Submit(feedback)": "Senda",
    "Thank you for your feedback!(feedback)": "Takk fyrir endurgjöfina!",
    "View on GitHub(feedback)": "Skoða á GitHub",
  });
}
