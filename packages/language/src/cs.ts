import { cs as base } from "@fumadocs/language/cs";
import { extend, type Preset } from "./lib/preset";

/**
 * Czech
 */
export function cs(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Všechny štítky",
    "Back to Home(blog)": "Zpět na úvodní stránku",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Zkopírováno",
    "Newer post(blog post navigation)": "Novější příspěvek",
    "Older post(blog post navigation)": "Starší příspěvek",
    "Share(blog panel)": "Sdílet",
    "Table of Contents(blog panel)": "Obsah",
    'Tag "{tag}"(blog tag page)': "Štítek „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Počet odpovídajících příspěvků: {count}",
    "{count} tags in total.(blog tags page)": "Celkový počet štítků: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Špatný",
    "Close(feedback popover)": "Zavřít",
    "Feedback(feedback popover)": "Zpětná vazba",
    "Good(feedback)": "Dobrý",
    "How is this guide?(feedback)": "Jak se vám líbí tento návod?",
    "Leave your feedback...(feedback)(input placeholder)": "Napište svou zpětnou vazbu...",
    "Submit Again(feedback)": "Odeslat znovu",
    "Submit(feedback)": "Odeslat",
    "Thank you for your feedback!(feedback)": "Děkujeme za vaši zpětnou vazbu!",
    "View on GitHub(feedback)": "Zobrazit na GitHubu",
  });
}
