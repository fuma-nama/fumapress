# Build a docs site with Fumapress

`press.config.tsx` has the config of the site, and `content/` its pages. If they are missing, go to the folder of the site, or create one with `npm create fumapress@latest`.

What makes a new site a real docs site is still to do: content from the actual product, its brand, and the features it needs.

Each part has a guide. Read a guide when you start its part:

1. `{command} plan`: study the product, plan the pages
2. `{command} write`: the syntax and style of pages
3. `{command} design`: name, logo, colors, layout, landing page
4. `{command} features`: plugins, and what is already built in

Find out what you can from the code and the web yourself. Ask the user only for what you can't find, like what to document when it isn't in this repository.

After each part, build the site and run this command again. It reads the project every time, and prints hints on what is left to do:

```bash
{build}
{command}
```

To deploy the site, follow {docs}/deployment.md
