import { la as base } from "@fumadocs/language/la";
import { extend, type Preset } from "./lib/preset";

/**
 * Latin
 */
export function la(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Omnes notae",
    "Back to Home(blog)": "Ad paginam principalem redite",
    "Blog(blog)": "Blogus",
    "Copied(blog panel)": "Descriptum",
    "Newer post(blog post navigation)": "Nuntius recentior",
    "Older post(blog post navigation)": "Nuntius antiquior",
    "Share(blog panel)": "Communicate",
    "Table of Contents(blog panel)": "Index capitum",
    'Tag "{tag}"(blog tag page)': 'Nota "{tag}"',
    "{count} matching blog posts.(blog tag page)": "Nuntii congruentes: {count}",
    "{count} tags in total.(blog tags page)": "Notae in summa: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Malum",
    "Close(feedback popover)": "Claudite",
    "Feedback(feedback popover)": "Sententia",
    "Good(feedback)": "Bonum",
    "How is this guide?(feedback)": "Quomodo vobis placet hic dux?",
    "Leave your feedback...(feedback)(input placeholder)": "Sententiam vestram relinquite...",
    "Submit Again(feedback)": "Iterum mittite",
    "Submit(feedback)": "Mittite",
    "Thank you for your feedback!(feedback)": "Gratias pro sententia vestra!",
    "View on GitHub(feedback)": "In GitHub inspicite",
  });
}
