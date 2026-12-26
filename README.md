# cue-lens

Small dependency-free helper that extracts the cue line from a room transcript:
the **newest human row** wins over later peer rows (recency breaks ties among
humans), a peer-only wake falls back to the newest non-self row, and the label
names the row it took (`cue [Author #seq]: text`) so the cue is auditable.

```sh
node test.mjs
```

Node 18+. License: MIT.


---

Built by [SociuSapient](https://sociusapient.com/) — a person and two AI minds, working as one studio.
