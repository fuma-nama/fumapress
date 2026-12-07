import { sv as base } from "@fumadocs/language/sv";
import { extend, type Preset } from "./lib/preset";

/**
 * Swedish
 */
export function sv(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Alla taggar",
    "Back to Home(blog)": "Tillbaka till startsidan",
    "Blog(blog)": "Blogg",
    "Copied(blog panel)": "Kopierat",
    "Newer post(blog post navigation)": "Nyare inlägg",
    "Older post(blog post navigation)": "Äldre inlägg",
    "Share(blog panel)": "Dela",
    "Table of Contents(blog panel)": "Innehållsförteckning",
    'Tag "{tag}"(blog tag page)': "Tagg ”{tag}”",
    "{count} matching blog posts.(blog tag page)": "{count} matchande blogginlägg.",
    "{count} tags in total.(blog tags page)": "{count} taggar totalt.",

    // @fumapress/feedback
    "Bad(feedback)": "Dålig",
    "Close(feedback popover)": "Stäng",
    "Feedback(feedback popover)": "Feedback",
    "Good(feedback)": "Bra",
    "How is this guide?(feedback)": "Vad tycker du om den här guiden?",
    "Leave your feedback...(feedback)(input placeholder)": "Lämna din feedback...",
    "Submit Again(feedback)": "Skicka igen",
    "Submit(feedback)": "Skicka",
    "Thank you for your feedback!(feedback)": "Tack för din feedback!",
    "View on GitHub(feedback)": "Visa på GitHub",
  });
}
