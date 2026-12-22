// Millisecond buckets, bounded queue, one retry timer per unfinished request.
function simulate({clients = 120, capacity = 8, buffer = 24, timeout = 12, jitter = false}) {
  const queue = [];
  const due = new Map();
  const completed = new Set();
  const attempts = new Map();
  const samples = [];
  let dropped = 0, retries = 0, duplicate = 0, wasted = 0;
  let seed = 12345;
  const random = () => ((seed = (Math.imul(seed,1664525)+1013904223) >>> 0) / 4294967296);
  function schedule(id,t) {
    if (!due.has(t)) due.set(t,[]);
    due.get(t).push(id);
  }
  for (let id=0; id<clients; id++) schedule(id,0);
  for (let t=0; t<240; t++) {
    let arrivals=0;
    for (const id of due.get(t) || []) {
      if (completed.has(id)) continue;
      const n = (attempts.get(id) || 0)+1;
      attempts.set(id,n);
      arrivals++;
      if(n>1) retries++;
      if(queue.length>=buffer) dropped++;
      else {
        if(queue.includes(id)) duplicate++;
        queue.push(id);
      }
      if(n<5) {
        const wait=timeout*(jitter ? 2**(n-1) : 1);
        schedule(id,t+wait+(jitter ? Math.floor(random()*wait) : 0));
      }
    }
    // The service starts recovering after a 30 ms incident.
    const limit=t<30 ? 0 : capacity;
    for(let i=0; i<limit && queue.length; i++) {
      const id=queue.shift();
      if(completed.has(id)) wasted++;
      completed.add(id);
    }
    samples.push({t,arrivals,queued:queue.length,completed:completed.size,dropped});
  }
  return {samples,completed:completed.size,dropped,retries,duplicate,wasted};
}
if(typeof module!=='undefined') module.exports={simulate};
