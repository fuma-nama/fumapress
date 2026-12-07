import { fr as base } from "@fumadocs/language/fr";
import { extend, type Preset } from "./lib/preset";

/**
 * French
 */
export function fr(): Preset<typeof base> {
  return extend(base(), {
    // @fumapress/blog
    "All Tags(blog tags page)": "Toutes les étiquettes",
    "Back to Home(blog)": "Retour à l’accueil",
    "Blog(blog)": "Blog",
    "Copied(blog panel)": "Copié",
    "Newer post(blog post navigation)": "Article plus récent",
    "Older post(blog post navigation)": "Article plus ancien",
    "Share(blog panel)": "Partager",
    "Table of Contents(blog panel)": "Table des matières",
    'Tag "{tag}"(blog tag page)': "Étiquette « {tag} »",
    "{count} matching blog posts.(blog tag page)": "{count} articles de blog correspondants.",
    "{count} tags in total.(blog tags page)": "{count} étiquettes au total.",

    // @fumapress/feedback
    "Bad(feedback)": "Mauvais",
    "Close(feedback popover)": "Fermer",
    "Feedback(feedback popover)": "Avis",
    "Good(feedback)": "Bon",
    "How is this guide?(feedback)": "Que pensez-vous de ce guide ?",
    "Leave your feedback...(feedback)(input placeholder)": "Laissez votre avis...",
    "Submit Again(feedback)": "Envoyer à nouveau",
    "Submit(feedback)": "Envoyer",
    "Thank you for your feedback!(feedback)": "Merci pour votre avis !",
    "View on GitHub(feedback)": "Voir sur GitHub",
  });
}
