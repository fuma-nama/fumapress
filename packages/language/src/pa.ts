import { pa as base } from "@fumadocs/language/pa";
import { extend, type Preset } from "./lib/preset";

/**
 * Punjabi
 */
export function pa(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "ਸਾਰੇ ਟੈਗ",
    "Back to Home(blog)": "ਮੁੱਖ ਪੰਨੇ 'ਤੇ ਵਾਪਸ ਜਾਓ",
    "Blog(blog)": "ਬਲੌਗ",
    "Copied(blog panel)": "ਕਾਪੀ ਕੀਤਾ ਗਿਆ",
    "Newer post(blog post navigation)": "ਨਵੀਂ ਪੋਸਟ",
    "Older post(blog post navigation)": "ਪੁਰਾਣੀ ਪੋਸਟ",
    "Share(blog panel)": "ਸਾਂਝਾ ਕਰੋ",
    "Table of Contents(blog panel)": "ਵਿਸ਼ਾ-ਸੂਚੀ",
    'Tag "{tag}"(blog tag page)': 'ਟੈਗ "{tag}"',
    "{count} matching blog posts.(blog tag page)": "ਮੇਲ ਖਾਂਦੀਆਂ ਬਲੌਗ ਪੋਸਟਾਂ: {count}",
    "{count} tags in total.(blog tags page)": "ਕੁੱਲ ਟੈਗ: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "ਮਾੜਾ",
    "Close(feedback popover)": "ਬੰਦ ਕਰੋ",
    "Feedback(feedback popover)": "ਫੀਡਬੈਕ",
    "Good(feedback)": "ਵਧੀਆ",
    "How is this guide?(feedback)": "ਇਹ ਗਾਈਡ ਕਿਵੇਂ ਦੀ ਹੈ?",
    "Leave your feedback...(feedback)(input placeholder)": "ਆਪਣਾ ਫੀਡਬੈਕ ਦਿਓ...",
    "Submit Again(feedback)": "ਦੁਬਾਰਾ ਜਮ੍ਹਾਂ ਕਰੋ",
    "Submit(feedback)": "ਜਮ੍ਹਾਂ ਕਰੋ",
    "Thank you for your feedback!(feedback)": "ਤੁਹਾਡੇ ਫੀਡਬੈਕ ਲਈ ਧੰਨਵਾਦ!",
    "View on GitHub(feedback)": "GitHub 'ਤੇ ਦੇਖੋ",
  });
}
