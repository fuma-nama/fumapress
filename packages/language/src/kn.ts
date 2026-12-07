import { kn as base } from "@fumadocs/language/kn";
import { extend, type Preset } from "./lib/preset";

/**
 * Kannada
 */
export function kn(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "ಎಲ್ಲಾ ಟ್ಯಾಗ್‌ಗಳು",
    "Back to Home(blog)": "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    "Blog(blog)": "ಬ್ಲಾಗ್",
    "Copied(blog panel)": "ನಕಲಿಸಲಾಗಿದೆ",
    "Newer post(blog post navigation)": "ಹೊಸ ಪೋಸ್ಟ್",
    "Older post(blog post navigation)": "ಹಳೆಯ ಪೋಸ್ಟ್",
    "Share(blog panel)": "ಹಂಚಿಕೊಳ್ಳಿ",
    "Table of Contents(blog panel)": "ಪರಿವಿಡಿ",
    'Tag "{tag}"(blog tag page)': 'ಟ್ಯಾಗ್ "{tag}"',
    "{count} matching blog posts.(blog tag page)": "ಹೊಂದಿಕೆಯಾಗುವ ಬ್ಲಾಗ್ ಪೋಸ್ಟ್‌ಗಳು: {count}",
    "{count} tags in total.(blog tags page)": "ಒಟ್ಟು ಟ್ಯಾಗ್‌ಗಳು: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "ಚೆನ್ನಾಗಿಲ್ಲ",
    "Close(feedback popover)": "ಮುಚ್ಚಿ",
    "Feedback(feedback popover)": "ಪ್ರತಿಕ್ರಿಯೆ",
    "Good(feedback)": "ಚೆನ್ನಾಗಿದೆ",
    "How is this guide?(feedback)": "ಈ ಮಾರ್ಗದರ್ಶಿ ಹೇಗಿದೆ?",
    "Leave your feedback...(feedback)(input placeholder)": "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿ...",
    "Submit Again(feedback)": "ಮತ್ತೆ ಸಲ್ಲಿಸಿ",
    "Submit(feedback)": "ಸಲ್ಲಿಸಿ",
    "Thank you for your feedback!(feedback)": "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು!",
    "View on GitHub(feedback)": "GitHub ನಲ್ಲಿ ನೋಡಿ",
  });
}
