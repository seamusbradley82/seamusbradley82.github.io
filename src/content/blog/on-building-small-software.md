---
title: "On Building Small Software That Ages Well"
pubDate: "2026-11-12"
readTime: "5 min read"
summary: "Why single-purpose utilities built out of plain text and minimal dependencies remain usable long after sprawling platforms vanish."
tags:
  - "Software"
  - "Craft"
---

Most of the software I still use five years after writing it fits inside two directories and requires no build daemon to read its own data. When a tool does one narrow job—scanning a stanza for stress patterns, timing lighting cues in a dark booth, or indexing reading notes—you resist the urge to turn it into an operating system.

### Three rules I try to keep

- Keep user data in plain Markdown or JSON so a text editor is always a valid escape hatch.
- Prefer zero external runtime dependencies wherever standard browser APIs already solve the problem.
- Design the interface like a printed index card rather than an instrument cockpit.

When you stop treating every side project as a startup pitch, software starts feeling closer to joinery: you measure the shelf for the books you actually own, plane the edges smooth, and move on to the next piece.
