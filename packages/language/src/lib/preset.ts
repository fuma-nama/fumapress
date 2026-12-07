import type { TranslationPreset } from "fumadocs-core/i18n";
import type { Translations as BlogTranslations } from "@fumapress/blog/i18n";
import type { Translations as FeedbackTranslations } from "@fumapress/feedback/i18n";

type Translations = BlogTranslations & FeedbackTranslations;

/** a preset of `@fumadocs/language` with the UI strings of Fumapress */
export type Preset<Base extends () => TranslationPreset> =
  ReturnType<Base> extends TranslationPreset<infer Keys>
    ? TranslationPreset<Keys | keyof Translations>
    : never;

export function extend(base: TranslationPreset, translations: Translations): TranslationPreset {
  return { name: base.name, value: { ...base.value, ...translations } };
}
