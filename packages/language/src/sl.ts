import { sl as base } from "@fumadocs/language/sl";
import { extend, type Preset } from "./lib/preset";

/**
 * Slovenian
 */
export function sl(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Vse oznake",
    "Back to Home(blog)": "Nazaj na domačo stran",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Kopirano",
    "Newer post(blog post navigation)": "Novejša objava",
    "Older post(blog post navigation)": "Starejša objava",
    "Share(blog panel)": "Delite",
    "Table of Contents(blog panel)": "Kazalo vsebine",
    'Tag "{tag}"(blog tag page)': "Oznaka »{tag}«",
    "{count} matching blog posts.(blog tag page)": "Število ujemajočih se objav: {count}",
    "{count} tags in total.(blog tags page)": "Skupno število oznak: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Slabo",
    "Close(feedback popover)": "Zaprite",
    "Feedback(feedback popover)": "Povratne informacije",
    "Good(feedback)": "Dobro",
    "How is this guide?(feedback)": "Kakšen se vam zdi ta vodnik?",
    "Leave your feedback...(feedback)(input placeholder)": "Napišite povratne informacije...",
    "Submit Again(feedback)": "Pošljite znova",
    "Submit(feedback)": "Pošljite",
    "Thank you for your feedback!(feedback)": "Hvala za povratne informacije!",
    "View on GitHub(feedback)": "Oglejte si na GitHubu",
  });
}
