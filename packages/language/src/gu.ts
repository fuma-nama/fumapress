import { gu as base } from "@fumadocs/language/gu";
import { extend, type Preset } from "./lib/preset";

/**
 * Gujarati
 */
export function gu(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "બધા ટૅગ",
    "Back to Home(blog)": "મુખ્ય પૃષ્ઠ પર પાછા જાઓ",
    "Blog(blog)": "બ્લૉગ",
    "Copied(blog panel)": "નકલ થઈ ગઈ",
    "Newer post(blog post navigation)": "નવી પોસ્ટ",
    "Older post(blog post navigation)": "જૂની પોસ્ટ",
    "Share(blog panel)": "શેર કરો",
    "Table of Contents(blog panel)": "વિષયસૂચિ",
    'Tag "{tag}"(blog tag page)': 'ટૅગ "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} મેળ ખાતી બ્લૉગ પોસ્ટ.",
    "{count} tags in total.(blog tags page)": "કુલ {count} ટૅગ.",

    // @fumapress/feedback
    "Bad(feedback)": "ખરાબ",
    "Close(feedback popover)": "બંધ કરો",
    "Feedback(feedback popover)": "પ્રતિસાદ",
    "Good(feedback)": "સારું",
    "How is this guide?(feedback)": "આ માર્ગદર્શિકા કેવી છે?",
    "Leave your feedback...(feedback)(input placeholder)": "આપનો પ્રતિસાદ આપો...",
    "Submit Again(feedback)": "ફરી સબમિટ કરો",
    "Submit(feedback)": "સબમિટ કરો",
    "Thank you for your feedback!(feedback)": "આપના પ્રતિસાદ બદલ આભાર!",
    "View on GitHub(feedback)": "GitHub પર જુઓ",
  });
}
