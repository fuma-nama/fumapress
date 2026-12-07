import { ig as base } from "@fumadocs/language/ig";
import { extend, type Preset } from "./lib/preset";

/**
 * Igbo
 */
export function ig(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Mkpado niile",
    "Back to Home(blog)": "Laghachi na peeji mbụ",
    "Blog(blog)": "Blọọgụ",
    "Copied(blog panel)": "Edepụtala",
    "Newer post(blog post navigation)": "Ozi ọhụrụ karịa",
    "Older post(blog post navigation)": "Ozi ochie karịa",
    "Share(blog panel)": "Kesaa",
    "Table of Contents(blog panel)": "Ndepụta ọdịnaya",
    'Tag "{tag}"(blog tag page)': 'Mkpado "{tag}"',
    "{count} matching blog posts.(blog tag page)": "Ozi blọọgụ dabara: {count}",
    "{count} tags in total.(blog tags page)": "Mkpado niile: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Ọjọọ",
    "Close(feedback popover)": "Mechie",
    "Feedback(feedback popover)": "Nzaghachi",
    "Good(feedback)": "Ọ dị mma",
    "How is this guide?(feedback)": "Kedu ka ntuziaka a dị?",
    "Leave your feedback...(feedback)(input placeholder)": "Hapụ nzaghachi gị...",
    "Submit Again(feedback)": "Zipụ ọzọ",
    "Submit(feedback)": "Zipụ",
    "Thank you for your feedback!(feedback)": "Daalụ maka nzaghachi gị!",
    "View on GitHub(feedback)": "Lee na GitHub",
  });
}
