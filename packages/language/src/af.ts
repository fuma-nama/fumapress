import { af as base } from "@fumadocs/language/af";
import { extend, type Preset } from "./lib/preset";

/**
 * Afrikaans
 */
export function af(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Alle etikette",
    "Back to Home(blog)": "Terug na Tuisblad",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Gekopieer",
    "Newer post(blog post navigation)": "Nuwer plasing",
    "Older post(blog post navigation)": "Ouer plasing",
    "Share(blog panel)": "Deel",
    "Table of Contents(blog panel)": "Inhoudsopgawe",
    'Tag "{tag}"(blog tag page)': 'Etiket "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} passende blogplasings.",
    "{count} tags in total.(blog tags page)": "{count} etikette in totaal.",

    // @fumapress/feedback
    "Bad(feedback)": "Sleg",
    "Close(feedback popover)": "Sluit",
    "Feedback(feedback popover)": "Terugvoer",
    "Good(feedback)": "Goed",
    "How is this guide?(feedback)": "Hoe is hierdie gids?",
    "Leave your feedback...(feedback)(input placeholder)": "Lewer u terugvoer...",
    "Submit Again(feedback)": "Dien weer in",
    "Submit(feedback)": "Dien in",
    "Thank you for your feedback!(feedback)": "Dankie vir u terugvoer!",
    "View on GitHub(feedback)": "Bekyk op GitHub",
  });
}
