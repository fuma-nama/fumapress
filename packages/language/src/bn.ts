import { bn as base } from "@fumadocs/language/bn";
import { extend, type Preset } from "./lib/preset";

/**
 * Bangla
 */
export function bn(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "সব ট্যাগ",
    "Back to Home(blog)": "হোমে ফিরে যান",
    "Blog(blog)": "ব্লগ",
    "Copied(blog panel)": "কপি করা হয়েছে",
    "Newer post(blog post navigation)": "নতুন পোস্ট",
    "Older post(blog post navigation)": "পুরোনো পোস্ট",
    "Share(blog panel)": "শেয়ার করুন",
    "Table of Contents(blog panel)": "সূচিপত্র",
    'Tag "{tag}"(blog tag page)': 'ট্যাগ "{tag}"',
    "{count} matching blog posts.(blog tag page)": "{count}টি মিলে যাওয়া ব্লগ পোস্ট।",
    "{count} tags in total.(blog tags page)": "মোট {count}টি ট্যাগ।",

    // @fumapress/feedback
    "Bad(feedback)": "খারাপ",
    "Close(feedback popover)": "বন্ধ করুন",
    "Feedback(feedback popover)": "মতামত",
    "Good(feedback)": "ভালো",
    "How is this guide?(feedback)": "এই গাইডটি কেমন?",
    "Leave your feedback...(feedback)(input placeholder)": "আপনার মতামত দিন...",
    "Submit Again(feedback)": "আবার জমা দিন",
    "Submit(feedback)": "জমা দিন",
    "Thank you for your feedback!(feedback)": "আপনার মতামতের জন্য ধন্যবাদ!",
    "View on GitHub(feedback)": "GitHub-এ দেখুন",
  });
}
