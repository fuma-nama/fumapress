import { cy as base } from "@fumadocs/language/cy";
import { extend, type Preset } from "./lib/preset";

/**
 * Welsh
 */
export function cy(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Pob tag",
    "Back to Home(blog)": "Yn ôl i'r hafan",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Wedi'i gopïo",
    "Newer post(blog post navigation)": "Cofnod mwy diweddar",
    "Older post(blog post navigation)": "Cofnod hŷn",
    "Share(blog panel)": "Rhannwch",
    "Table of Contents(blog panel)": "Tabl Cynnwys",
    'Tag "{tag}"(blog tag page)': 'Tag "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} cofnod blog cyfatebol.",
    "{count} tags in total.(blog tags page)": "{count} tag i gyd.",

    // @fumapress/feedback
    "Bad(feedback)": "Gwael",
    "Close(feedback popover)": "Caewch",
    "Feedback(feedback popover)": "Adborth",
    "Good(feedback)": "Da",
    "How is this guide?(feedback)": "Sut mae'r canllaw hwn?",
    "Leave your feedback...(feedback)(input placeholder)": "Rhowch eich adborth...",
    "Submit Again(feedback)": "Cyflwynwch eto",
    "Submit(feedback)": "Cyflwynwch",
    "Thank you for your feedback!(feedback)": "Diolch am eich adborth!",
    "View on GitHub(feedback)": "Gweld ar GitHub",
  });
}
