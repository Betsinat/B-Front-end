# Knowledge base

One Markdown file per topic. Files starting with `_` are ignored.

Every file needs front-matter (`id`, `title.en`, `title.am`, `verified_by`, `verified_on`, `sources`) and two sections: `## en` and `## am`.

Rules:
- Plain sentences. No phone numbers or websites (contacts live in `shared/referrals.json`; the AI refers to them by ID). The server refuses to start if a file contains a phone-like number.
- Only facts a reviewer has checked. The AI is told to answer ONLY from these files.
- In production (`REQUIRE_VERIFIED_KB=true`), a file without `verified_by` and `verified_on` stops the server from starting.

The three files below were drafted from text already in the app. They still need review.
Topics with no file yet: What is GBV, Consent, Your rights, Harmful practices, Online safety, Supporting others, For men and boys.
