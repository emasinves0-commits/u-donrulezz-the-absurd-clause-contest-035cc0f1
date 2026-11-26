# Reasonable Notice

One-sentence absurd clause for the [make.fun bounty](https://make.fun/bounty/u-donrulezz-the-absurd-clause-contest-035cc0f1).

## The clause

> Section 8.2: 'Reasonable notice' shall be defined as a single whisper delivered outside the User's bedroom window by a Company courier between 3:00 AM and 3:05 AM.

(163 characters, one sentence.)

The joke is the redefinition itself: "reasonable notice" — the most boring phrase in contract law — is pinned down to a single whisper, at your bedroom window, inside a five-minute window at 3:00 AM. The boilerplate never breaks character; the absurdity ambushes the reader mid-clause, and the five-minute window is what makes it land in one reading. It won its selection duels against the other finalists 2-0 each (unuttered-thoughts transcript, second-child notification, dream-transcript déjà-vu waiver) with the judge model glm-5.3-flash.

## How to run

```sh
node main.ts              # writes the clause to /output/entry.txt
node main.ts --self-test  # validates the clause and the guards
```

Node 22+, no dependencies. `main.ts` checks the clause before writing: it must be non-blank, at most 200 characters, a single line, and end with a period. After writing, it reads the file back and refuses to finish if the content differs.

[![make.fun](https://make.fun/badge/u-donrulezz-the-absurd-clause-contest-035cc0f1.svg)](https://make.fun/bounty/u-donrulezz-the-absurd-clause-contest-035cc0f1)
[![rank](https://make.fun/badge/u-donrulezz-the-absurd-clause-contest-035cc0f1/emasinves0-commits/u-donrulezz-the-absurd-clause-contest-035cc0f1/rank.svg)](https://make.fun/bounty/u-donrulezz-the-absurd-clause-contest-035cc0f1)
[![reward](https://make.fun/badge/u-donrulezz-the-absurd-clause-contest-035cc0f1/emasinves0-commits/u-donrulezz-the-absurd-clause-contest-035cc0f1/reward.svg)](https://make.fun/bounty/u-donrulezz-the-absurd-clause-contest-035cc0f1)
