import type * as PageTree from "fumadocs-core/page-tree";

/** the page tree of the folder at `path`, like the `baseDir` of a collection; throws with the available folders when it is not in `tree` */
export function selectTreeRoot(tree: PageTree.Root, path: string): PageTree.Root {
  // the folder of the only source is the tree already
  if (tree.$ref?.folder === path) return tree;
  const scoped = scope(tree, path);
  if (scoped) return scoped;

  const available: string[] = [];
  for (const folder of folders(tree.children)) {
    if (folder.$ref) available.push(folder.$ref.folder);
  }

  throw new Error(
    `[Fumapress] folder "${path}" is not in the page tree, available folders: ${available.join(", ") || "none"}. It is the \`baseDir\` of a content source.`,
  );
}

const rootChildren = new WeakMap<PageTree.Folder, PageTree.Node[]>();

/** the children of `folder` as the root of a page tree, with its index page */
export function getRootChildren(folder: PageTree.Folder): PageTree.Node[] {
  if (!folder.index) return folder.children;
  let children = rootChildren.get(folder);
  if (!children) rootChildren.set(folder, (children = [folder.index, ...folder.children]));
  return children;
}

/** a site whose only folder is the `baseDir` of its content shows the pages in it, unless a root meta file asks for the folder */
export function unwrapRoot(root: PageTree.Root): PageTree.Root {
  const [folder] = root.children;
  if (root.children.length !== 1 || folder?.type !== "folder" || root.$ref?.meta) return root;
  const { $ref, name, description } = folder;
  return { ...root, $ref, name, description, children: getRootChildren(folder) };
}

function scope(root: PageTree.Root, path: string): PageTree.Root | undefined {
  for (const folder of folders(root.children)) {
    // unlike `$id`, `$ref` is not prefixed on localized and fallback trees
    if (folder.$ref?.folder !== path) continue;

    return {
      ...root,
      children: getRootChildren(folder),
      fallback: root.fallback && scope(root.fallback, path),
    };
  }
}

function* folders(nodes: PageTree.Node[]): Generator<PageTree.Folder> {
  for (const node of nodes) {
    if (node.type !== "folder") continue;
    yield node;
    yield* folders(node.children);
  }
}
