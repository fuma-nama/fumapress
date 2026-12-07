import { yo as base } from "@fumadocs/language/yo";
import { extend, type Preset } from "./lib/preset";

/**
 * Yoruba
 */
export function yo(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Gbogbo àmì",
    "Back to Home(blog)": "Ẹ padà sí ojú ìwé àkọ́kọ́",
    "Blog(blog)": "Búlọ́ọ̀gì",
    "Copied(blog panel)": "A ti ṣe ẹ̀dà",
    "Newer post(blog post navigation)": "Àròkọ tuntun",
    "Older post(blog post navigation)": "Àròkọ àtijọ́",
    "Share(blog panel)": "Ẹ pín in",
    "Table of Contents(blog panel)": "Àtòjọ àkóónú",
    'Tag "{tag}"(blog tag page)': 'Àmì "{tag}"',
    "{count} matching blog posts.(blog tag page)": "Àwọn àròkọ tó bá a mu: {count}",
    "{count} tags in total.(blog tags page)": "Àpapọ̀ àmì: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "Kò dára",
    "Close(feedback popover)": "Ẹ pa dé",
    "Feedback(feedback popover)": "Èsì",
    "Good(feedback)": "Ó dára",
    "How is this guide?(feedback)": "Báwo ni ìtọ́sọ́nà yìí ṣe rí?",
    "Leave your feedback...(feedback)(input placeholder)": "Ẹ fi èsì yín sílẹ̀...",
    "Submit Again(feedback)": "Ẹ tún fi ránṣẹ́",
    "Submit(feedback)": "Ẹ fi ránṣẹ́",
    "Thank you for your feedback!(feedback)": "A dúpẹ́ fún èsì yín!",
    "View on GitHub(feedback)": "Ẹ wò ó lórí GitHub",
  });
}
