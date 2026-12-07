import { el as base } from "@fumadocs/language/el";
import { extend, type Preset } from "./lib/preset";

/**
 * Greek
 */
export function el(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Όλες οι ετικέτες",
    "Back to Home(blog)": "Επιστροφή στην αρχική",
    "Blog(blog)": "Ιστολόγιο",
    "Copied(blog panel)": "Αντιγράφηκε",
    "Newer post(blog post navigation)": "Νεότερη ανάρτηση",
    "Older post(blog post navigation)": "Παλαιότερη ανάρτηση",
    "Share(blog panel)": "Κοινοποίηση",
    "Table of Contents(blog panel)": "Πίνακας περιεχομένων",
    'Tag "{tag}"(blog tag page)': "Ετικέτα «{tag}»",
    "{count} matching blog posts.(blog tag page)": "{count} σχετικές αναρτήσεις ιστολογίου.",
    "{count} tags in total.(blog tags page)": "{count} ετικέτες συνολικά.",

    // @fumapress/feedback
    "Bad(feedback)": "Κακό",
    "Close(feedback popover)": "Κλείσιμο",
    "Feedback(feedback popover)": "Σχόλια",
    "Good(feedback)": "Καλό",
    "How is this guide?(feedback)": "Πώς σας φαίνεται αυτός ο οδηγός;",
    "Leave your feedback...(feedback)(input placeholder)": "Αφήστε τα σχόλιά σας...",
    "Submit Again(feedback)": "Υποβολή ξανά",
    "Submit(feedback)": "Υποβολή",
    "Thank you for your feedback!(feedback)": "Ευχαριστούμε για τα σχόλιά σας!",
    "View on GitHub(feedback)": "Προβολή στο GitHub",
  });
}
