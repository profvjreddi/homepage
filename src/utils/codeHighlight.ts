// Code highlighting for blog posts, loaded only by a post that has a fenced code
// block naming its language (```python, ```bash, ...). Untagged blocks are never
// highlighted, so posts without tagged code skip this chunk and its stylesheet.
import rehypeHighlight from 'rehype-highlight';
import type { Options } from 'react-markdown';
import 'highlight.js/styles/github.css';
import './hljs-github-dark.css';
import bash from 'highlight.js/lib/languages/bash';
import c from 'highlight.js/lib/languages/c';
import cpp from 'highlight.js/lib/languages/cpp';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import python from 'highlight.js/lib/languages/python';
import typescript from 'highlight.js/lib/languages/typescript';
import yamlLang from 'highlight.js/lib/languages/yaml';

type Plugin = NonNullable<Options['rehypePlugins']>[number];

// Only the languages a post is likely to tag; add one here if a post needs it.
const languages = { bash, c, cpp, javascript, json, python, typescript, yaml: yamlLang };

export const highlightPlugin: Plugin = [rehypeHighlight, { languages }];
