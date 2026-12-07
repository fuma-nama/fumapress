import { nb as base } from "@fumadocs/language/nb";
import { extend, type Preset } from "./lib/preset";

/**
 * Norwegian Bokmål
 */
export function nb(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Alle emneknagger",
    "Back to Home(blog)": "Tilbake til forsiden",
    "Blog(blog)": "Blogg",
    "Copied(blog panel)": "Kopiert",
    "Newer post(blog post navigation)": "Nyere innlegg",
    "Older post(blog post navigation)": "Eldre innlegg",
    "Share(blog panel)": "Del",
    "Table of Contents(blog panel)": "Innholdsfortegnelse",
    'Tag "{tag}"(blog tag page)': "Emneknagg «{tag}»",
    "{count} matching blog posts.(blog tag page)": "{count} samsvarende blogginnlegg.",
    "{count} tags in total.(blog tags page)": "{count} emneknagger totalt.",

    // @fumapress/feedback
    "Bad(feedback)": "Dårlig",
    "Close(feedback popover)": "Lukk",
    "Feedback(feedback popover)": "Tilbakemelding",
    "Good(feedback)": "Bra",
    "How is this guide?(feedback)": "Hva synes du om denne veiledningen?",
    "Leave your feedback...(feedback)(input placeholder)": "Gi tilbakemelding...",
    "Submit Again(feedback)": "Send inn på nytt",
    "Submit(feedback)": "Send inn",
    "Thank you for your feedback!(feedback)": "Takk for tilbakemeldingen!",
    "View on GitHub(feedback)": "Vis på GitHub",
  });
}
