import { my as base } from "@fumadocs/language/my";
import { extend, type Preset } from "./lib/preset";

/**
 * Burmese
 */
export function my(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "တဂ်အားလုံး",
    "Back to Home(blog)": "ပင်မစာမျက်နှာသို့ ပြန်သွားပါ",
    "Blog(blog)": "ဘလော့ဂ်",
    "Copied(blog panel)": "ကူးယူပြီးပါပြီ",
    "Newer post(blog post navigation)": "ပိုသစ်သော ပို့စ်",
    "Older post(blog post navigation)": "ပိုဟောင်းသော ပို့စ်",
    "Share(blog panel)": "မျှဝေပါ",
    "Table of Contents(blog panel)": "မာတိကာ",
    'Tag "{tag}"(blog tag page)': '"{tag}" တဂ်',
    "{count} matching blog posts.(blog tag page)": "ကိုက်ညီသော ဘလော့ဂ်ပို့စ် {count} ခု",
    "{count} tags in total.(blog tags page)": "တဂ် စုစုပေါင်း {count} ခု",

    // @fumapress/feedback
    "Bad(feedback)": "မကောင်းပါ",
    "Close(feedback popover)": "ပိတ်ပါ",
    "Feedback(feedback popover)": "အကြံပြုချက်",
    "Good(feedback)": "ကောင်းပါသည်",
    "How is this guide?(feedback)": "ဤလမ်းညွှန်ကို မည်သို့ထင်ပါသလဲ။",
    "Leave your feedback...(feedback)(input placeholder)": "သင့်အကြံပြုချက်ကို ရေးပါ...",
    "Submit Again(feedback)": "ထပ်မံ တင်သွင်းပါ",
    "Submit(feedback)": "တင်သွင်းပါ",
    "Thank you for your feedback!(feedback)": "အကြံပြုချက်အတွက် ကျေးဇူးတင်ပါသည်။",
    "View on GitHub(feedback)": "GitHub တွင် ကြည့်ပါ",
  });
}
