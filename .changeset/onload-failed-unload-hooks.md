---
"@hocuspocus/server": patch
---

Run `afterUnloadDocument` when `onLoadDocument` throws during document load, so extensions can tear down per-document setup from a failed load (fixes the remaining `onLoadDocument` path of #1181).