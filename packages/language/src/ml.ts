import { ml as base } from "@fumadocs/language/ml";
import { extend, type Preset } from "./lib/preset";

/**
 * Malayalam
 */
export function ml(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "എല്ലാ ടാഗുകളും",
    "Back to Home(blog)": "മുഖപ്പേജിലേക്ക് മടങ്ങുക",
    "Blog(blog)": "ബ്ലോഗ്",
    "Copied(blog panel)": "പകർത്തി",
    "Newer post(blog post navigation)": "പുതിയ പോസ്റ്റ്",
    "Older post(blog post navigation)": "പഴയ പോസ്റ്റ്",
    "Share(blog panel)": "പങ്കിടുക",
    "Table of Contents(blog panel)": "ഉള്ളടക്കപ്പട്ടിക",
    'Tag "{tag}"(blog tag page)': 'ടാഗ് "{tag}"',
    "{count} matching blog posts.(blog tag page)": "പൊരുത്തപ്പെടുന്ന ബ്ലോഗ് പോസ്റ്റുകൾ: {count}",
    "{count} tags in total.(blog tags page)": "ആകെ ടാഗുകൾ: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "മോശം",
    "Close(feedback popover)": "അടയ്ക്കുക",
    "Feedback(feedback popover)": "ഫീഡ്‌ബാക്ക്",
    "Good(feedback)": "നല്ലത്",
    "How is this guide?(feedback)": "ഈ ഗൈഡ് എങ്ങനെയുണ്ട്?",
    "Leave your feedback...(feedback)(input placeholder)": "താങ്കളുടെ ഫീഡ്‌ബാക്ക് നൽകുക...",
    "Submit Again(feedback)": "വീണ്ടും സമർപ്പിക്കുക",
    "Submit(feedback)": "സമർപ്പിക്കുക",
    "Thank you for your feedback!(feedback)": "താങ്കളുടെ ഫീഡ്‌ബാക്കിന് നന്ദി!",
    "View on GitHub(feedback)": "GitHub-ൽ കാണുക",
  });
}
