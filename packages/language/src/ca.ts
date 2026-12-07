import { ca as base } from "@fumadocs/language/ca";
import { extend, type Preset } from "./lib/preset";

/**
 * Catalan
 */
export function ca(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Totes les etiquetes",
    "Back to Home(blog)": "Torneu a l'inici",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Copiat",
    "Newer post(blog post navigation)": "Entrada més recent",
    "Older post(blog post navigation)": "Entrada més antiga",
    "Share(blog panel)": "Compartiu",
    "Table of Contents(blog panel)": "Taula de continguts",
    'Tag "{tag}"(blog tag page)': "Etiqueta «{tag}»",
    "{count} matching blog posts.(blog tag page)": "{count} entrades del blog coincidents.",
    "{count} tags in total.(blog tags page)": "{count} etiquetes en total.",

    // @fumapress/feedback
    "Bad(feedback)": "Malament",
    "Close(feedback popover)": "Tanqueu",
    "Feedback(feedback popover)": "Comentaris",
    "Good(feedback)": "Bé",
    "How is this guide?(feedback)": "Què us sembla aquesta guia?",
    "Leave your feedback...(feedback)(input placeholder)": "Deixeu els vostres comentaris...",
    "Submit Again(feedback)": "Torneu a enviar",
    "Submit(feedback)": "Envieu",
    "Thank you for your feedback!(feedback)": "Gràcies pels vostres comentaris!",
    "View on GitHub(feedback)": "Vegeu-ho a GitHub",
  });
}
