import { srLatn as base } from "@fumadocs/language/sr-latn";
import { extend, type Preset } from "./lib/preset";

/**
 * Serbian (Latin)
 */
export function srLatn(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Sve oznake",
    "Back to Home(blog)": "Nazad na početnu stranicu",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Kopirano",
    "Newer post(blog post navigation)": "Novija objava",
    "Older post(blog post navigation)": "Starija objava",
    "Share(blog panel)": "Podelite",
    "Table of Contents(blog panel)": "Sadržaj",
    'Tag "{tag}"(blog tag page)': "Oznaka „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Broj odgovarajućih objava: {count}",
    "{count} tags in total.(blog tags page)": "Ukupan broj oznaka: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Loše",
    "Close(feedback popover)": "Zatvorite",
    "Feedback(feedback popover)": "Povratne informacije",
    "Good(feedback)": "Dobro",
    "How is this guide?(feedback)": "Kakav je ovaj vodič?",
    "Leave your feedback...(feedback)(input placeholder)": "Ostavite povratne informacije...",
    "Submit Again(feedback)": "Pošaljite ponovo",
    "Submit(feedback)": "Pošaljite",
    "Thank you for your feedback!(feedback)": "Hvala na povratnim informacijama!",
    "View on GitHub(feedback)": "Pogledajte na platformi GitHub",
  });
}
