import { pt as base } from "@fumadocs/language/pt";
import { extend, type Preset } from "./lib/preset";

/**
 * Portuguese
 */
export function pt(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Todas as etiquetas",
    "Back to Home(blog)": "Voltar à página inicial",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Copiado",
    "Newer post(blog post navigation)": "Publicação mais recente",
    "Older post(blog post navigation)": "Publicação mais antiga",
    "Share(blog panel)": "Compartilhar",
    "Table of Contents(blog panel)": "Índice",
    'Tag "{tag}"(blog tag page)': 'Etiqueta "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} publicações do blog correspondentes.",
    "{count} tags in total.(blog tags page)": "{count} etiquetas no total.",

    // @fumapress/feedback
    "Bad(feedback)": "Ruim",
    "Close(feedback popover)": "Fechar",
    "Feedback(feedback popover)": "Feedback",
    "Good(feedback)": "Bom",
    "How is this guide?(feedback)": "O que achou deste guia?",
    "Leave your feedback...(feedback)(input placeholder)": "Deixe seu feedback...",
    "Submit Again(feedback)": "Enviar novamente",
    "Submit(feedback)": "Enviar",
    "Thank you for your feedback!(feedback)": "Obrigado pelo seu feedback!",
    "View on GitHub(feedback)": "Ver no GitHub",
  });
}
