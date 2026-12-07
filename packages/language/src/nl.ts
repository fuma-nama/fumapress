import { nl as base } from "@fumadocs/language/nl";
import { extend, type Preset } from "./lib/preset";

/**
 * Dutch
 */
export function nl(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Alle tags",
    "Back to Home(blog)": "Terug naar de startpagina",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Gekopieerd",
    "Newer post(blog post navigation)": "Nieuwer bericht",
    "Older post(blog post navigation)": "Ouder bericht",
    "Share(blog panel)": "Delen",
    "Table of Contents(blog panel)": "Inhoudsopgave",
    'Tag "{tag}"(blog tag page)': 'Tag "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} overeenkomende blogberichten.",
    "{count} tags in total.(blog tags page)": "{count} tags in totaal.",

    // @fumapress/feedback
    "Bad(feedback)": "Slecht",
    "Close(feedback popover)": "Sluiten",
    "Feedback(feedback popover)": "Feedback",
    "Good(feedback)": "Goed",
    "How is this guide?(feedback)": "Hoe vindt u deze handleiding?",
    "Leave your feedback...(feedback)(input placeholder)": "Laat uw feedback achter...",
    "Submit Again(feedback)": "Opnieuw verzenden",
    "Submit(feedback)": "Verzenden",
    "Thank you for your feedback!(feedback)": "Bedankt voor uw feedback!",
    "View on GitHub(feedback)": "Bekijken op GitHub",
  });
}
