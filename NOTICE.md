# Notice

CharanDocs is a modified version of **DevDocs**.

| | |
| --- | --- |
| Original project | DevDocs, https://github.com/freeCodeCamp/devdocs |
| Copied from | https://github.com/bmxv/devdocs, commit `e33afec6` |
| Original authors | Thibaut Courouble and [other contributors](https://github.com/freeCodeCamp/devdocs/graphs/contributors), 2013–2026 |
| License | Mozilla Public License 2.0, see [LICENSE](LICENSE) |

CharanDocs is not affiliated with, or endorsed by, DevDocs or freeCodeCamp. The full Git history of DevDocs is kept in this repository, so the author of every inherited line can still be found with `git blame`.

## What the license means here

- The files that came from DevDocs stay under the MPL 2.0, with their original copyright. That can't be changed or narrowed: nobody but their authors could do so.
- You may use, change, publish and sell this software. If you distribute it, the source of the MPL files, including your changes to them, has to stay available under the MPL.
- The copyright notices and the `LICENSE` file have to stay.
- The name DevDocs may not be used to promote a derived product without permission. That is why this project has its own name and logo.
- The files written for CharanDocs belong to their author, who publishes them under the MPL 2.0 as well.

## What was changed

Written for CharanDocs:

- `content/`: the Learn pages and their templates
- `lib/learn_content/`, `lib/docs/scrapers/learn.rb`: the builder that turns them into a documentation
- `lib/tasks/learn.thor`, `lib/tasks/brand.thor`, `lib/tasks/inventory.thor`, `lib/brand.rb`
- `assets/javascripts/lib/ask.js`: question search
- `assets/javascripts/lib/notebook.js`, `assets/javascripts/views/content/library_page.js`: My Library
- `assets/javascripts/app/learn.js`, `assets/javascripts/views/content/study_bar.js`, `assets/javascripts/views/pages/learn.js`: Learn and Reference Mode
- `assets/stylesheets/components/_study.scss`, `assets/stylesheets/pages/_learn.scss`
- The logo and icons, and the tests for all of the above

Changed in inherited files: the name, links and icons; the server's addresses and analytics settings; and the places where the additions are connected. [docs/reports/BRANDING.md](docs/reports/BRANDING.md) has the details, and `git diff e33afec6` shows every line.

Everything else is inherited: the interface, its design, the search over names, offline storage, the service worker, the scrapers and filters.

## Third parties

- **Official documentations** are not part of this repository. They are downloaded separately, and each keeps its own license, shown at the bottom of its pages and on the About page. [docs/SUPPORTED_DOCS.md](docs/SUPPORTED_DOCS.md) lists them. Check a license before you republish a documentation.
- **Vendored JavaScript** in `assets/javascripts/vendor`: Prism (MIT), Raven.js (BSD) and a MathML test adapted from fred-wang/mathml.css (MPL 2.0).
- **The GitHub mark** comes from [Octicons](https://github.com/primer/octicons) (MIT). It is a trademark of GitHub, used here to link to a GitHub profile.
- **Documentation icons** in `public/icons` belong to their projects. A `SOURCE` file next to each says where it is from.
