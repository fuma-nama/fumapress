import { ga as base } from "@fumadocs/language/ga";
import { extend, type Preset } from "./lib/preset";

/**
 * Irish
 */
export function ga(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Na clibeanna go léir",
    "Back to Home(blog)": "Ar ais go dtí an leathanach baile",
    "Blog(blog)": "Blag",
    "Copied(blog panel)": "Cóipeáilte",
    "Newer post(blog post navigation)": "Post níos nuaí",
    "Older post(blog post navigation)": "Post níos sine",
    "Share(blog panel)": "Comhroinn",
    "Table of Contents(blog panel)": "Clár ábhair",
    'Tag "{tag}"(blog tag page)': 'Clib "{tag}"',
    "{count} matching blog posts.(blog tag page)": "Postálacha blag comhoiriúnacha: {count}",
    "{count} tags in total.(blog tags page)": "Clibeanna san iomlán: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Go dona",
    "Close(feedback popover)": "Dún",
    "Feedback(feedback popover)": "Aiseolas",
    "Good(feedback)": "Go maith",
    "How is this guide?(feedback)": "Conas atá an treoir seo?",
    "Leave your feedback...(feedback)(input placeholder)": "Fág d'aiseolas...",
    "Submit Again(feedback)": "Seol arís",
    "Submit(feedback)": "Seol",
    "Thank you for your feedback!(feedback)": "Go raibh maith agat as d'aiseolas!",
    "View on GitHub(feedback)": "Féach ar GitHub",
  });
}
