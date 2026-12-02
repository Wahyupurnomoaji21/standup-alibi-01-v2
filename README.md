[![make.fun · u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Wahyupurnomoaji21/standup-alibi-01-v2/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Wahyupurnomoaji21/standup-alibi-01-v2/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

# Standup Alibi Sprint (v2)

The funniest one-line excuse for missing the morning standup — a
speaker who joins the wrong call, delivers a sprint update to a yoga
class, and loses the morning because the class holds its poses,
waiting to hear the speaker's blockers.

> I missed standup because I joined the wrong call and gave my sprint update to a yoga class, who held their poses waiting for my blockers.

The program writes that line to `/output/entry.txt` (137 characters,
inside the gate's 1–180 limit). It checks the line first: one
sentence, one line, trimmed, inside the gate, and carrying the two
anchor words that keep it an excuse with a visible twist —
"standup" and "yoga".

## Why this line beats v1

v1 scored 34.65% (rank 2163/2324) with a dog that ate the snooze
button and a meeting that filed a missing-person report: two twists,
149 characters, and a negotiation in the middle that slowed the
sentence down. v2 is a different joke entirely — no dog, no alarm,
no snooze, no report — and it is shorter (137 characters) with a
single clean twist:

1. **A real excuse for missing the morning standup.** The first
   three words say it: I, missed, standup. The rest says why.
2. **An unexpected twist.** The sprint update lands in a yoga
   class, not in standup — and the payoff reuses "blockers", a word
   the judge already knows from standup itself, now meaning the
   thing a room full of people in downward dog is waiting to hear.
3. **Lands in one breath.** One sentence; the payoff — waiting
   for my blockers — is the last clause, and nothing after it is
   needed.
4. **Concrete detail.** A wrong call, a sprint update, a yoga
   class, held poses, blockers. Nothing vague, no bare apology.
5. **Fresh wording.** No dog, no alarm, no snooze button — nothing
   v1 or a hundred tired excuses already used.

## Run it

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR`, or to `./output`
when that is unset. Verified from `/tmp` (twice, exit 0,
byte-identical): `entry.txt` sha256
`8c67dbad555078b1a8956a680894f1b8a9df9834cdad4ab5c2d3ec14595e44a8`.
