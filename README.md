# TypeRush

Browser-based typing practice with timed tests, daily challenges, lessons, and a progress history saved on the current device.

## Preview routes

- `/welcome.html`: animated introduction with a direct link to the test.
- `/#test`: typing studio, live accuracy feedback, and a side-by-side Wrong words review.
- `/lessons.html` and `/stats.html`: existing lessons and progress tools.

Run a local static server from this directory, then open `/index.html`. Open Live results and type a wrong letter. Check that Wrong words shows You typed beside Expected without underlining the passage, then backspace and correct it. Finish a test and try the targeted practice drill. Test the Menu button on a narrow screen with Tab and Escape.

This branch starts from the previous deployed static assets so it does not replace the richer live site with the older GitHub homepage. It uses the original share image as a static preview fallback and opens email drafts using the existing recipient configured in a protected production environment variable. Form contents stay in the browser until the visitor chooses to send from their email app.
