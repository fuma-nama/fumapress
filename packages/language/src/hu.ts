import { hu as base } from "@fumadocs/language/hu";
import { extend, type Preset } from "./lib/preset";

/**
 * Hungarian
 */
export function hu(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Összes címke",
    "Back to Home(blog)": "Vissza a főoldalra",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Másolva",
    "Newer post(blog post navigation)": "Újabb bejegyzés",
    "Older post(blog post navigation)": "Régebbi bejegyzés",
    "Share(blog panel)": "Megosztás",
    "Table of Contents(blog panel)": "Tartalomjegyzék",
    'Tag "{tag}"(blog tag page)': "„{tag}” címke",
    "{count} matching blog posts.(blog tag page)": "{count} egyező blogbejegyzés.",
    "{count} tags in total.(blog tags page)": "Összesen {count} címke.",

    // @fumapress/feedback
    "Bad(feedback)": "Rossz",
    "Close(feedback popover)": "Bezárás",
    "Feedback(feedback popover)": "Visszajelzés",
    "Good(feedback)": "Jó",
    "How is this guide?(feedback)": "Milyen ez az útmutató?",
    "Leave your feedback...(feedback)(input placeholder)": "Írja meg visszajelzését...",
    "Submit Again(feedback)": "Újraküldés",
    "Submit(feedback)": "Küldés",
    "Thank you for your feedback!(feedback)": "Köszönjük a visszajelzését!",
    "View on GitHub(feedback)": "Megtekintés a GitHubon",
  });
}
