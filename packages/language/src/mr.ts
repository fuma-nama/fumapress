import { mr as base } from "@fumadocs/language/mr";
import { extend, type Preset } from "./lib/preset";

/**
 * Marathi
 */
export function mr(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "सर्व टॅग",
    "Back to Home(blog)": "मुख्यपृष्ठावर परत जा",
    "Blog(blog)": "ब्लॉग",
    "Copied(blog panel)": "प्रत केली",
    "Newer post(blog post navigation)": "नवीन पोस्ट",
    "Older post(blog post navigation)": "जुनी पोस्ट",
    "Share(blog panel)": "शेअर करा",
    "Table of Contents(blog panel)": "अनुक्रमणिका",
    'Tag "{tag}"(blog tag page)': 'टॅग "{tag}"',
    "{count} matching blog posts.(blog tag page)": "जुळणाऱ्या ब्लॉग पोस्ट: {count}",
    "{count} tags in total.(blog tags page)": "एकूण टॅग: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "वाईट",
    "Close(feedback popover)": "बंद करा",
    "Feedback(feedback popover)": "अभिप्राय",
    "Good(feedback)": "चांगले",
    "How is this guide?(feedback)": "हे मार्गदर्शक कसे आहे?",
    "Leave your feedback...(feedback)(input placeholder)": "आपला अभिप्राय द्या...",
    "Submit Again(feedback)": "पुन्हा सबमिट करा",
    "Submit(feedback)": "सबमिट करा",
    "Thank you for your feedback!(feedback)": "आपल्या अभिप्रायाबद्दल धन्यवाद!",
    "View on GitHub(feedback)": "GitHub वर पहा",
  });
}
