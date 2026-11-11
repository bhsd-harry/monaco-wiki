<!-- markdownlint-disable first-line-h1 line-length -->
## v3.1.3

*2026-11-29*

**Fixed**

- Potential issues if the Wikitext content is updated while the LSP is still calculating previous results

## v3.1.2

*2026-11-08*

**Fixed**

- Console warning due to missing source map

## v3.1.1

*2026-09-10*

**Changed**

- The pre-bundled version now locks the version of [Monaco Editor](https://microsoft.github.io/monaco-editor/) to v0.55.1

## v3.1.0

*2026-08-11*

**Changed**

- The pre-bundled version now locks the version of [Monaco Editor](https://microsoft.github.io/monaco-editor/) to v0.55.0

## v3.0.1

*2026-07-14*

**Changed**

- The document highlight provider now returns narrower ranges for extension tags, HTML tags and parameter keys in Wikitext

## v3.0.0

*2026-06-21*

**Changed**

- The register functions now accept a second object argument for options instead of multiple parameters

## v2.2.0

*2026-06-09*

**Added**

- Syntax highlighting for `<gallery>` extension tags in Wikitext

## v2.1.0

*2026-06-01*

**Changed**

- Packages [shiki](https://shiki.style/) and [wikiparser-node](https://www.npmjs.com/package/wikiparser-node) are now peer dependencies

## v2.0.1

*2026-05-28*

**Fixed**

- Magic links are now only highlighted at word boundaries in Wikitext

## v2.0.0

*2026-05-11*

**Fixed**

- Most unsupported HTML syntax will no longer be highlighted in Wikitext

**Changed**

- When importing this package in a Node.js environment, the user may need to transpile later JavaScript syntax on their own to ensure compatibility

**Removed**

- The pre-bundled version no longer includes the `nord` theme
- Highlighting of embedded code blocks in `<syntaxhighlight>` tags in Wikitext

## v1.19.1

*2026-05-02*

**Fixed**

- Fix-all actions for ESLint
- Fix-all actions for Stylelint in CSS, since [v1.15.1](#v1151)

## v1.19.0

*2026-04-30*

**Added**

- The Lua linter is now [configurable](https://luacheck.readthedocs.io/en/stable/config.html#config-options)

## v1.18.2

*2026-04-08*

**Changed**

- The default ESLint linter is upgraded to [v10](https://eslint.org/blog/2026/02/eslint-v10.0.0-released/), but the [legacy ESLint configuration](https://eslint.org/docs/v8.x/use/configure/) is still supported for compatibility

## v1.18.1

*2026-03-07*

**Fixed**

- Missing recommended ESLint rules for JavaScript

## v1.18.0

*2026-02-05*

**Changed**

- The default CDN for loading the [Monaco Editor](https://microsoft.github.io/monaco-editor/) library is now https://fastly.jsdelivr.net
- Improved light theme in the pre-bundled version

## v1.17.2

*2026-01-22*

**Fixed**

- Do not highlight language conversion-like syntax (i.e., `-{}-`) on a MediaWiki site where language conversion is disabled
- Non-width image keywords starting with `$1` (e.g., `$1页` in Chinese)

## v1.17.1

*2025-12-30*

**Fixed**

- Correctly load [@bhsd/stylelint-browserify](https://www.npmjs.com/package/@bhsd/stylelint-browserify) from the specified [jsDelivr CDN](https://www.jsdelivr.com/network) in the pre-bundled version

## v1.17.0

*2025-12-29*

**Added**

- Allow users to specify the [jsDelivr CDN](https://www.jsdelivr.com/network) when using the pre-bundled version

## v1.16.1

*2025-11-03*

**Fixed**

- Stylelint quick fixes for Wikitext

## v1.16.0

*2025-10-16*

**Changed**

- Starting from [monaco-editor@0.53.0](https://www.npmjs.com/package/monaco-editor/v/0.53.0), workers no longer need to be specified manually

## v1.15.1

*2025-08-27*

**Fixed**

- Stylelint should not support fix-all actions for Wikitext

## v1.15.0

*2025-08-14*

**Added**

- New refactoring action provider for Wikitext
- Fix-all actions for WikiLint

## v1.14.1

*2025-08-08*

**Changed**

- Upgrade the [@bhsd/codemirror-mediawiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) package to [v3.0.2](https://github.com/bhsd-harry/codemirror-mediawiki/blob/npm/CHANGELOG.md#302)

## v1.14.0

*2025-08-02*

**Added**

- New exported function `registerVue` to register the TextMate syntax for Vue

## v1.13.0

*2025-07-22*

**Added**

- `registerWiki`, `registerJavaScript` and `registerCSS` now accept an optional argument for linter options

## v1.12.0

*2025-07-02*

**Added**

- New exported functions `registerJavaScript`, `registerCSS`, and `registerLua` to register external linters ([ESLint](https://eslint.org/) for JavaScript, [Stylelint](https://stylelint.io/) for CSS, and [Luacheck](https://github.com/lunarmodules/luacheck) for Lua, respectively)
- Support for custom Shiki themes

**Changed**

- Only the pre-bundled version contains the `monokai` and `nord` themes

## v1.11.2

*2025-06-25*

**Fixed**

- Updated ESLint globals when used on a MediaWiki site

## v1.11.1

*2025-06-21*

**Added**

- Support for a custom URL to download the [`wikiparse`](https://github.com/bhsd-harry/wikiparser-node/wiki/Browser-%28EN%29#base) object

## v1.10.1

*2025-06-16*

**Added**

- Localization for the Monaco Editor's core
- Keybindings for Wikitext formatting
- Option to specify a predefined WikiLint configuration

**Fixed**

- Disable the default link provider for Wikitext
- Italic/bold apostrophes end the external link in Wikitext

## v1.9.3

*2025-06-07*

**Fixed**

- Highlighting of triple brackets in Wikitext
- Highlighting of complex parameter names in Wikitext
- Highlighting of headings followed by comments in Wikitext

## v1.9.2

*2025-05-26*

**Added**

- Localization for WikiLint

## v1.9.1

*2025-05-23*

**Added**

- Quick fix for ESLint suggestions

## v1.9.0

*2025-05-20*

**Added**

- Quick fix for diagnostics from WikiLint, ESLint, and Stylelint

## v1.8.2

*2025-03-15*

**Fixed**

- Only function hooks are allowed to take parameters

## v1.8.1

*2025-03-11*

**Added**

- Completion suggestions for magic words in Wikitext now contain documentation

## v1.8.0

*2025-03-08*

**Added**

- [Stylelint](https://stylelint.io/) integration for Wikitext

**Fixed**

- Changes in WikiLint/ESLint/Stylelint configurations now take effects immediately (after any editing) on a MediaWiki site

## v1.7.2

*2025-03-02*

**Fixed**

- Highlighting of multiple `<th>` with attributes delimited by `!!` in Wikitext

## v1.7.0

*2025-02-16*

**Added**

- Auto-linking for URLs in Wikitext
- Hover information and signature help for magic words in Wikitext
- Inlay hints for template anonymous parameters in Wikitext

**Changed**

- Language services for Wikitext are now provided directly by [WikiParser-Node](https://www.npmjs.com/package/wikiparser-node), which is consistent with the [VS Code extension](https://marketplace.visualstudio.com/items?itemName=Bhsd.vscode-extension-wikiparser)

## v1.6.0

*2025-01-30*

**Added**

- JSON wrapped in some extension tags is now syntax highlighted
- Highlight the namespace of a redirect link in Wikitext
- Parse `{{{!}}` and `{{!}}}` as the start and end of a table in Wikitext

**Fixed**

- Parser functions and variables without a leading `#` are now correctly highlighted
- Template parameter names can be empty
- Fatal error when [wikiparse](https://github.com/bhsd-harry/wikiparser-node/wiki/wikiparse) is not loaded
- Many image parameters (e.g., `thumb`, `link=`, and `1px`) are now correctly highlighted
- URL protocols are case-insensitive
- No illegal language code in the language conversion syntax
- Allow HTML entities in `<nowiki>`
- URL in double square brackets
- Warn URI encoding in template names and URI-encoded illegal characters in link targets

**Changed**

- Parser functions and variables are now highlighted with the same style
- `caption`, `th` and `td` are now highlighted with the same style

## v1.5.0

*2024-12-02*

**Added**

- Reference provider for Wikitext now also includes HTML tags and wiki links
- Rename provider for Wikitext, including parser functions, templates and arguments
- Completion for tag attribute keys in Wikitext
- Folding range provider for Wikitext

**Fixed**

- Completion for Wikitext now includes `<onlyinclude>`, `<includeonly>` and `<noinclude>`

**Changed**

- Color provider for argument default values in Wikitext
- Completion for behavior switches in Wikitext
- The Lua linter is now based on [Luacheck](https://github.com/lunarmodules/luacheck) instead of luaparse

## v1.4.2

*2024-10-28*

**Changed**

- Color provider for parameter values in Wikitext
- Dynamic definition of Wikitext grammar

## v1.4.0

*2024-10-25*

**Added**

- Color provider for attribute values in Wikitext

## v1.3.1

*2024-08-17*

**Added**

- Reference provider for Wikitext, including extension tags, parser functions, templates, and arguments

## v1.3.0

*2024-08-02*

**Added**

- Completion for Wikitext

## v1.2.5

*2024-07-13*

**Added**

- `ITextModel.lint` method to enable/disable linting

## v1.2.2

*2024-05-09*

**Added**

- JavaScript, CSS and HTML code blocks wrapped in `<pre>` tags are now syntax highlighted

## v1.2.1

*2024-05-08*

**Added**

- Additional auto-close tag pairs

**Fixed**

- Always specify compatible versions of [monaco-editor](https://microsoft.github.io/monaco-editor/) and [@bhsd/monaco-editor-es](https://www.npmjs.com/package/@bhsd/monaco-editor-es)
- Improve TextMate syntax for Wikitext

## v1.1.0

*2024-05-01*

**Added**

- An alternative entry point for auto-loading the Monaco Editor's core and workers

**Removed**

- `MonacoWikiEditor` class

## v1.0.0

*2024-04-28*

**Fixed**

- Default workers for CSS, JavaScript, and JSON

**Changed**

- Load [Monaco Editor](https://microsoft.github.io/monaco-editor/) as an AMD module

## v0.3.1

*2024-04-26*

**Fixed**

- Compatibility with AMD modules

## v0.3.0

*2024-04-25*

**Added**

- Load WikiLint, ESLint and Stylelint configuration from [CodeMirror-MediaWiki](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) settings
- Support for `jquery.textSelection`
- Support for `JSON.parse`

**Fixed**

- Font color for the `<code>` tag when hovering

## v0.2.2

*2024-04-19*

**Added**

- Glyphs for the linter
- Support for [ESLint](https://eslint.org/), [Stylelint](https://stylelint.io/), and [luaparse](https://fstirlitz.github.io/luaparse/)

**Fixed**

- Perform linting on initialization

## v0.2.1

*2024-04-19*

**Added**

- First integration with [MediaWiki environment](https://doc.wikimedia.org/mediawiki-core/master/js/)
- New TextMate languages: JSON

## v0.1.1

*2024-04-18*

**Fixed**

- [WikiLint](https://www.npmjs.com/package/wikilint) configuration

## v0.1.0

*2024-04-18*

**Added**

- [WikiLint](https://www.npmjs.com/package/wikilint) integration

## v0.0.2

*2024-04-04*

**Fixed**

- Missing TextMate languages: HTML, CSS, and JavaScript

## v0.0.1

*2024-04-03*

**Added**

- New theme: Nord

## v0.0.0

*2024-04-01*

First published version
