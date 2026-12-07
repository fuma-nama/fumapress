import { it as base } from "@fumadocs/language/it";
import { extend, type Preset } from "./lib/preset";

/**
 * Italian
 */
export function it(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Tutti i tag",
    "Back to Home(blog)": "Tornare alla pagina iniziale",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Copiato",
    "Newer post(blog post navigation)": "Articolo più recente",
    "Older post(blog post navigation)": "Articolo meno recente",
    "Share(blog panel)": "Condividere",
    "Table of Contents(blog panel)": "Indice",
    'Tag "{tag}"(blog tag page)': 'Tag "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} articoli del blog corrispondenti.",
    "{count} tags in total.(blog tags page)": "{count} tag in totale.",

    // @fumapress/feedback
    "Bad(feedback)": "Scarsa",
    "Close(feedback popover)": "Chiudere",
    "Feedback(feedback popover)": "Feedback",
    "Good(feedback)": "Buona",
    "How is this guide?(feedback)": "Com'è questa guida?",
    "Leave your feedback...(feedback)(input placeholder)": "Lasciare un feedback...",
    "Submit Again(feedback)": "Inviare di nuovo",
    "Submit(feedback)": "Inviare",
    "Thank you for your feedback!(feedback)": "Grazie per il feedback!",
    "View on GitHub(feedback)": "Visualizzare su GitHub",
  });
}
