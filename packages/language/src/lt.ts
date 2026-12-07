import { lt as base } from "@fumadocs/language/lt";
import { extend, type Preset } from "./lib/preset";

/**
 * Lithuanian
 */
export function lt(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Visos žymos",
    "Back to Home(blog)": "Grįžti į pradžią",
    "Blog(blog)": "Tinklaraštis",
    "Copied(blog panel)": "Nukopijuota",
    "Newer post(blog post navigation)": "Naujesnis įrašas",
    "Older post(blog post navigation)": "Senesnis įrašas",
    "Share(blog panel)": "Bendrinti",
    "Table of Contents(blog panel)": "Turinys",
    'Tag "{tag}"(blog tag page)': "Žyma „{tag}“",
    "{count} matching blog posts.(blog tag page)": "Atitinkančių įrašų: {count}",
    "{count} tags in total.(blog tags page)": "Iš viso žymų: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Blogai",
    "Close(feedback popover)": "Uždaryti",
    "Feedback(feedback popover)": "Atsiliepimas",
    "Good(feedback)": "Gerai",
    "How is this guide?(feedback)": "Kaip vertinate šį vadovą?",
    "Leave your feedback...(feedback)(input placeholder)": "Palikite atsiliepimą...",
    "Submit Again(feedback)": "Pateikti dar kartą",
    "Submit(feedback)": "Pateikti",
    "Thank you for your feedback!(feedback)": "Ačiū už atsiliepimą!",
    "View on GitHub(feedback)": "Žiūrėti GitHub",
  });
}
