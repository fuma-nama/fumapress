import { sw as base } from "@fumadocs/language/sw";
import { extend, type Preset } from "./lib/preset";

/**
 * Swahili
 */
export function sw(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Lebo zote",
    "Back to Home(blog)": "Rudi mwanzo",
    "Blog(blog)": "Blogu",
    "Copied(blog panel)": "Imenakiliwa",
    "Newer post(blog post navigation)": "Chapisho jipya zaidi",
    "Older post(blog post navigation)": "Chapisho la zamani zaidi",
    "Share(blog panel)": "Shiriki",
    "Table of Contents(blog panel)": "Yaliyomo",
    'Tag "{tag}"(blog tag page)': 'Lebo "{tag}"',
    "{count} matching blog posts.(blog tag page)": "Machapisho yanayolingana: {count}",
    "{count} tags in total.(blog tags page)": "Jumla ya lebo: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Mbaya",
    "Close(feedback popover)": "Funga",
    "Feedback(feedback popover)": "Maoni",
    "Good(feedback)": "Nzuri",
    "How is this guide?(feedback)": "Mwongozo huu ukoje?",
    "Leave your feedback...(feedback)(input placeholder)": "Toa maoni yako...",
    "Submit Again(feedback)": "Wasilisha tena",
    "Submit(feedback)": "Wasilisha",
    "Thank you for your feedback!(feedback)": "Asante kwa maoni yako!",
    "View on GitHub(feedback)": "Tazama kwenye GitHub",
  });
}
