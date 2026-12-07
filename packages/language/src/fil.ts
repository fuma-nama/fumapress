import { fil as base } from "@fumadocs/language/fil";
import { extend, type Preset } from "./lib/preset";

/**
 * Filipino
 */
export function fil(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Lahat ng Tag",
    "Back to Home(blog)": "Bumalik sa Pangunahing Pahina",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Nakopya na",
    "Newer post(blog post navigation)": "Mas bagong post",
    "Older post(blog post navigation)": "Mas lumang post",
    "Share(blog panel)": "Ibahagi",
    "Table of Contents(blog panel)": "Talaan ng mga Nilalaman",
    'Tag "{tag}"(blog tag page)': 'Tag na "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} tumutugmang blog post.",
    "{count} tags in total.(blog tags page)": "{count} tag sa kabuuan.",

    // @fumapress/feedback
    "Bad(feedback)": "Hindi maganda",
    "Close(feedback popover)": "Isara",
    "Feedback(feedback popover)": "Feedback",
    "Good(feedback)": "Maganda",
    "How is this guide?(feedback)": "Kumusta ang gabay na ito?",
    "Leave your feedback...(feedback)(input placeholder)": "Ibigay ang inyong feedback...",
    "Submit Again(feedback)": "Isumite muli",
    "Submit(feedback)": "Isumite",
    "Thank you for your feedback!(feedback)": "Salamat sa inyong feedback!",
    "View on GitHub(feedback)": "Tingnan sa GitHub",
  });
}
