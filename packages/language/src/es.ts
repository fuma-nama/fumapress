import { es as base } from "@fumadocs/language/es";
import { extend, type Preset } from "./lib/preset";

/**
 * Spanish
 */
export function es(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Todas las etiquetas",
    "Back to Home(blog)": "Volver al inicio",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Copiado",
    "Newer post(blog post navigation)": "Entrada más reciente",
    "Older post(blog post navigation)": "Entrada anterior",
    "Share(blog panel)": "Compartir",
    "Table of Contents(blog panel)": "Tabla de contenidos",
    'Tag "{tag}"(blog tag page)': 'Etiqueta "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} entradas del blog coincidentes.",
    "{count} tags in total.(blog tags page)": "{count} etiquetas en total.",

    // @fumapress/feedback
    "Bad(feedback)": "Mala",
    "Close(feedback popover)": "Cerrar",
    "Feedback(feedback popover)": "Comentarios",
    "Good(feedback)": "Buena",
    "How is this guide?(feedback)": "¿Qué le parece esta guía?",
    "Leave your feedback...(feedback)(input placeholder)": "Deje sus comentarios...",
    "Submit Again(feedback)": "Enviar de nuevo",
    "Submit(feedback)": "Enviar",
    "Thank you for your feedback!(feedback)": "¡Gracias por sus comentarios!",
    "View on GitHub(feedback)": "Ver en GitHub",
  });
}
