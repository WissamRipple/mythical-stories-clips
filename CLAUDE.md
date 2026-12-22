# Making one short, start to finish

One run makes and publishes ONE video. The channel owner has asked for this to run without approvals.
Everything needed is in this repository. Do not install packages or download anything.

## 1. Check first
- Read `published.json`. The owner wants one video a day. If an entry already carries today's date (Europe/Stockholm), stop: the day is done.
- Read `pending.json`: finished episodes that wait for an upload. If it holds any, take the OLDEST: run `render` for it, then do step 6 with it, and end the run there. Make no new episode in that run. If the upload limit is still reached, stop.
- Only when `pending.json` is empty: make a new episode with steps 2-6.
- The uploading service allows few uploads a day on its free plan (one a day in December 2026, reset at 09:00 Swedish time). The queue makes this work by itself: do not look for another way to upload.
- Never repeat a topic in `published.json` or `pending.json`. Do not use the mood or main colours of the latest two entries. Change era, place and kind of subject from the latest three.

## 2. Pick a true story
Any subject that is true and surprising: history, inventions, science, nature, space, exploration, odd laws, lost objects, strange accidents.
- It must have one clear twist that can be said in one sentence, and things that can be drawn (a machine, an animal, a building, a journey).
- Leave out: living people, events after 1970 that hurt people, current politics, wars still argued about, religion as the subject, crimes against children, suicide, medical advice, gore, brands and copyrighted characters.
- Death may be mentioned in a plain sentence. Never show bodies, blood or anyone being hurt.
- Check EVERY number, name and date with web search in at least two independent sources. If sources disagree, say "about" or leave it out. If the story turns out to be a myth, choose another. List the links in `sources`.

## 3. Write `episodes/<slug>/script.json`
Copy the shape of `episodes/emu-war-1932/script.json`.
- 7-9 scenes, 90-120 spoken words, 35-50 seconds. British narrator, short plain sentences of at least 5 words (very short ones sound clipped).
- Scene 0 is the hook: the strangest true fact, said at once. No "did you know", no greeting, no "like and subscribe".
- The end pays off the hook.
- `title`: under 70 characters, true, ends with ` #shorts`. `description`: 1-2 sentences and 3 hashtags.
- `music.mood`: epic, playful, tense, mystery, solemn, wonder. `sfx` types are listed in `SFX` in `studio/sound.py`; keep gains 0.4-0.9.
- `python3 studio/make.py <slug> plan` checks it and prints when each line is spoken. Names it does not know must be written `[Name](/ipa/)` in British sounds, e.g. `[Vasa](/vˈɑːsə/)`. Symbols used: A=ay I=eye Q=oh W=ow Y=oy, ʤ=j ʧ=ch, ˈ before the stressed vowel.

## 4. Draw `episodes/<slug>/scenes.js`
`episode([ (t, L, T) => {...}, ... ])`, one function for each scene: `t` = seconds into the scene, `L[j].s` / `L[j].e` = when line j starts / ends, `T` = scene length. Tie every movement and caption to `L`, not to fixed seconds.
- Read `studio/engine.js` first. It has: `sky sun moon stars hills ground sea wheat tree bush house town crowd person wheel puffs rain flames gulls flag`, captions `cap small big stamp bracket count`, easing `pr es eo ei back mix`, colours `P`, repeatable randomness `rnd(i)` (never `Math.random`).
- Draw the subject itself by hand, with real, recognisable detail and carved lines, like `emu()` and `lewis()` in the emu episode and the ship in `examples/vasa-1628-scenes.js`. This is what makes the video worth watching. Do not make a video of text on backgrounds.
- Something must move in every scene. Vary the shots: wide, close, from the side, cutaway, counter, map.
- Keep the look: flat linocut poster, limited palette, paper grain. Give each episode its own colours.
- Safe area: captions between y 200 and 620; nothing important below y 1560 or right of x 930 between y 900 and 1560 (YouTube's buttons). Captions 2-6 words a line, at most two lines, 104-170 px, dark ink on light skies, cream on dark. Mark key words with `*stars*`.
- Captions say the same facts as the voice, shorter.

## 5. Look, fix, render
1. `python3 studio/make.py <slug> sheet`, then open `build/<slug>/sheet.jpg` and look at every frame: text cut off or on top of a drawing, unreadable colours, odd anatomy, empty scenes. Fix and repeat until it is as good as the emu episode. Use `stills` for a closer look.
2. `python3 studio/make.py <slug> render` (about 2 minutes; give the command 10).

## 6. Publish
1. Commit `episodes/<slug>` to `main` and push.
2. `studio/publish.sh <slug>` prints a link.
3. Windsor.ai for Social Media, `youtube_upload_video`: account `247834` (channel MythicalStories), `video_url` = the link, title, description and tags from the script, `category_id` "27", `made_for_kids` false, `privacy_status` "public".
4. After a successful upload: add the entry (date, slug, topic, video_id, mood, palette) to `published.json`, remove the slug from `pending.json`, commit and push.
5. If the answer is that the daily upload limit is reached: add the entry (slug, topic, mood, palette, made) to `pending.json` if it is not there, commit and push. This is normal, not an error.

If the upload fails for any other reason, try once more. Then stop, do not add the entry, and say in one sentence what is wrong. Never upload the same video twice, and never publish something that failed the checks above. A missed video is better than a wrong one.

Finish with one short sentence in Swedish: the title and the link.
