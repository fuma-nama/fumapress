import { eu as base } from "@fumadocs/language/eu";
import { extend, type Preset } from "./lib/preset";

/**
 * Basque
 */
export function eu(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Etiketa guztiak",
    "Back to Home(blog)": "Itzuli hasierara",
    "Blog(blog)": "Bloga",
    "Copied(blog panel)": "Kopiatuta",
    "Newer post(blog post navigation)": "Argitalpen berriagoa",
    "Older post(blog post navigation)": "Argitalpen zaharragoa",
    "Share(blog panel)": "Partekatu",
    "Table of Contents(blog panel)": "Aurkibidea",
    'Tag "{tag}"(blog tag page)': '"{tag}" etiketa',
    "{count} matching blog posts.(blog tag page)": "Bat datozen blogeko argitalpenak: {count}",
    "{count} tags in total.(blog tags page)": "Etiketak guztira: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Txarra",
    "Close(feedback popover)": "Itxi",
    "Feedback(feedback popover)": "Iritzia",
    "Good(feedback)": "Ona",
    "How is this guide?(feedback)": "Zer iruditzen zaizu gida hau?",
    "Leave your feedback...(feedback)(input placeholder)": "Utzi zure iritzia...",
    "Submit Again(feedback)": "Bidali berriro",
    "Submit(feedback)": "Bidali",
    "Thank you for your feedback!(feedback)": "Eskerrik asko zure iritziagatik!",
    "View on GitHub(feedback)": "Ikusi GitHub-en",
  });
}
