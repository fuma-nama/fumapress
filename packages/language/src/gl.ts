import { gl as base } from "@fumadocs/language/gl";
import { extend, type Preset } from "./lib/preset";

/**
 * Galician
 */
export function gl(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Todas as etiquetas",
    "Back to Home(blog)": "Volver ao inicio",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Copiado",
    "Newer post(blog post navigation)": "Publicación máis recente",
    "Older post(blog post navigation)": "Publicación máis antiga",
    "Share(blog panel)": "Compartir",
    "Table of Contents(blog panel)": "Índice de contidos",
    'Tag "{tag}"(blog tag page)': 'Etiqueta "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} publicacións do blog coincidentes.",
    "{count} tags in total.(blog tags page)": "{count} etiquetas en total.",

    // @fumapress/feedback
    "Bad(feedback)": "Mala",
    "Close(feedback popover)": "Pechar",
    "Feedback(feedback popover)": "Comentarios",
    "Good(feedback)": "Boa",
    "How is this guide?(feedback)": "Que lle parece esta guía?",
    "Leave your feedback...(feedback)(input placeholder)": "Deixe os seus comentarios...",
    "Submit Again(feedback)": "Enviar de novo",
    "Submit(feedback)": "Enviar",
    "Thank you for your feedback!(feedback)": "Grazas polos seus comentarios!",
    "View on GitHub(feedback)": "Ver en GitHub",
  });
}
