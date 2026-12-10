# Greylad release checks

## December 10, 2026 update

- **JavaScript syntax:** Passed in GitHub Actions for `dist/app.js`, `dist/content.js` and `dist/admin.js`.
- **Automated source tests:** Passed in GitHub Actions for pull request #5, including the revised current-portfolio and project-stage checks.
- **Browser smoke test:** Updated to cover the six current portfolio cards, project detail dialogs, archive filters, Idea Desk choices, team tabs, responsive navigation and horizontal overflow at desktop and mobile sizes. This browser test was not run by the repository's current GitHub Actions workflow.
- **Public project stage copy:** Checked in source tests so the Pharmacy OS remains labelled as in testing, FD/TT Workspace as internal development, VybaCash as live, Health Data as a prototype and Greylad Orders as a preview build.
- **Health-data boundaries:** The public copy identifies the Health Data Platform as an independent prototype using fictional records, not an official government system or secure clinical datastore.
- **Book image:** The supplied *Beyond the Goal* cover remains bundled locally in the website and is not fetched from a third-party image service.

## Earlier release checks

The preceding site release recorded 86 / 86 Chromium UI checks at 1440 × 900, 390 × 844 and 320 × 740. The interaction test has since been updated for this portfolio revision; that earlier count should not be read as a new run against this revision.

## Integration scope

- The automated source tests verify markup, content, JavaScript handlers, contacts, brand tokens and separation of the optional owner editor from the public site.
- The browser test inlines local CSS, JavaScript and image assets into an isolated Chromium page to exercise real pointer and keyboard interactions. It does not test production hosting, authentication or external services.
- The optional Supabase editor has not been validated against a live database. Follow `tests/security-checklist.md` before activating it.
- Separate products and prototypes keep their own deployments and data stores. The public Greylad homepage does not expose their internal credentials or private records.

## Commands

```bash
node --check dist/app.js
node --check dist/content.js
node --check dist/admin.js
node --test tests/site-smoke.mjs
python tests/browser_smoke.py
```

GitHub Actions runs the syntax and Node source tests on pushes and pull requests targeting `main`.
