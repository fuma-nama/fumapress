import { te as base } from "@fumadocs/language/te";
import { extend, type Preset } from "./lib/preset";

/**
 * Telugu
 */
export function te(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "అన్ని ట్యాగ్‌లు",
    "Back to Home(blog)": "హోమ్‌కు తిరిగి వెళ్లండి",
    "Blog(blog)": "బ్లాగ్",
    "Copied(blog panel)": "కాపీ చేయబడింది",
    "Newer post(blog post navigation)": "కొత్త పోస్ట్",
    "Older post(blog post navigation)": "పాత పోస్ట్",
    "Share(blog panel)": "షేర్ చేయండి",
    "Table of Contents(blog panel)": "విషయ సూచిక",
    'Tag "{tag}"(blog tag page)': 'ట్యాగ్ "{tag}"',
    "{count} matching blog posts.(blog tag page)": "సరిపోలే బ్లాగ్ పోస్ట్‌లు: {count}",
    "{count} tags in total.(blog tags page)": "మొత్తం ట్యాగ్‌లు: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "బాగాలేదు",
    "Close(feedback popover)": "మూసివేయండి",
    "Feedback(feedback popover)": "అభిప్రాయం",
    "Good(feedback)": "బాగుంది",
    "How is this guide?(feedback)": "ఈ గైడ్ ఎలా ఉంది?",
    "Leave your feedback...(feedback)(input placeholder)": "మీ అభిప్రాయాన్ని తెలియజేయండి...",
    "Submit Again(feedback)": "మళ్లీ సమర్పించండి",
    "Submit(feedback)": "సమర్పించండి",
    "Thank you for your feedback!(feedback)": "మీ అభిప్రాయానికి ధన్యవాదాలు!",
    "View on GitHub(feedback)": "GitHubలో చూడండి",
  });
}
