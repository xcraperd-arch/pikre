# PIKR feature catalog

Every item below is implemented in this repository.

## Data in (ingestion)
1. Single URL analysis (Firecrawl scrape → website twin)
2. Multi-URL connect: batch analyze up to 10 URLs, 3 in parallel (`/ingest`)
3. File upload: TXT, MD, CSV, TSV, JSON, HTML, XML, YAML, LOG, code files (≤2 MB, 5 at a time)
4. Drag-and-drop upload
5. Paste raw text as a source
6. Automatic HTML→text cleanup for uploaded pages
7. AI summary + key points for every document
8. Automatic document categorization (finance, legal, research, dataset, technical)
9. Document chunking + vector embeddings
10. Ask-a-document chat grounded in retrieved chunks
11. Private document history per account, with delete

## Understanding
12. Page categorization  13. Key point extraction  14. Entity extraction  15. Product/plan extraction
16. Full-page screenshot  17. Grounded RAG chat with pages  18. Multi-agent analysis  19. Agent debate
20. Trust score with signals  21. X-Ray (dark patterns, hidden fees, fake urgency)  22. Buy/value/regret scores
23. Reality engine (review mining + fraud patterns)  24. Live browser interaction  25. Multi-URL comparison report
26. Snapshot history for each twin

## Discovery & personalization (`/discover`)
27. Curated popular URLs across 8 topics  28. Interest picker  29. "For you" feed  30. Role preference
31. Preferences synced to account (or saved on the device when signed out)  32. Most-analyzed leaderboard
33. Recently opened links  34. Bookmarks for twins (server function)

## API Factory (`/api-factory`)
35. Generate API keys (stored only as SHA-256 hashes)  36. Revoke keys  37. Per-key call counts and last-used time
38. Create REST endpoints from a website twin or a document  39. Field picker for the response shape
40. Public or key-protected endpoints  41. Per-endpoint call counts  42. Copy-ready cURL and JS snippets
43. CORS-enabled `GET /api/public/v1/:slug`

## Toolkit (`/tools`, runs in the browser)
Existing utilities: phishing link checker, tracker stripper, URL inspector, UTM builder, readability and word stats, email and link extractor, password strength estimate, JWT decoder, WCAG contrast checker, CSV→JSON, JSON formatter, slug generator, Base64 encoder/decoder, and timestamp converter.

50 additional quick helpers, grouped for easier browsing:
- **Dates & time (18):** countdown, days between dates, date add/subtract, weekday, ISO week number, quarter, leap year, age, birthday countdown, working-day count, time duration, timestamp/date conversion, time-zone display, date in words/formats, next seven dates.
- **Writing & messages (10):** friendly rewrite, shorter text, email starter, out-of-office reply, thank-you, apology, agenda, social caption, gentle reminder, birthday and follow-up messages.
- **Planning (10):** task checklist, packing and grocery lists, day plan, event timeline, study session, cleaning plan, habit starter, weekend plan, and meeting prep.
- **Money & shopping (7):** tip, bill split, sale price, tax estimate, unit price comparison, savings goal, and price change calculator.
- **Digital life (5):** on-device password generator, filename cleanup, calendar invitation text, tracking-link cleaner, and conversation starter.

The 50 helpers run locally in the browser and need no account. Results are suggestions or estimates: the money helpers use USD, and the time-zone helper treats entered date/time as the device's local time.

## Self-hosting (`/infrastructure`)
58. Docker Compose stack (app + pgvector Postgres + Playwright worker)  59. Dockerfiles  60. Downloadable env template
