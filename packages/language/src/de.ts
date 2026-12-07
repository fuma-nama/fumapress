import { de as base } from "@fumadocs/language/de";
import { extend, type Preset } from "./lib/preset";

/**
 * German
 */
export function de(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Alle Tags",
    "Back to Home(blog)": "Zurück zur Startseite",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Kopiert",
    "Newer post(blog post navigation)": "Neuerer Beitrag",
    "Older post(blog post navigation)": "Älterer Beitrag",
    "Share(blog panel)": "Teilen",
    "Table of Contents(blog panel)": "Inhaltsverzeichnis",
    'Tag "{tag}"(blog tag page)': "Tag „{tag}“",
    "{count} matching blog posts.(blog tag page)": "{count} passende Blogbeiträge.",
    "{count} tags in total.(blog tags page)": "{count} Tags insgesamt.",

    // @fumapress/feedback
    "Bad(feedback)": "Schlecht",
    "Close(feedback popover)": "Schließen",
    "Feedback(feedback popover)": "Feedback",
    "Good(feedback)": "Gut",
    "How is this guide?(feedback)": "Wie gefällt Ihnen diese Anleitung?",
    "Leave your feedback...(feedback)(input placeholder)": "Hinterlassen Sie Ihr Feedback...",
    "Submit Again(feedback)": "Erneut senden",
    "Submit(feedback)": "Senden",
    "Thank you for your feedback!(feedback)": "Vielen Dank für Ihr Feedback!",
    "View on GitHub(feedback)": "Auf GitHub ansehen",
  });
}
