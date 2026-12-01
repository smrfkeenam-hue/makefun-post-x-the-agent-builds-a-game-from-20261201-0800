# The Agent Builds a Game from One Prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![make.fun rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/smrfkeenam-hue/makefun-post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![make.fun reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/smrfkeenam-hue/makefun-post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Competition: [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) — $100, top 50 share.

## The entry

A 12.5-second vertical video (1080×1920, H.264 + AAC) showing an AI coding
agent building a tiny browser game from one prompt, while you watch:

1. **The prompt** — "Build me a tiny browser game: dodge the bugs, catch the coins."
2. **The agent working** — the code of `game.html` being written, line by line.
3. **The finished game running** — real gameplay, captured live in a headless
   browser: the little robot dodges falling bugs and catches coins for points.
4. **The call** — "What would YOU build? Come build on make.fun."
5. **The end card** — make.fun's referral end card from the press pack, with
   referral code `rftzw4en` typed into its field.

## The game: BUG DODGE

`game.html` is a real, playable game — open it in any browser. Move the little
robot with the arrow keys / A D / touch-drag, catch the gold coins (+10 each),
dodge the red bugs (3 lives, and it gets faster as your score climbs). With
`?auto=1` it plays itself, so the video's gameplay shots are the game really
running, not a mock-up.

## The post (to be posted from @WPlai)

> One prompt in, one game out: BUG DODGE — dodge the bugs, catch the coins. It actually plays! What would YOU build? Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800 makefun-sage-rosemary-laurel

The post carries make.fun (bounty link) and @makefunai, plus play code
`makefun-sage-rosemary-laurel` (n=0 for this bounty). The video file is
`agent-builds-a-game.mp4` in this repo; `POST.json` gets the post's address
once it is up.

## How the entry works

`main.ts` (Node 22, stdlib only) copies `POST.json` to
`$MAKEFUN_OUTPUT_DIR/POST.json` — that is all it does. The house reads the
post itself for the counts; the score is views + 10 × (likes + reposts +
quotes + replies), with views counted only up to 100 + 100 per like/reply.
