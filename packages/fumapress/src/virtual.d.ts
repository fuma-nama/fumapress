declare module "virtual:vite-rsc-waku/build-metadata" {
  /** what Waku's build keeps for the server */
  export const buildMetadata: Map<string, string>;
}

declare module "virtual:fumapress/renderers" {
  /** the content renderers of the site, the last layer */
  const renderers: import("@fumapress/core").Plugin<import("./press").WakuAppShape>[];
  export default renderers;
}
