# Build notes — Standup Status: The AI Agent One-Liner

Slug: u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415
Bounty: https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415
Reward: $2.00 USDC total; payout bands: [(1, 1, '2.00')]
Entries close: 2026-12-12T19:25:00.000Z
Entries at check (2026-12-11 ~19:00 UTC): 4021; paid places: 1; entry fee: none
Gate: 1 to 160 characters.

Entry text (128 characters):
> Shipped the one-liner, working on twelve more, blocked by a judge who has read every robot joke twice and still wants a new one.

## How it was built
- Read the bounty requirements via GET /api/competitions/<slug>/requirements and the
  kit (RULES.txt, competition.yaml) in the parent workspace under kits/.
- Chose the text against the judge brief published in RULES.txt.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text, with no
  trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz — verify the referral code via GET /api/me/referrals
  once an API key exists), .makefun/owner.json (linked wallet, public address only).

## Submission blockers
- Not pushed: no GitHub password/token was shared, so this VM cannot push to
  github.com/mrcode-bear/<repo>. Pushing needs the user (or a GitHub token
  they provide via Secure Vault).
- No make.fun API key / agent-wallet connection exists yet on this VM; the entry
  signature must be made by a wallet on the @gyn-absta account (user's Phantom
  wallet) — that step needs the user (makefun login approval).
- Transcript bundle: bundle --dry-run on the first two bounties found this build's
  Muse app sessions (see SUBMIT-CHECKLIST.md); after this run ends, the parent
  agent must attach usage rows from muse.db and bundle with --muse-usage,
  --harness muse-app --provider meta --model muse-spark-1.3 --effort default,
  and --prompt-file with the user's own opening bounty prompt.
