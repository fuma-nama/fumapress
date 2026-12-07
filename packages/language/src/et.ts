import { et as base } from "@fumadocs/language/et";
import { extend, type Preset } from "./lib/preset";

/**
 * Estonian
 */
export function et(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Kõik sildid",
    "Back to Home(blog)": "Tagasi avalehele",
    "Blog(blog)": "Blogi",
    "Copied(blog panel)": "Kopeeritud",
    "Newer post(blog post navigation)": "Uuem postitus",
    "Older post(blog post navigation)": "Vanem postitus",
    "Share(blog panel)": "Jagage",
    "Table of Contents(blog panel)": "Sisukord",
    'Tag "{tag}"(blog tag page)': "Silt „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Sobivaid blogipostitusi: {count}",
    "{count} tags in total.(blog tags page)": "Silte kokku: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Halb",
    "Close(feedback popover)": "Sulgege",
    "Feedback(feedback popover)": "Tagasiside",
    "Good(feedback)": "Hea",
    "How is this guide?(feedback)": "Kuidas see juhend teile meeldib?",
    "Leave your feedback...(feedback)(input placeholder)": "Jätke oma tagasiside...",
    "Submit Again(feedback)": "Saatke uuesti",
    "Submit(feedback)": "Saatke",
    "Thank you for your feedback!(feedback)": "Täname tagasiside eest!",
    "View on GitHub(feedback)": "Vaadake GitHubis",
  });
}
