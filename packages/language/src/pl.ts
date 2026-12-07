import { pl as base } from "@fumadocs/language/pl";
import { extend, type Preset } from "./lib/preset";

/**
 * Polish
 */
export function pl(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Wszystkie tagi",
    "Back to Home(blog)": "Powrót do strony głównej",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Skopiowano",
    "Newer post(blog post navigation)": "Nowszy wpis",
    "Older post(blog post navigation)": "Starszy wpis",
    "Share(blog panel)": "Udostępnij",
    "Table of Contents(blog panel)": "Spis treści",
    'Tag "{tag}"(blog tag page)': "Tag „{tag}”",
    "{count} matching blog posts.(blog tag page)": "Liczba pasujących wpisów: {count}",
    "{count} tags in total.(blog tags page)": "Łączna liczba tagów: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Słaby",
    "Close(feedback popover)": "Zamknij",
    "Feedback(feedback popover)": "Opinia",
    "Good(feedback)": "Dobry",
    "How is this guide?(feedback)": "Jak oceniają Państwo ten przewodnik?",
    "Leave your feedback...(feedback)(input placeholder)": "Prosimy podzielić się opinią...",
    "Submit Again(feedback)": "Wyślij ponownie",
    "Submit(feedback)": "Wyślij",
    "Thank you for your feedback!(feedback)": "Dziękujemy za opinię!",
    "View on GitHub(feedback)": "Zobacz w GitHub",
  });
}
