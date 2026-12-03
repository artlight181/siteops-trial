function e(e,t){let n=e=>e.normalize(`NFKC`).toLowerCase(),r=n(t.filter(Boolean).join(`
`));return n(e).split(/\s+/).every(e=>r.includes(e))}export{e as t};