import { nn as base } from "@fumadocs/language/nn";
import { extend, type Preset } from "./lib/preset";

/**
 * Norwegian Nynorsk
 */
export function nn(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Alle emneknaggar",
    "Back to Home(blog)": "Tilbake til framsida",
    "Blog(blog)": "Blogg",
    "Copied(blog panel)": "Kopiert",
    "Newer post(blog post navigation)": "Nyare innlegg",
    "Older post(blog post navigation)": "Eldre innlegg",
    "Share(blog panel)": "Del",
    "Table of Contents(blog panel)": "Innhaldsliste",
    'Tag "{tag}"(blog tag page)': "Emneknagg «{tag}»",
    "{count} matching blog posts.(blog tag page)": "{count} samsvarande blogginnlegg.",
    "{count} tags in total.(blog tags page)": "{count} emneknaggar totalt.",

    // @fumapress/feedback
    "Bad(feedback)": "Dårleg",
    "Close(feedback popover)": "Lukk",
    "Feedback(feedback popover)": "Tilbakemelding",
    "Good(feedback)": "Bra",
    "How is this guide?(feedback)": "Kva synest du om denne rettleiinga?",
    "Leave your feedback...(feedback)(input placeholder)": "Gi tilbakemelding...",
    "Submit Again(feedback)": "Send inn på nytt",
    "Submit(feedback)": "Send inn",
    "Thank you for your feedback!(feedback)": "Takk for tilbakemeldinga!",
    "View on GitHub(feedback)": "Vis på GitHub",
  });
}
