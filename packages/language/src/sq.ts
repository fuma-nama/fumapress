import { sq as base } from "@fumadocs/language/sq";
import { extend, type Preset } from "./lib/preset";

/**
 * Albanian
 */
export function sq(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Të gjitha etiketat",
    "Back to Home(blog)": "Kthehuni në faqen kryesore",
    "Blog(blog)": "Blogu",
    "Copied(blog panel)": "U kopjua",
    "Newer post(blog post navigation)": "Postim më i ri",
    "Older post(blog post navigation)": "Postim më i vjetër",
    "Share(blog panel)": "Ndani",
    "Table of Contents(blog panel)": "Pasqyra e përmbajtjes",
    'Tag "{tag}"(blog tag page)': 'Etiketa "{tag}"',
    "{count} matching blog posts.(blog tag page)": "Postime që përputhen: {count}",
    "{count} tags in total.(blog tags page)": "Etiketa gjithsej: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Keq",
    "Close(feedback popover)": "Mbyllni",
    "Feedback(feedback popover)": "Komente",
    "Good(feedback)": "Mirë",
    "How is this guide?(feedback)": "Si ju duket ky udhëzues?",
    "Leave your feedback...(feedback)(input placeholder)": "Lini komentet tuaja...",
    "Submit Again(feedback)": "Dërgoni përsëri",
    "Submit(feedback)": "Dërgoni",
    "Thank you for your feedback!(feedback)": "Faleminderit për komentet tuaja!",
    "View on GitHub(feedback)": "Shikoni në GitHub",
  });
}
