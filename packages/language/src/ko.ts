import { ko as base } from "@fumadocs/language/ko";
import { extend, type Preset } from "./lib/preset";

/**
 * Korean
 */
export function ko(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "모든 태그",
    "Back to Home(blog)": "홈으로 돌아가기",
    "Blog(blog)": "블로그",
    "Copied(blog panel)": "복사됨",
    "Newer post(blog post navigation)": "다음 글",
    "Older post(blog post navigation)": "이전 글",
    "Share(blog panel)": "공유",
    "Table of Contents(blog panel)": "목차",
    'Tag "{tag}"(blog tag page)': '"{tag}" 태그',
    "{count} matching blog posts.(blog tag page)": "일치하는 블로그 글 {count}개",
    "{count} tags in total.(blog tags page)": "태그 총 {count}개",

    // @fumapress/feedback
    "Bad(feedback)": "별로예요",
    "Close(feedback popover)": "닫기",
    "Feedback(feedback popover)": "피드백",
    "Good(feedback)": "좋아요",
    "How is this guide?(feedback)": "이 가이드는 어떠셨나요?",
    "Leave your feedback...(feedback)(input placeholder)": "피드백을 남겨 주세요...",
    "Submit Again(feedback)": "다시 제출",
    "Submit(feedback)": "제출",
    "Thank you for your feedback!(feedback)": "피드백을 보내 주셔서 감사합니다!",
    "View on GitHub(feedback)": "GitHub에서 보기",
  });
}
