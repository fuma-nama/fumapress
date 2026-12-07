import { ha as base } from "@fumadocs/language/ha";
import { extend, type Preset } from "./lib/preset";

/**
 * Hausa
 */
export function ha(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Duk alamomi",
    "Back to Home(blog)": "Ku koma shafin farko",
    "Blog(blog)": "Bulogi",
    "Copied(blog panel)": "An kwafa",
    "Newer post(blog post navigation)": "Sabon rubutu",
    "Older post(blog post navigation)": "Tsohon rubutu",
    "Share(blog panel)": "Ku raba",
    "Table of Contents(blog panel)": "Jerin Abubuwan Ciki",
    'Tag "{tag}"(blog tag page)': 'Alama "{tag}"',
    "{count} matching blog posts.(blog tag page)": "Rubuce-rubucen bulogi masu dacewa: {count}",
    "{count} tags in total.(blog tags page)": "Jimillar alamomi: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Mara kyau",
    "Close(feedback popover)": "Ku rufe",
    "Feedback(feedback popover)": "Ra'ayi",
    "Good(feedback)": "Mai kyau",
    "How is this guide?(feedback)": "Yaya wannan jagorar take?",
    "Leave your feedback...(feedback)(input placeholder)": "Ku bar ra'ayinku...",
    "Submit Again(feedback)": "Ku sake turawa",
    "Submit(feedback)": "Ku tura",
    "Thank you for your feedback!(feedback)": "Mun gode da ra'ayinku!",
    "View on GitHub(feedback)": "Ku duba a GitHub",
  });
}
