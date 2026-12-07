import { ta as base } from "@fumadocs/language/ta";
import { extend, type Preset } from "./lib/preset";

/**
 * Tamil
 */
export function ta(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "அனைத்துக் குறிச்சொற்களும்",
    "Back to Home(blog)": "முகப்புக்குத் திரும்புங்கள்",
    "Blog(blog)": "வலைப்பதிவு",
    "Copied(blog panel)": "நகலெடுக்கப்பட்டது",
    "Newer post(blog post navigation)": "புதிய பதிவு",
    "Older post(blog post navigation)": "பழைய பதிவு",
    "Share(blog panel)": "பகிருங்கள்",
    "Table of Contents(blog panel)": "பொருளடக்கம்",
    'Tag "{tag}"(blog tag page)': 'குறிச்சொல் "{tag}"',
    "{count} matching blog posts.(blog tag page)": "பொருந்தும் பதிவுகள்: {count}",
    "{count} tags in total.(blog tags page)": "மொத்தக் குறிச்சொற்கள்: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "மோசம்",
    "Close(feedback popover)": "மூடுங்கள்",
    "Feedback(feedback popover)": "கருத்து",
    "Good(feedback)": "நன்று",
    "How is this guide?(feedback)": "இந்த வழிகாட்டி எப்படி உள்ளது?",
    "Leave your feedback...(feedback)(input placeholder)": "உங்கள் கருத்தைத் தெரிவியுங்கள்...",
    "Submit Again(feedback)": "மீண்டும் சமர்ப்பியுங்கள்",
    "Submit(feedback)": "சமர்ப்பியுங்கள்",
    "Thank you for your feedback!(feedback)": "உங்கள் கருத்துக்கு நன்றி!",
    "View on GitHub(feedback)": "GitHub-இல் பாருங்கள்",
  });
}
