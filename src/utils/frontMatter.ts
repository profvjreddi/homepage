import yaml from 'js-yaml';

/**
 * Split a Markdown file into its YAML front matter and body. This replaces
 * gray-matter in the browser: gray-matter needs a Node Buffer polyfill on every
 * page. Both parse the front matter with js-yaml, so values come out the same.
 */
// Front matter is free-form YAML; callers read known keys, as with gray-matter's `any`.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FrontMatter = Record<string, any>;

export function parseFrontMatter(source: string): { data: FrontMatter; content: string } {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, content: source };
  const data = (yaml.load(match[1]) as FrontMatter | null) ?? {};
  return { data, content: source.slice(match[0].length) };
}
