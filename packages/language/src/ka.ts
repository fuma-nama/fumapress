import { ka as base } from "@fumadocs/language/ka";
import { extend, type Preset } from "./lib/preset";

/**
 * Georgian
 */
export function ka(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "ყველა თეგი",
    "Back to Home(blog)": "მთავარ გვერდზე დაბრუნება",
    "Blog(blog)": "ბლოგი",
    "Copied(blog panel)": "კოპირებულია",
    "Newer post(blog post navigation)": "უფრო ახალი პოსტი",
    "Older post(blog post navigation)": "უფრო ძველი პოსტი",
    "Share(blog panel)": "გაზიარება",
    "Table of Contents(blog panel)": "სარჩევი",
    'Tag "{tag}"(blog tag page)': "თეგი „{tag}“",
    "{count} matching blog posts.(blog tag page)": "შესაბამისი პოსტები: {count}",
    "{count} tags in total.(blog tags page)": "სულ თეგები: {count}",

    // @fumapress/feedback
    "Bad(feedback)": "ცუდი",
    "Close(feedback popover)": "დახურვა",
    "Feedback(feedback popover)": "გამოხმაურება",
    "Good(feedback)": "კარგი",
    "How is this guide?(feedback)": "როგორია ეს გზამკვლევი?",
    "Leave your feedback...(feedback)(input placeholder)": "დატოვეთ გამოხმაურება...",
    "Submit Again(feedback)": "ხელახლა გაგზავნა",
    "Submit(feedback)": "გაგზავნა",
    "Thank you for your feedback!(feedback)": "გმადლობთ გამოხმაურებისთვის!",
    "View on GitHub(feedback)": "GitHub-ზე ნახვა",
  });
}
