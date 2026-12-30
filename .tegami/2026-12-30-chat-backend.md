---
packages:
  "npm:@fumapress/ai": minor
---

### Answer the AI chat with your own backend

- Pass `chat` instead of `model` to `aiPlugin()`. It receives the pages of your site as `source`, and returns a route handler.
- Use the [AI chat of Factory Cloud](https://factory.fumadocs.dev/docs/ai-chat), which includes a model, with `chat: factory.chat`.
