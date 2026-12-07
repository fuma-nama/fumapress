import { he as base } from "@fumadocs/language/he";
import { extend, type Preset } from "./lib/preset";

/**
 * Hebrew
 */
export function he(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "כל התגיות",
    "Back to Home(blog)": "חזרה לדף הבית",
    "Blog(blog)": "בלוג",
    "Copied(blog panel)": "הועתק",
    "Newer post(blog post navigation)": "פוסט חדש יותר",
    "Older post(blog post navigation)": "פוסט ישן יותר",
    "Share(blog panel)": "שיתוף",
    "Table of Contents(blog panel)": "תוכן עניינים",
    'Tag "{tag}"(blog tag page)': 'תגית "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count} פוסטים תואמים בבלוג.",
    "{count} tags in total.(blog tags page)": "{count} תגיות בסך הכול.",

    // @fumapress/feedback
    "Bad(feedback)": "גרוע",
    "Close(feedback popover)": "סגירה",
    "Feedback(feedback popover)": "משוב",
    "Good(feedback)": "טוב",
    "How is this guide?(feedback)": "מה דעתכם על המדריך הזה?",
    "Leave your feedback...(feedback)(input placeholder)": "השאירו משוב...",
    "Submit Again(feedback)": "שליחה חוזרת",
    "Submit(feedback)": "שליחה",
    "Thank you for your feedback!(feedback)": "תודה על המשוב!",
    "View on GitHub(feedback)": "צפייה ב-GitHub",
  });
}
