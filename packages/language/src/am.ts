import { am as base } from "@fumadocs/language/am";
import { extend, type Preset } from "./lib/preset";

/**
 * Amharic
 */
export function am(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "ሁሉም መለያዎች",
    "Back to Home(blog)": "ወደ መነሻ ይመለሱ",
    "Blog(blog)": "ብሎግ",
    "Copied(blog panel)": "ተቀድቷል",
    "Newer post(blog post navigation)": "አዲስ ልጥፍ",
    "Older post(blog post navigation)": "የቆየ ልጥፍ",
    "Share(blog panel)": "ያጋሩ",
    "Table of Contents(blog panel)": "ማውጫ",
    'Tag "{tag}"(blog tag page)': 'መለያ "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} ተዛማጅ የብሎግ ልጥፎች።",
    "{count} tags in total.(blog tags page)": "በአጠቃላይ {count} መለያዎች።",

    // @fumapress/feedback
    "Bad(feedback)": "መጥፎ",
    "Close(feedback popover)": "ይዝጉ",
    "Feedback(feedback popover)": "አስተያየት",
    "Good(feedback)": "ጥሩ",
    "How is this guide?(feedback)": "ይህ መመሪያ እንዴት ነው?",
    "Leave your feedback...(feedback)(input placeholder)": "አስተያየትዎን ይስጡ...",
    "Submit Again(feedback)": "እንደገና ያስገቡ",
    "Submit(feedback)": "ያስገቡ",
    "Thank you for your feedback!(feedback)": "ስለ አስተያየትዎ እናመሰግናለን!",
    "View on GitHub(feedback)": "በGitHub ላይ ይመልከቱ",
  });
}
