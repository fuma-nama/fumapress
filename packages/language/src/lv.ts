import { lv as base } from "@fumadocs/language/lv";
import { extend, type Preset } from "./lib/preset";

/**
 * Latvian
 */
export function lv(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Visi tagi",
    "Back to Home(blog)": "Atgriezties sākumlapā",
    "Blog(blog)": "Emuārs",
    "Copied(blog panel)": "Nokopēts",
    "Newer post(blog post navigation)": "Jaunāks ieraksts",
    "Older post(blog post navigation)": "Vecāks ieraksts",
    "Share(blog panel)": "Kopīgot",
    "Table of Contents(blog panel)": "Satura rādītājs",
    'Tag "{tag}"(blog tag page)': "Tags “{tag}”",
    "{count} matching blog posts.(blog tag page)": "Atbilstošie ieraksti: {count}",
    "{count} tags in total.(blog tags page)": "Kopā tagu: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Slikti",
    "Close(feedback popover)": "Aizvērt",
    "Feedback(feedback popover)": "Atsauksmes",
    "Good(feedback)": "Labi",
    "How is this guide?(feedback)": "Kā jums patīk šī rokasgrāmata?",
    "Leave your feedback...(feedback)(input placeholder)": "Atstājiet savas atsauksmes...",
    "Submit Again(feedback)": "Iesniegt vēlreiz",
    "Submit(feedback)": "Iesniegt",
    "Thank you for your feedback!(feedback)": "Paldies par atsauksmēm!",
    "View on GitHub(feedback)": "Skatīt GitHub",
  });
}
