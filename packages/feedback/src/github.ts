import githubAppJwt from "universal-github-app-jwt";
import type { AppShape, Plugin } from "@fumapress/core";
import type { ActionResponse } from "@/components/feedback/schema";
import { feedbackPlugin, type FeedbackPluginOptions, type FeedbackTypes } from ".";

export interface GitHubFeedbackPluginOptions extends Pick<FeedbackPluginOptions, "beforeRequest"> {
  /** info for the repository to store feedbacks */
  storage: {
    owner: string;
    repo: string;
    /** discussion category */
    category: string;
  };

  appId: string;
  privateKey: string;
}

interface RepositoryInfo {
  id: string;
  discussionCategories: {
    nodes: {
      id: string;
      name: string;
    }[];
  };
}

export function githubFeedbackPlugin<C extends AppShape = AppShape>(
  options: GitHubFeedbackPluginOptions,
): Plugin<C, FeedbackTypes> {
  const { owner, repo, category: FeedbackCategory } = options.storage;
  /** the token of the app's installation on the storage repository, valid for an hour */
  let installation: { token: string; expiresAt: number } | undefined;

  async function getToken(): Promise<string> {
    if (installation && installation.expiresAt - Date.now() > 60_000) return installation.token;

    const { token: jwt } = await githubAppJwt({
      id: options.appId,
      privateKey: options.privateKey,
    });
    const { id } = await request<{ id: number }>(jwt, `/repos/${owner}/${repo}/installation`);
    const { token, expires_at } = await request<{ token: string; expires_at: string }>(
      jwt,
      `/app/installations/${id}/access_tokens`,
      { method: "POST" },
    );
    installation = { token, expiresAt: Date.parse(expires_at) };
    return token;
  }

  async function graphql<T>(query: string): Promise<T> {
    const { data, errors } = await request<{ data: T; errors?: { message: string }[] }>(
      await getToken(),
      "/graphql",
      { method: "POST", body: JSON.stringify({ query }) },
    );
    if (errors) throw new Error(errors.map((error) => error.message).join("\n"));
    return data;
  }

  let cachedDestination: RepositoryInfo | undefined;
  async function getFeedbackRepository() {
    if (cachedDestination) return cachedDestination;

    const { repository } = await graphql<{ repository: RepositoryInfo }>(`
      query {
        repository(owner: "${owner}", name: "${repo}") {
          id
          discussionCategories(first: 25) {
            nodes { id name }
          }
        }
      }
    `);

    return (cachedDestination = repository);
  }

  async function createDiscussionThread(pageId: string, body: string): Promise<ActionResponse> {
    const repository = await getFeedbackRepository();
    const category = repository.discussionCategories.nodes.find(
      (category) => category.name === FeedbackCategory,
    );

    if (!category)
      throw new Response(`Please create a "${FeedbackCategory}" category in GitHub Discussion`, {
        status: 500,
      });

    const title = `Feedback for ${pageId}`;
    const queryResult = await graphql<{
      search: {
        nodes: { id: string; title: string; url: string }[];
      };
    }>(`
              query {
                search(type: DISCUSSION, query: ${JSON.stringify(`"${title}" in:title repo:${owner}/${repo} author:@me`)}, first: 10) {
                  nodes {
                    ... on Discussion { id, title, url }
                  }
                }
              }`);

    const discussion = queryResult.search.nodes.find((item) => item.title === title);

    if (discussion) {
      const result = await graphql<{
        addDiscussionComment: {
          comment: { id: string; url: string };
        };
      }>(`
                mutation {
                  addDiscussionComment(input: { body: ${JSON.stringify(body)}, discussionId: "${discussion.id}" }) {
                    comment { id, url }
                  }
                }`);

      return { githubUrl: result.addDiscussionComment.comment.url };
    } else {
      const result = await graphql<{
        createDiscussion: {
          discussion: { id: string; url: string };
        };
      }>(`
                mutation {
                  createDiscussion(input: { repositoryId: "${repository.id}", categoryId: "${category.id}", body: ${JSON.stringify(body)}, title: ${JSON.stringify(title)} }) {
                    discussion { id, url }
                  }
                }`);

      return { githubUrl: result.createDiscussion.discussion.url };
    }
  }

  return feedbackPlugin<C>({
    beforeRequest: options.beforeRequest,
    async onPageFeedbackAction(feedback) {
      return createDiscussionThread(
        new URL(feedback.url).pathname,
        `[${feedback.opinion}] ${feedback.message}\n\n> Forwarded from user feedback.`,
      );
    },
    async onTextFeedbackAction(feedback) {
      const url = new URL(feedback.url);
      url.hash = feedback.blockId;

      return createDiscussionThread(
        url.pathname,
        `> ${feedback.blockBody}\n\n${feedback.message}\n\n> [Forwarded from user feedback](${url.href}).`,
      );
    },
  });
}

async function request<T>(token: string, path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${token}`,
      "user-agent": "fumapress",
      "x-github-api-version": "2022-11-28",
    },
  });
  if (!response.ok)
    throw new Error(`GitHub API ${path} failed with ${response.status}: ${await response.text()}`);
  return (await response.json()) as T;
}
