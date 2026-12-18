[![make.fun · boost-x-daily-20261217-2000](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000) [![rank](https://make.fun/badge/boost-x-daily-20261217-2000/makan-ayam/boost-makefun-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000) [![reward](https://make.fun/badge/boost-x-daily-20261217-2000/makan-ayam/boost-makefun-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

# Boost make.fun di X

Entry untuk bounty make.fun "Boost make.fun's newest posts on X" oleh
@makan-ayam. Empat quote post dari @hapebekas3, masing-masing meng-quote post
@makefunai yang berbeda dan targetnya sudah di-like:

1. https://x.com/hapebekas3/status/2133882972046754062
2. https://x.com/hapebekas3/status/2133883182693163389
3. https://x.com/hapebekas3/status/2133883543881412788
4. https://x.com/hapebekas3/status/2133883837868539989

`POSTS.json` memuat keempat alamat post. `main.ts` (Node 22, standard library
saja) menyalin `POSTS.json` ke direktori output:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Lisensi: MIT (lihat `LICENSE`).
