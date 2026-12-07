import { eo as base } from "@fumadocs/language/eo";
import { extend, type Preset } from "./lib/preset";

/**
 * Esperanto
 */
export function eo(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Ĉiuj etikedoj",
    "Back to Home(blog)": "Reen al la ĉefpaĝo",
    "Blog(blog)": "Blogo",
    "Copied(blog panel)": "Kopiita",
    "Newer post(blog post navigation)": "Pli nova afiŝo",
    "Older post(blog post navigation)": "Pli malnova afiŝo",
    "Share(blog panel)": "Kunhavigi",
    "Table of Contents(blog panel)": "Enhavtabelo",
    'Tag "{tag}"(blog tag page)': 'Etikedo "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} kongruaj blogaj afiŝoj.",
    "{count} tags in total.(blog tags page)": "{count} etikedoj entute.",

    // @fumapress/feedback
    "Bad(feedback)": "Malbona",
    "Close(feedback popover)": "Fermi",
    "Feedback(feedback popover)": "Komentoj",
    "Good(feedback)": "Bona",
    "How is this guide?(feedback)": "Kiel vi trovas ĉi tiun gvidilon?",
    "Leave your feedback...(feedback)(input placeholder)": "Lasu viajn komentojn...",
    "Submit Again(feedback)": "Sendi denove",
    "Submit(feedback)": "Sendi",
    "Thank you for your feedback!(feedback)": "Dankon pro viaj komentoj!",
    "View on GitHub(feedback)": "Vidi ĉe GitHub",
  });
}
