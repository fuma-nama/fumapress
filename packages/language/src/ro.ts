import { ro as base } from "@fumadocs/language/ro";
import { extend, type Preset } from "./lib/preset";

/**
 * Romanian
 */
export function ro(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Toate etichetele",
    "Back to Home(blog)": "Înapoi la pagina principală",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Copiat",
    "Newer post(blog post navigation)": "Articol mai nou",
    "Older post(blog post navigation)": "Articol mai vechi",
    "Share(blog panel)": "Distribuiți",
    "Table of Contents(blog panel)": "Cuprins",
    'Tag "{tag}"(blog tag page)': "Eticheta „{tag}”",
    "{count} matching blog posts.(blog tag page)": "Articole potrivite: {count}",
    "{count} tags in total.(blog tags page)": "Total etichete: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Slab",
    "Close(feedback popover)": "Închideți",
    "Feedback(feedback popover)": "Feedback",
    "Good(feedback)": "Bun",
    "How is this guide?(feedback)": "Cum vi se pare acest ghid?",
    "Leave your feedback...(feedback)(input placeholder)": "Lăsați un feedback...",
    "Submit Again(feedback)": "Trimiteți din nou",
    "Submit(feedback)": "Trimiteți",
    "Thank you for your feedback!(feedback)": "Vă mulțumim pentru feedback!",
    "View on GitHub(feedback)": "Vedeți pe GitHub",
  });
}
