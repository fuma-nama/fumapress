import { hi as base } from "@fumadocs/language/hi";
import { extend, type Preset } from "./lib/preset";

/**
 * Hindi
 */
export function hi(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "सभी टैग",
    "Back to Home(blog)": "मुखपृष्ठ पर लौटें",
    "Blog(blog)": "ब्लॉग",
    "Copied(blog panel)": "कॉपी किया गया",
    "Newer post(blog post navigation)": "नई पोस्ट",
    "Older post(blog post navigation)": "पुरानी पोस्ट",
    "Share(blog panel)": "शेयर करें",
    "Table of Contents(blog panel)": "विषय-सूची",
    'Tag "{tag}"(blog tag page)': 'टैग "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} मेल खाने वाली ब्लॉग पोस्ट।",
    "{count} tags in total.(blog tags page)": "कुल {count} टैग।",

    // @fumapress/feedback
    "Bad(feedback)": "खराब",
    "Close(feedback popover)": "बंद करें",
    "Feedback(feedback popover)": "प्रतिक्रिया",
    "Good(feedback)": "अच्छा",
    "How is this guide?(feedback)": "यह गाइड कैसी है?",
    "Leave your feedback...(feedback)(input placeholder)": "अपनी प्रतिक्रिया दें...",
    "Submit Again(feedback)": "फिर से सबमिट करें",
    "Submit(feedback)": "सबमिट करें",
    "Thank you for your feedback!(feedback)": "आपकी प्रतिक्रिया के लिए धन्यवाद!",
    "View on GitHub(feedback)": "GitHub पर देखें",
  });
}
