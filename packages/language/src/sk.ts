import { sk as base } from "@fumadocs/language/sk";
import { extend, type Preset } from "./lib/preset";

/**
 * Slovak
 */
export function sk(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Všetky štítky",
    "Back to Home(blog)": "Späť na úvod",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Skopírované",
    "Newer post(blog post navigation)": "Novší príspevok",
    "Older post(blog post navigation)": "Starší príspevok",
    "Share(blog panel)": "Zdieľať",
    "Table of Contents(blog panel)": "Obsah",
    'Tag "{tag}"(blog tag page)': "Štítok „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Počet zodpovedajúcich príspevkov: {count}",
    "{count} tags in total.(blog tags page)": "Celkový počet štítkov: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Zlé",
    "Close(feedback popover)": "Zavrieť",
    "Feedback(feedback popover)": "Spätná väzba",
    "Good(feedback)": "Dobré",
    "How is this guide?(feedback)": "Ako sa vám páči tento návod?",
    "Leave your feedback...(feedback)(input placeholder)": "Napíšte svoju spätnú väzbu...",
    "Submit Again(feedback)": "Odoslať znova",
    "Submit(feedback)": "Odoslať",
    "Thank you for your feedback!(feedback)": "Ďakujeme za spätnú väzbu!",
    "View on GitHub(feedback)": "Zobraziť na GitHube",
  });
}
