# Configure features

These work already, so don't build them: search, `llms.txt` and a Markdown version of each page, the sitemap, `robots.txt`, RSS, Open Graph images, and links to edit a page when `site.git` is set. To change or remove one, see {docs}/plugins.md

## Plugins

A feature is a plugin in `.plugins()` of `press.config.tsx`, without routes or components to write. Add what the site needs, not everything:

| Feature                                         | Package               | Docs                              |
| ----------------------------------------------- | --------------------- | --------------------------------- |
| AI chat, or an MCP server                       | `@fumapress/ai`       | {docs}/plugins/ai.md              |
| API reference from OpenAPI, AsyncAPI or GraphQL | See its docs          | {docs}/plugins/api-docs.md        |
| Blog                                            | `@fumapress/blog`     | {docs}/plugins/blog.md            |
| Changelog from the release notes of Tegami      | `@fumapress/tegami`   | {docs}/plugins/changelog.md       |
| Feedback on pages                               | `@fumapress/feedback` | {docs}/plugins/feedback.md        |
| Broken links fail the build                     | None                  | {docs}/plugins/link-validation.md |

Ask the user before you add one that needs an account or an API key, like the AI chat.

For several languages, see {docs}/internationalization.md. Every other page is listed in https://press.fumadocs.dev/llms.txt

## Type Tables and Twoslash

`<auto-type-table>` generates the table of a TypeScript type, and Twoslash type-checks code samples and shows their types on hover. The facts about the project below say if they are set up.
