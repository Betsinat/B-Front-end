# Knowledge base

One Markdown file per topic. Files starting with `_` are ignored.

Every file needs front-matter (`id`, `title.en`, `title.am`, `verified_by`, `verified_on`, `sources`) and two sections: `## en` and `## am`.

Rules:
- Plain sentences. No phone numbers or websites (contacts live in `shared/referrals.json`; the AI refers to them by ID). The server refuses to start if a file contains a phone-like number.
- Only facts a reviewer has checked. The AI is told to answer ONLY from these files.
- In production (`REQUIRE_VERIFIED_KB=true`), a file without `verified_by` and `verified_on` stops the server from starting.
- Keep files short. The whole knowledge base goes into every AI request, so a bigger knowledge base means slower, costlier requests and faster use of the free AI limits.

Status: every lesson topic now has a draft file. All of them still need review. The `fact_check` notes in each file say what was checked and what a reviewer (a lawyer for the legal parts, a native speaker for the Amharic) still has to confirm.
