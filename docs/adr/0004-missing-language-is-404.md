# 0004. A missing language version is a 404

- Status: Accepted
- Date: 13 November 2026

## Context

The site has pl, en, de and uk. Not every CMS page exists in every language. An English fallback was built first.

## Decision

A page without a version in the requested language returns 404; there is no English fallback.

## Consequences

- German and Ukrainian get real versions of the sales pages linked from the menu; links to pages without a version are removed.
- The sitemap lists only existing versions; link checks must show zero 404s in de and uk.
