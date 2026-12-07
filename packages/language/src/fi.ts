import { fi as base } from "@fumadocs/language/fi";
import { extend, type Preset } from "./lib/preset";

/**
 * Finnish
 */
export function fi(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Kaikki tunnisteet",
    "Back to Home(blog)": "Takaisin etusivulle",
    "Blog(blog)": "Blogi",
    "Copied(blog panel)": "Kopioitu",
    "Newer post(blog post navigation)": "Uudempi julkaisu",
    "Older post(blog post navigation)": "Vanhempi julkaisu",
    "Share(blog panel)": "Jakakaa",
    "Table of Contents(blog panel)": "Sisällysluettelo",
    'Tag "{tag}"(blog tag page)': "Tunniste ”{tag}”",
    "{count} matching blog posts.(blog tag page)": "Vastaavia blogijulkaisuja: {count}",
    "{count} tags in total.(blog tags page)": "Tunnisteita yhteensä: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Huono",
    "Close(feedback popover)": "Sulkekaa",
    "Feedback(feedback popover)": "Palaute",
    "Good(feedback)": "Hyvä",
    "How is this guide?(feedback)": "Millainen tämä opas on?",
    "Leave your feedback...(feedback)(input placeholder)": "Jättäkää palautetta...",
    "Submit Again(feedback)": "Lähettäkää uudelleen",
    "Submit(feedback)": "Lähettäkää",
    "Thank you for your feedback!(feedback)": "Kiitos palautteestanne!",
    "View on GitHub(feedback)": "Katsokaa GitHubissa",
  });
}
