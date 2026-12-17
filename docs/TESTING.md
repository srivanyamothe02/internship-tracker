# Manual test checklist

Mark each row after you run it yourself.

| # | Step | Expected | Result |
|---|---|---|---|
| 1 | Add a valid application | Appears in list; Applied count goes up | |
| 2 | Submit with company as spaces only | "company is required" | |
| 3 | Change status to Interview | Counts update; persists after refresh | |
| 4 | Edit notes and save | New notes shown | |
| 5 | Search part of a company name | Only matches shown | |
| 6 | Search `(` | No server error | |
| 7 | Filter by Offer | Only offers shown | |
| 8 | Delete, then confirm | Removed; count goes down | |
| 9 | `curl -X DELETE localhost:5000/api/applications/abc` | 400 Invalid id | |
| 10 | Stop the API, refresh the page | Error message, no blank screen | |
