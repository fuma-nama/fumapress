import { so as base } from "@fumadocs/language/so";
import { extend, type Preset } from "./lib/preset";

/**
 * Somali
 */
export function so(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Dhammaan calaamadaha",
    "Back to Home(blog)": "Ku noqo bogga hore",
    "Blog(blog)": "Bloog",
    "Copied(blog panel)": "Waa la guuriyey",
    "Newer post(blog post navigation)": "Qoraal cusub",
    "Older post(blog post navigation)": "Qoraal hore",
    "Share(blog panel)": "La wadaag",
    "Table of Contents(blog panel)": "Tusmada",
    'Tag "{tag}"(blog tag page)': 'Calaamadda "{tag}"',
    "{count} matching blog posts.(blog tag page)": "Qoraallada bloogga ee ku habboon: {count}",
    "{count} tags in total.(blog tags page)": "Wadarta calaamadaha: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Xun",
    "Close(feedback popover)": "Xir",
    "Feedback(feedback popover)": "Jawaab celin",
    "Good(feedback)": "Wanaagsan",
    "How is this guide?(feedback)": "Sidee buu yahay hagahan?",
    "Leave your feedback...(feedback)(input placeholder)": "Ka tag jawaab celintaada...",
    "Submit Again(feedback)": "Mar kale gudbi",
    "Submit(feedback)": "Gudbi",
    "Thank you for your feedback!(feedback)": "Waad ku mahadsan tahay jawaab celintaada!",
    "View on GitHub(feedback)": "Ka eeg GitHub",
  });
}
