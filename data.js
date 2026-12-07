window.EXTREME_DATA = {
  "updated": "Dec 7, 2026",
  "retrieved": "Dec 6–7, 2026",
  "categories": [
    {
      "slug": "chat-reasoning",
      "name": "Chat & Reasoning",
      "tile": "chat-reasoning.webp",
      "blurb": "The overall frontier models, ranked by blind human preference.",
      "editorial": false,
      "primary": "LMArena (Arena) Text leaderboard — blind head-to-head human preference, style-controlled — as republished by BenchLeader, data as of **Dec 7, 2026** (underlying Arena results dated Nov 22, 2026).",
      "cross": "Artificial Analysis Intelligence Index v5 (v5.0.1/v5.0.2), retrieved Dec 7, 2026.",
      "intro": "",
      "noteLabel": "Disagreement note",
      "note": "Leaderboards split on #1 — LMArena's human voters put Gemini 4 Carbon first, while Artificial Analysis's benchmark composite puts Claude Fable 5.2 first (65) with Gemini 4 Neon and GPT-6.2 Astra tied behind (62). OpenAI's GPT-6.2 Astra ranks #2–3 on the AA Index but far lower on Arena Text (~1467 Elo), so it misses this top 10 on the chat-vote measure. GenMagic's \"Overall\" Arena board shows slightly higher scores for the same models (Carbon 1539) — a different board variant, not an error.",
      "entries": [
        {
          "rank": 1,
          "model": "Gemini 4 Carbon",
          "maker": "Google",
          "score": "1527 Elo — LMArena Text",
          "url": "https://gemini.google.com",
          "why": "The model real users pick most often in blind chat matchups right now.",
          "trend": "New Nov 2026 flagship; took the Arena crown on release."
        },
        {
          "rank": 2,
          "model": "Gemini 4 Argon",
          "maker": "Google",
          "score": "1520 Elo — LMArena Text",
          "url": "https://gemini.google.com",
          "why": "A near-tie with Carbon; Google holds the top three spots on this board.",
          "trend": "New Nov 2026."
        },
        {
          "rank": 3,
          "model": "Gemini 4 Neon",
          "maker": "Google",
          "score": "1512 Elo — LMArena Text",
          "url": "https://gemini.google.com",
          "why": "Third of the new Gemini 4 family sweep at the top of Arena.",
          "trend": "#3 here but #2–3 on the AA Intelligence Index (62) — strong everywhere."
        },
        {
          "rank": 4,
          "model": "Muse Wonder",
          "maker": "Meta",
          "score": "1512 Elo — LMArena Text",
          "url": "https://www.meta.ai",
          "why": "Meta's flagship ties Neon — the best non-Google/Anthropic chat model by user votes.",
          "trend": "Meta's Muse line is new to the top tier in late 2026."
        },
        {
          "rank": 5,
          "model": "Claude Opus 5.5",
          "maker": "Anthropic",
          "score": "1507 Elo — LMArena Text",
          "url": "https://claude.ai",
          "why": "Anthropic's chat flagship; also #2 on the new AA Safety Index (80.6).",
          "trend": "Steady top-5 presence."
        },
        {
          "rank": 6,
          "model": "Claude Fable 5",
          "maker": "Anthropic",
          "score": "1504 Elo — LMArena Text",
          "url": "https://claude.ai",
          "why": "The original Fable still out-votes most newer rivals in everyday chat.",
          "trend": "Superseded by Fable 5.2 but holding rank."
        },
        {
          "rank": 7,
          "model": "Claude Opus 4.6",
          "maker": "Anthropic",
          "score": "1503 Elo — LMArena Text",
          "url": "https://claude.ai",
          "why": "An older Opus that refuses to leave the top 10 — a sign of how far ahead it was.",
          "trend": "Also the #1 coding model (see Coding)."
        },
        {
          "rank": 8,
          "model": "Claude Fable 5.2",
          "maker": "Anthropic",
          "score": "1502 Elo — LMArena Text",
          "url": "https://claude.ai",
          "why": "Only #8 by chat votes — but see the disagreement note below.",
          "trend": "**#1 on the Artificial Analysis Intelligence Index v5 at 64.8–65** — the biggest source split on this page."
        },
        {
          "rank": 9,
          "model": "Claude Fable 5.1",
          "maker": "Anthropic",
          "score": "1502 Elo — LMArena Text",
          "url": "https://claude.ai",
          "why": "Effectively tied with 5.2 in chat preference.",
          "trend": ""
        },
        {
          "rank": 10,
          "model": "Claude Opus 4.7",
          "maker": "Anthropic",
          "score": "1501 Elo — LMArena Text",
          "url": "https://claude.ai",
          "why": "Rounds out a top 10 dominated by Google and Anthropic.",
          "trend": "Leads Epoch AI's fixed-scaffold SWE-bench runs (see Coding)."
        }
      ]
    },
    {
      "slug": "coding",
      "name": "Coding",
      "tile": "coding.webp",
      "blurb": "Who actually fixes real GitHub issues — SWE-bench Verified.",
      "editorial": false,
      "primary": "SWE-bench Verified (500 real GitHub issues, graded by repo test suites), scores as synchronized by iternal.ai, current as of **Dec 7, 2026**.",
      "cross": "Epoch AI Benchmarking Hub SWE-bench Verified runs (fixed scaffold); Artificial Analysis FrontierCode 2.0.",
      "intro": "",
      "noteLabel": "Disagreement / caution note",
      "note": "SWE-bench Verified numbers are scaffold-dependent and the benchmark has a known contamination problem (OpenAI's audit found frontier models could reproduce some gold patches), so treat the top band (~75–79%) as a tie. The newest frontier models (Claude Fable 5.2, GPT-6.2 Astra, Gemini 4) have no published SWE-bench Verified score yet; on Artificial Analysis's FrontierCode 2.0, Fable 5.2 and GPT-6.2 Astra tie for the lead at 49%.",
      "entries": [
        {
          "rank": 1,
          "model": "Claude Opus 4.6",
          "maker": "Anthropic",
          "score": "78.7% — SWE-bench Verified",
          "url": "https://claude.ai",
          "why": "Best published score at fixing real GitHub issues; also tops Terminal-Bench (56.8%).",
          "trend": "Epoch AI's fixed-scaffold runs put the newer Opus 4.7 even higher, at 83.5%."
        },
        {
          "rank": 2,
          "model": "GPT-5.4 Pro",
          "maker": "OpenAI",
          "score": "77.8% — SWE-bench Verified",
          "url": "https://chatgpt.com",
          "why": "Near-tie for #1, and the Aider Polyglot leader (88.0%) for multi-language edits.",
          "trend": "Pro tier is very expensive ($30/$180 per 1M) — power at a price."
        },
        {
          "rank": 3,
          "model": "GPT-5.4",
          "maker": "OpenAI",
          "score": "76.9% — SWE-bench Verified",
          "url": "https://chatgpt.com",
          "why": "Almost the Pro's coding skill at a tenth of the price.",
          "trend": ""
        },
        {
          "rank": 4,
          "model": "Gemini 3.1 Pro",
          "maker": "Google",
          "score": "75.6% — SWE-bench Verified",
          "url": "https://gemini.google.com",
          "why": "Google's coder is within ~3 points of the leader at $2/$12 per 1M.",
          "trend": "The Gemini 4 generation has no published SWE-bench Verified score yet."
        },
        {
          "rank": 5,
          "model": "Claude Sonnet 4.6",
          "maker": "Anthropic",
          "score": "75.2% — SWE-bench Verified",
          "url": "https://claude.ai",
          "why": "Frontier-grade fixing at mid-tier price; strong Terminal-Bench (49.6%).",
          "trend": ""
        },
        {
          "rank": 6,
          "model": "DeepSeek V3.2",
          "maker": "DeepSeek",
          "score": "72.6% — SWE-bench Verified",
          "url": "https://chat.deepseek.com",
          "why": "The best open-weights coder on this board — and by far the cheapest ($0.28/$0.42).",
          "trend": "Open weights closing on the frontier."
        },
        {
          "rank": 7,
          "model": "Grok 4",
          "maker": "xAI",
          "score": "71.4% — SWE-bench Verified",
          "url": "https://grok.com",
          "why": "xAI's entry is a credible agentic coder, top-10 on every coding column it publishes.",
          "trend": ""
        },
        {
          "rank": 8,
          "model": "MiniMax M2.7",
          "maker": "MiniMax",
          "score": "71.2% — SWE-bench Verified",
          "url": "https://www.minimax.io",
          "why": "Open-weights and close behind DeepSeek; strong value pick.",
          "trend": "MiniMax's M-series keeps climbing the coding boards."
        },
        {
          "rank": 9,
          "model": "Qwen 3.6 Plus",
          "maker": "Alibaba",
          "score": "68.9% — SWE-bench Verified",
          "url": "https://chat.qwen.ai",
          "why": "Solid all-round coder from Alibaba's Qwen line.",
          "trend": ""
        },
        {
          "rank": 10,
          "model": "DeepSeek R1",
          "maker": "DeepSeek",
          "score": "68.4% — SWE-bench Verified",
          "url": "https://chat.deepseek.com",
          "why": "The reasoning specialist still posts a top-10 repository-fix score, open weights.",
          "trend": "Older model, holding on via reasoning strength."
        }
      ]
    },
    {
      "slug": "image-generation",
      "name": "Image Generation",
      "tile": "image-generation.webp",
      "blurb": "Text-to-image, ranked by millions of blind human votes.",
      "editorial": false,
      "primary": "LMArena (Arena) Text-to-Image Arena — blind human votes, 7.1M+ votes — read via Benchmark Almanac on **Dec 6, 2026** (board dated Nov 29, 2026).",
      "cross": "Artificial Analysis Image Arena Elo (via 17NAS, data Nov 29, 2026).",
      "intro": "",
      "noteLabel": "Disagreement note",
      "note": "Artificial Analysis's Image Arena flips the top two — GPT-Image-2.6 Sunburst leads there (1265 Elo) over 2.5 Sunburst (1228) — while LMArena voters still prefer 2.5 Sunburst. The two scales use different baselines and are not directly comparable.",
      "entries": [
        {
          "rank": 1,
          "model": "GPT-Image-2.5 Sunburst",
          "maker": "OpenAI",
          "score": "1430 — LMArena Text-to-Image",
          "url": "https://chatgpt.com",
          "why": "The image model voters pick most; also #1 at image editing (1519).",
          "trend": "OpenAI has held the image crown for ~7 months."
        },
        {
          "rank": 2,
          "model": "GPT-Image-2.6 Sunburst",
          "maker": "OpenAI",
          "score": "1414 — LMArena Text-to-Image",
          "url": "https://chatgpt.com",
          "why": "The newest GPT-Image; #1 on Artificial Analysis's Image Arena (1265 Elo) even though #2 here.",
          "trend": "Released Nov 2026 and still gathering votes."
        },
        {
          "rank": 3,
          "model": "GPT-Image-2.5 Flare",
          "maker": "OpenAI",
          "score": "1397 — LMArena Text-to-Image",
          "url": "https://chatgpt.com",
          "why": "The Flare variant of 2.5 keeps OpenAI's sweep of the podium.",
          "trend": ""
        },
        {
          "rank": 4,
          "model": "GPT-Image-2",
          "maker": "OpenAI",
          "score": "1382 — LMArena Text-to-Image",
          "url": "https://chatgpt.com",
          "why": "Last generation's model still beats every non-OpenAI rival.",
          "trend": "Apr 2026 release, aging well."
        },
        {
          "rank": 5,
          "model": "MAI-Image-2.7",
          "maker": "Microsoft AI",
          "score": "1378 — LMArena Text-to-Image",
          "url": "https://copilot.microsoft.com",
          "why": "The best non-OpenAI image model by human votes; #4 on AA's board.",
          "trend": "Microsoft's MAI line is the clearest challenger — new Nov 2026."
        },
        {
          "rank": 6,
          "model": "GPT-Image-2.6 Flare",
          "maker": "OpenAI",
          "score": "1377 — LMArena Text-to-Image",
          "url": "https://chatgpt.com",
          "why": "Effectively tied with MAI-Image-2.7.",
          "trend": "New Nov 2026."
        },
        {
          "rank": 7,
          "model": "MAI-Image-2.6",
          "maker": "Microsoft AI",
          "score": "1329 — LMArena Text-to-Image",
          "url": "https://copilot.microsoft.com",
          "why": "Microsoft's previous generation still sits top-10.",
          "trend": ""
        },
        {
          "rank": 8,
          "model": "Grok Imagine Image 2.0",
          "maker": "xAI",
          "score": "1318 — LMArena Text-to-Image",
          "url": "https://grok.com",
          "why": "xAI's image model is the best of the rest — fast and loose with fewer refusals.",
          "trend": ""
        },
        {
          "rank": 9,
          "model": "Gemini Nano Banana 2.1",
          "maker": "Google",
          "score": "1305 — LMArena Text-to-Image",
          "url": "https://gemini.google.com",
          "why": "Google's viral Nano Banana line, second generation — beloved for editing, mid-pack for raw generation votes.",
          "trend": "Nano Banana Pro (Gemini 3 Pro Image) sits lower at 1246 — voters prefer the 2.1."
        },
        {
          "rank": 10,
          "model": "Reve 2.1",
          "maker": "Reve",
          "score": "1302 — LMArena Text-to-Image",
          "url": "https://www.reve.com",
          "why": "A small-lab model cracking a top 10 otherwise owned by giants.",
          "trend": "Reve 2.0 is right behind at #12 (1268)."
        }
      ]
    },
    {
      "slug": "video-generation",
      "name": "Video Generation",
      "tile": "video-generation.webp",
      "blurb": "Text-to-video, ranked by blind human votes.",
      "editorial": false,
      "primary": "LMArena (Arena) Text-to-Video Arena — blind human votes — read via Benchmark Almanac on **Dec 6, 2026**.",
      "cross": "",
      "intro": "",
      "noteLabel": "Trend note",
      "note": "The former headline act has fallen hard — OpenAI's Sora 2 Pro sits at #14 (1368) and Veo 3.1 at #15 (1364) on this board. Google's Omni family replaced them in a single generation.",
      "entries": [
        {
          "rank": 1,
          "model": "Gemini Omni 1.2 Flash",
          "maker": "Google",
          "score": "1541 — LMArena Text-to-Video",
          "url": "https://gemini.google.com",
          "why": "Google's Omni line owns the podium; 1.2 Flash is the current peak of text-to-video.",
          "trend": "Released Nov 2026, straight to #1; also #1 on the Image-to-Video board (1510)."
        },
        {
          "rank": 2,
          "model": "Gemini Omni 1.1 Flash",
          "maker": "Google",
          "score": "1514 — LMArena Text-to-Video",
          "url": "https://gemini.google.com",
          "why": "Last version, still ahead of every rival lab.",
          "trend": ""
        },
        {
          "rank": 3,
          "model": "Gemini Omni Flash",
          "maker": "Google",
          "score": "1511 — LMArena Text-to-Video",
          "url": "https://gemini.google.com",
          "why": "The original Omni Flash (May 2026) completes a Google 1-2-3.",
          "trend": ""
        },
        {
          "rank": 4,
          "model": "Kling 4.0",
          "maker": "Kuaishou",
          "score": "1505 — LMArena Text-to-Video",
          "url": "https://klingai.com",
          "why": "The best non-Google video model; also #2 on Image-to-Video (1498).",
          "trend": "Kling keeps trading blows with the leaders each generation."
        },
        {
          "rank": 5,
          "model": "Grok Imagine Video 1.5",
          "maker": "xAI",
          "score": "1487 — LMArena Text-to-Video",
          "url": "https://grok.com",
          "why": "xAI's video generator ties Seedance 2.5 — strong motion and fast turnaround.",
          "trend": ""
        },
        {
          "rank": 6,
          "model": "Dreamina Seedance 2.5",
          "maker": "ByteDance",
          "score": "1487 — LMArena Text-to-Video",
          "url": "https://dreamina.capcut.com",
          "why": "ByteDance's Seedance flagship; #3 on Image-to-Video (1495).",
          "trend": "Seedance generations keep landing top-5."
        },
        {
          "rank": 7,
          "model": "Dreamina Seedance 2.0",
          "maker": "ByteDance",
          "score": "1480 — LMArena Text-to-Video",
          "url": "https://dreamina.capcut.com",
          "why": "The previous Seedance still out-scores most labs' latest.",
          "trend": "Feb 2026 release."
        },
        {
          "rank": 8,
          "model": "Wan 3.0",
          "maker": "Alibaba",
          "score": "1476 — LMArena Text-to-Video",
          "url": "https://wan.video",
          "why": "Alibaba's Wan line is the strongest open-ecosystem video family.",
          "trend": ""
        },
        {
          "rank": 9,
          "model": "Muse Video",
          "maker": "Meta",
          "score": "1458 — LMArena Text-to-Video",
          "url": "https://www.meta.ai",
          "why": "Meta's video entry ties SkyReels at the edge of the top 10.",
          "trend": "New Jul 2026 entrant."
        },
        {
          "rank": 10,
          "model": "SkyReels V4",
          "maker": "Skywork",
          "score": "1458 — LMArena Text-to-Video",
          "url": "https://www.skyreels.ai",
          "why": "A smaller lab holding a top-10 spot against Google and ByteDance.",
          "trend": ""
        }
      ]
    },
    {
      "slug": "music-audio",
      "name": "Music & Audio",
      "tile": "music-audio.webp",
      "blurb": "No public leaderboard exists — our picks from hands-on review scores.",
      "editorial": true,
      "primary": "",
      "cross": "",
      "intro": "**⚠️ Editorial ranking — no solid public leaderboard exists for AI music.** There is no LMArena-style arena or standard benchmark for music generation. This ranking synthesizes hands-on review scores from three named sources, retrieved Dec 7, 2026: **iTechGuides** \"Best AI Song Generators in 2026\" (31 tools scored /10, updated Nov 14, 2026), **Official AI Rankings** hands-on scored tests (mid-2026), and **AIWiki**'s best-music-generators guide (verified July 2026).",
      "noteLabel": "Disagreement note",
      "note": "iTechGuides ranks Udio #2 on quality (9.1), while Official AI Rankings drops it behind ElevenLabs because the export freeze makes it \"a demo tool, not a production tool.\" Both agree Suno is #1.",
      "entries": [
        {
          "rank": 1,
          "model": "Suno (v5.5)",
          "maker": "Suno, Inc.",
          "score": "9.3/10 — iTechGuides; 92/100 — Official AI Rankings",
          "url": "https://suno.com",
          "why": "The most convincing AI vocals in the field, a real built-in DAW (Suno Studio), and you can still download what you make.",
          "trend": "Crossed 2M paid subscribers; still the category's pace-setter."
        },
        {
          "rank": 2,
          "model": "ElevenLabs Music (v2)",
          "maker": "ElevenLabs",
          "score": "87/100 — Official AI Rankings (#2); 8.8/10 — iTechGuides",
          "url": "https://elevenlabs.io",
          "why": "Trained on licensed data and cleared for commercial use — the safe pick for ads and brand work.",
          "trend": "Music v2 (May 2026) can switch genres mid-track; the surprise riser of 2026."
        },
        {
          "rank": 3,
          "model": "Udio (Allegro)",
          "maker": "Uncharted Labs",
          "score": "9.1/10 — iTechGuides",
          "url": "https://www.udio.com",
          "why": "Best raw instrumental fidelity and surgical inpainting editing — when you can use it.",
          "trend": "**Downloads frozen** under its Universal Music licensing transition; several reviewers now rank it below ElevenLabs for that reason alone."
        },
        {
          "rank": 4,
          "model": "Mureka",
          "maker": "Mureka",
          "score": "8.9/10 — iTechGuides",
          "url": "https://www.mureka.ai",
          "why": "Strong songs with a genuinely usable free plan.",
          "trend": ""
        },
        {
          "rank": 5,
          "model": "ACE-Step Studio",
          "maker": "ACE-Step (open)",
          "score": "8.7/10 — iTechGuides",
          "url": "https://github.com/ace-step/ACE-Step",
          "why": "The open option punching into the top 5 — free, and you own the pipeline.",
          "trend": "Open music models are closing the gap."
        },
        {
          "rank": 6,
          "model": "Stable Audio 2.5",
          "maker": "Stability AI",
          "score": "Top-5 pick — AIWiki (producers/enterprise)",
          "url": "https://stableaudio.com",
          "why": "Licensed instrumental beds built for producers and enterprise use.",
          "trend": ""
        },
        {
          "rank": 7,
          "model": "Lyria 3",
          "maker": "Google DeepMind",
          "score": "Top-5 pick — AIWiki",
          "url": "https://gemini.google.com",
          "why": "Google's music model, bundled into Gemini and Vertex workflows.",
          "trend": "Lyria 3 / 3 Pro landed Mar 2026."
        },
        {
          "rank": 8,
          "model": "AIVA",
          "maker": "AIVA",
          "score": "Specialist pick — Cocowork (orchestral/film)",
          "url": "https://www.aiva.ai",
          "why": "The orchestral and film-score specialist, with MIDI export for DAW work.",
          "trend": "Long-running niche leader."
        },
        {
          "rank": 9,
          "model": "Mubert",
          "maker": "Mubert",
          "score": "Specialist pick — Cocowork (adaptive/streaming)",
          "url": "https://mubert.com",
          "why": "Adaptive generated music for streams, apps and marketing, with API access.",
          "trend": ""
        },
        {
          "rank": 10,
          "model": "Soundraw",
          "maker": "Soundraw",
          "score": "Specialist pick — Cocowork (royalty-free video)",
          "url": "https://soundraw.io",
          "why": "The simple royalty-free option for YouTube and podcast beds.",
          "trend": ""
        }
      ]
    },
    {
      "slug": "writing",
      "name": "Writing",
      "tile": "writing.webp",
      "blurb": "Creative writing, ranked by human votes on stories and poems.",
      "editorial": false,
      "primary": "LMArena (Arena) Creative Writing leaderboard — pairwise human votes on stories, poems and creative prompts, style-controlled — as republished by BenchLeader, data as of **Dec 7, 2026** (Arena results dated Nov 22, 2026).",
      "cross": "",
      "intro": "",
      "noteLabel": "Disagreement note",
      "note": "On the raw Arena board without style control (via Noometry/GenMagic, same Nov 22, 2026 data), Gemini 4 Carbon leads at 1535 and Fable 5.2 drops to ~1511 — style control is what puts Fable 5.2 on top. OpenAI's best (GPT-6.2 Astra, 1471) sits at #17–22 on this board.",
      "entries": [
        {
          "rank": 1,
          "model": "Claude Fable 5.2",
          "maker": "Anthropic",
          "score": "1525 Elo — LMArena Creative Writing",
          "url": "https://claude.ai",
          "why": "The creative-writing champion: voters pick its stories and poems over everything else.",
          "trend": "Also #1 on the AA Intelligence Index — a rare double crown."
        },
        {
          "rank": 2,
          "model": "Gemini 4 Argon",
          "maker": "Google",
          "score": "1521 Elo — LMArena Creative Writing",
          "url": "https://gemini.google.com",
          "why": "Four points off the lead — effectively a tie at the top.",
          "trend": "The un-style-controlled board flips Argon's sibling Carbon to #1 (1535); see note."
        },
        {
          "rank": 3,
          "model": "Claude Opus 5.5",
          "maker": "Anthropic",
          "score": "1518 Elo — LMArena Creative Writing",
          "url": "https://claude.ai",
          "why": "Anthropic's flagship prose is a hair behind its own Fable line.",
          "trend": ""
        },
        {
          "rank": 4,
          "model": "Gemini 4 Carbon",
          "maker": "Google",
          "score": "1518 Elo — LMArena Creative Writing",
          "url": "https://gemini.google.com",
          "why": "Tied with Opus 5.5 here; #1 on the raw (non-style-controlled) board.",
          "trend": ""
        },
        {
          "rank": 5,
          "model": "Gemini 4 Neon",
          "maker": "Google",
          "score": "1504 Elo — LMArena Creative Writing",
          "url": "https://gemini.google.com",
          "why": "Google places three models in the writing top 5.",
          "trend": ""
        },
        {
          "rank": 6,
          "model": "Claude Fable 5",
          "maker": "Anthropic",
          "score": "1501 Elo — LMArena Creative Writing",
          "url": "https://claude.ai",
          "why": "The first Fable still writes at a top-6 level.",
          "trend": ""
        },
        {
          "rank": 7,
          "model": "Claude Opus 4.6",
          "maker": "Anthropic",
          "score": "1498 Elo — LMArena Creative Writing",
          "url": "https://claude.ai",
          "why": "Older Opus, still elite prose — Anthropic holds half this list.",
          "trend": ""
        },
        {
          "rank": 8,
          "model": "Gemini 4 Hydrogen",
          "maker": "Google",
          "score": "1492 Elo — LMArena Creative Writing",
          "url": "https://gemini.google.com",
          "why": "The smaller Gemini 4 sibling — also the model on Gemini's free tier (see Best Free).",
          "trend": ""
        },
        {
          "rank": 9,
          "model": "Claude Fable 5.1",
          "maker": "Anthropic",
          "score": "1492 Elo — LMArena Creative Writing",
          "url": "https://claude.ai",
          "why": "Tied with Hydrogen; the Fable family's depth is the story of this board.",
          "trend": ""
        },
        {
          "rank": 10,
          "model": "Gemini 3.8 Flash",
          "maker": "Google",
          "score": "1490 Elo — LMArena Creative Writing",
          "url": "https://gemini.google.com",
          "why": "A fast, cheap Flash model out-writing most flagships.",
          "trend": "Flash-class models keep invading the top 10."
        }
      ]
    },
    {
      "slug": "best-free",
      "name": "Best Free",
      "tile": "best-free.webp",
      "blurb": "The best AI you can use for $0 — ranked by what the free plan really includes.",
      "editorial": true,
      "primary": "",
      "cross": "",
      "intro": "**⚠️ Editorial ranking — no public leaderboard ranks free tiers.** Ranked on what the free plan actually includes (per each vendor's own pages, as checked by TechPilot, Dec 3, 2026, and Grovant, Dec 1, 2026) weighted by the strength of the model you get for $0 (Arena/AA scores cross-referenced). Retrieved Dec 7, 2026.",
      "noteLabel": "Note",
      "note": "Free tiers change constantly and most vendors don't publish exact limits; the inclusions above are as documented on Dec 1–3, 2026. Google Flow (50 free video credits/day, per TechPilot) is the notable free *video* extra.",
      "entries": [
        {
          "rank": 1,
          "model": "ChatGPT Free",
          "maker": "OpenAI",
          "score": "Unlimited everyday chat (GPT-6), web search, file uploads, image creation — TechPilot's #1 free pick",
          "url": "https://chatgpt.com",
          "why": "The most complete free AI for most people: chat, search, images and files in one place.",
          "trend": "Free tier keeps absorbing paid features."
        },
        {
          "rank": 2,
          "model": "Gemini (free)",
          "maker": "Google",
          "score": "Gemini 4 Hydrogen, Deep Research, image generation/editing, Gemini Live, Canvas, 15 GB storage",
          "url": "https://gemini.google.com",
          "why": "The most generous free plan of the big three — Deep Research free is unmatched.",
          "trend": "Grovant rates it the best free chatbot outright; Hydrogen scores 1492 on Arena Creative Writing."
        },
        {
          "rank": 3,
          "model": "Claude Free",
          "maker": "Anthropic",
          "score": "Sonnet/Haiku models, web search, Artifacts, Projects; limits reset every 5 hours",
          "url": "https://claude.ai",
          "why": "The free pick for writing and long documents — frontier prose quality at $0.",
          "trend": "Free tier now includes connectors and file creation."
        },
        {
          "rank": 4,
          "model": "DeepSeek",
          "maker": "DeepSeek",
          "score": "V4.1 Flash (and V4 Pro per TechRadar) chat, no paid chat plan, no published cap",
          "url": "https://chat.deepseek.com",
          "why": "The only major chatbot with nothing to upsell — free, full-strength reasoning.",
          "trend": "Its open-weights sibling scores 66.4 on the BenchLeader open index (see Open Source)."
        },
        {
          "rank": 5,
          "model": "Microsoft Copilot (free)",
          "maker": "Microsoft",
          "score": "Chat, web-grounded answers, image creation, free Office apps on the web",
          "url": "https://copilot.microsoft.com",
          "why": "Best free option for Windows/Office users.",
          "trend": ""
        },
        {
          "rank": 6,
          "model": "Perplexity (free)",
          "maker": "Perplexity",
          "score": "3 Pro Searches/day, 1 Research query/month, cited answers",
          "url": "https://www.perplexity.ai",
          "why": "The free research tool — answers with sources you can check.",
          "trend": ""
        },
        {
          "rank": 7,
          "model": "Grok (free tier)",
          "maker": "xAI",
          "score": "Limited free tier on grok.com; paid from $8/mo",
          "url": "https://grok.com",
          "why": "Free access to xAI's models and X's live conversation.",
          "trend": "Pricing restructured Oct 2026."
        },
        {
          "rank": 8,
          "model": "Mistral (Le Chat, free)",
          "maker": "Mistral AI",
          "score": "Free plan with messages, web search, coding sessions, image gen, 100+ connectors",
          "url": "https://chat.mistral.ai",
          "why": "The European option — fast, capable, generous connectors on free.",
          "trend": "Renamed from Le Chat in 2026."
        },
        {
          "rank": 9,
          "model": "Meta AI",
          "maker": "Meta",
          "score": "Free inside WhatsApp, Instagram and Facebook; Muse models",
          "url": "https://www.meta.ai",
          "why": "Zero-install AI where billions already chat.",
          "trend": "Paid Meta One tier ($7.99) now exists above the free core."
        },
        {
          "rank": 10,
          "model": "Duck.ai",
          "maker": "DuckDuckGo",
          "score": "Free chat with frontier models, no account required",
          "url": "https://duck.ai",
          "why": "The privacy pick: real models, no sign-up, no chat retention pitch.",
          "trend": ""
        }
      ]
    },
    {
      "slug": "open-source",
      "name": "Open Source",
      "tile": "open-source.webp",
      "blurb": "Open-weights models, ranked on 305 reconciled benchmarks.",
      "editorial": false,
      "primary": "BenchLeader \"Best open-weights LLM\" index (reconciles 305 benchmarks from 52 publishers; downloadable-weights models only), data as of **Dec 7, 2026**.",
      "cross": "Artificial Analysis Intelligence Index v5 open-weights scores (via LMSpedia, Dec 4, 2026).",
      "intro": "",
      "noteLabel": "Disagreement note",
      "note": "The two indexes crown different Moonshots — BenchLeader's composite puts Kimi K3 first (71.6), while Artificial Analysis has no v5 score listed for K3 and rates K3.1 Pro the top open model (~46–47). Practical self-hosting picks differ again: Unite.AI's December list leads with Qwen3.8-27B and Gemma 4 (smaller, Apache 2.0, actually runnable), and GeoToolbox picks GLM-5.3 for agentic coding — the giants at the top of this table need serious hardware.",
      "entries": [
        {
          "rank": 1,
          "model": "Kimi K3",
          "maker": "Moonshot AI",
          "score": "71.6 — BenchLeader Open-Weights Index",
          "url": "https://huggingface.co/moonshotai",
          "why": "The strongest downloadable model on independent benchmarks right now.",
          "trend": "2.8T parameters — downloadable, but server-farm scale to run."
        },
        {
          "rank": 2,
          "model": "Kimi K3.1 Pro",
          "maker": "Moonshot AI",
          "score": "71.5 — BenchLeader Open-Weights Index",
          "url": "https://huggingface.co/moonshotai",
          "why": "A statistical tie with K3 here — and the AA Index leader (see note).",
          "trend": "**#1 open model on the AA Intelligence Index v5 at ~46–47.**"
        },
        {
          "rank": 3,
          "model": "Hy4",
          "maker": "Tencent",
          "score": "67.6 — BenchLeader Open-Weights Index",
          "url": "https://huggingface.co/tencent",
          "why": "Frontier-class open weights under Apache 2.0 — the most permissive license at this level.",
          "trend": "Tencent's Hy line arrived at the top fast."
        },
        {
          "rank": 4,
          "model": "DeepSeek V4.1 Flash 1017",
          "maker": "DeepSeek",
          "score": "66.4 — BenchLeader Open-Weights Index",
          "url": "https://huggingface.co/deepseek-ai",
          "why": "MIT-licensed, 202 tok/s, $0.525/M — the speed-and-price king of the top tier.",
          "trend": "DeepSeek remains the value benchmark for open weights."
        },
        {
          "rank": 5,
          "model": "Muse Spark Open",
          "maker": "Meta",
          "score": "65.3 — BenchLeader Open-Weights Index",
          "url": "https://www.meta.ai",
          "why": "Meta's open Muse variant is the fastest of the top 15 (209 tok/s).",
          "trend": "Meta split Muse into closed flagship + open release."
        },
        {
          "rank": 6,
          "model": "Step 5",
          "maker": "StepFun",
          "score": "65.1 — BenchLeader Open-Weights Index",
          "url": "https://www.stepfun.com",
          "why": "StepFun's agentic open model, tied with GLM 5.3 Flash.",
          "trend": "Also appears on the main Arena board (1444 Elo)."
        },
        {
          "rank": 7,
          "model": "GLM 5.3 Flash",
          "maker": "Z.ai (Zhipu AI)",
          "score": "65.1 — BenchLeader Open-Weights Index",
          "url": "https://huggingface.co/zai-org",
          "why": "MIT-licensed multimodal coder at $0.238/M — cheapest strong open model here.",
          "trend": "The full GLM-5.3 (custom license) is #11 at 63.5."
        },
        {
          "rank": 8,
          "model": "Inkling 2 Small",
          "maker": "Thinking Machines",
          "score": "64.8 — BenchLeader Open-Weights Index",
          "url": "https://thinkingmachines.ai",
          "why": "A top-10 open debut from Thinking Machines.",
          "trend": "New entrant in late 2026."
        },
        {
          "rank": 9,
          "model": "Kimi K2.6",
          "maker": "Moonshot AI",
          "score": "64.4 — BenchLeader Open-Weights Index",
          "url": "https://huggingface.co/moonshotai",
          "why": "Moonshot places three models in the open top 10.",
          "trend": "The K2 line is being eclipsed by K3 but still ranks."
        },
        {
          "rank": 10,
          "model": "Hy4 Preview",
          "maker": "Tencent",
          "score": "63.6 — BenchLeader Open-Weights Index",
          "url": "https://huggingface.co/tencent",
          "why": "The preview build of Hy4 still holds a top-10 slot on its own.",
          "trend": "Superseded by the full Hy4 at #3."
        }
      ]
    }
  ],
  "sources": [
    "LMArena / Arena leaderboards (Text, Creative Writing, Text-to-Image, Text-to-Video, Image-to-Video) — via BenchLeader (benchleader.com), Benchmark Almanac (benchmarkalmanac.com, read Dec 6, 2026), GenMagic, Noometry, 17NAS, Trendarium.",
    "Artificial Analysis — Intelligence Index v5 (v5.0.1/v5.0.2), Safety Index, FrontierCode 2.0, Image Arena — via BenchLeader, AIVerso, LMSpedia, data.prompt20.com.",
    "SWE-bench Verified — via iternal.ai synchronized dataset (Dec 7, 2026) and Epoch AI Benchmarking Hub (via BenchLeader).",
    "BenchLeader — Best Open-Weights LLM index (Dec 7, 2026).",
    "Music (editorial): iTechGuides (updated Nov 14, 2026), Official AI Rankings (mid-2026), AIWiki (July 2026), Cocowork (Aug 2026).",
    "Best Free (editorial): TechPilot (Dec 3, 2026), Grovant (Dec 1, 2026), Simular, MasaI School (Dec 3, 2026) — all citing vendors' own plan pages."
  ]
};
