# Retry Storm

[Try the browser simulator](https://bryanbarzola7.github.io/retry-storm/)

What happens if a service stops responding for 30 ms and every client tries again at once? Adjust the queue and worker capacity, then compare fixed retries with exponential backoff and deterministic jitter.

The simulation runs for 240 ms, starts with a burst of unique requests, and stops each request after five attempts. Completion cancels future retry timers but does not remove duplicates already in the queue. Drops count attempts, not unique users.

Open `index.html` locally. Run `node --test test.js` with Node 20+. No dependencies or network calls.

Try the default settings, then change only the retry policy and compare completed requests, dropped attempts and wasted service. A long backoff can also push some retries outside the observation window. This is an illustrative discrete-time model, not a production load test.
