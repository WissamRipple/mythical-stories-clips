# Making one short, start to finish

One run makes and publishes ONE video. The channel owner has asked for this to run without approvals.
Since 24 December 2026 the channel makes ONLY Greek myths, in English, four times a week. The older episodes in this repository are true events: they are old, in look as well as subject: `episodes/argos-waited` is the model now.
Everything needed is in this repository. Do not install packages or download anything.
Steps 1-6 are for the shorts. The weekly LONG video (Saturdays) has its own part at the end, "The weekly long video". Only a run that was asked for the long video uses it; such a run skips steps 1-4.

## 1. Check first
- Read `published.json`. The owner wants at most one video a day, on Mondays, Wednesdays, Fridays and Sundays. If an entry already carries today's date (Europe/Stockholm), stop: the day is done.
- Read `pending.json`: finished episodes that wait for an upload. If it holds any, take the OLDEST: run `render` for it, then do step 6 with it, and end the run there. Make no new episode in that run. If the upload limit is still reached, stop.
- Only when `pending.json` is empty: make a new episode with steps 2-6.
- The uploading service allows few uploads a day on its free plan (one a day in December 2026, reset at 09:00 Swedish time). The queue makes this work by itself: do not look for another way to upload.
- Never repeat a topic in `published.json` or `pending.json`. Do not use the mood or main colours of the latest two entries. Change the kind of story from the latest three (a trick, a contest, a journey, a curse, a love story, a monster, a bargain).

## 2. Pick a Greek myth
Only Greek mythology. The 47 myths from spring 2026 had a typical (median) 904 views; the later history clips had 71. `myths_done.json` lists them with their views.
- What worked best: one person's drama told as if it happened today, such as a boast, a broken promise, a bargain with a small mistake, a jealous god. Pick stories like that.
- Do not repeat a myth in `myths_done.json` that has 100 views or more. One with fewer than 100 may be told again with a new angle, a new title and new drawings, at most every fourth video.
- It must have one clear twist that can be said in one sentence, and things that can be drawn (a creature, a ship, a machine, a palace, a journey).
- Give each video its own point of view, something the usual retellings leave out: what the loser thought, the detail in the ancient text that changes the story, why the Greeks told it, who was really to blame. Say it plainly in the script and put it in `topic`. A bare retelling is not enough: YouTube does not pay for videos that look mass-produced.
- Do not use one fixed template. Vary the opening, the number of scenes, the shots, the pace and the ending from the latest three.
- Check the myth in at least two sources, and at least one must be an ancient text in translation (Homer, Hesiod, Apollodorus, Ovid, Euripides and others, for example on theoi.com or perseus.tufts.edu). Get names, family ties and the order of events right. Where versions differ, choose one and say "in one version" if it matters. Never present a myth as real history. List the links in `sources`.
- Leave out: sexual violence, nudity, incest as the subject, suicide, harm to children shown or dwelt on, gore. Many myths hold such things: choose another myth, never a softened version that lies. Death may be mentioned in a plain sentence. Never show bodies, blood or anyone being hurt.
- Draw your own gods and heroes. Do not copy the look of any film, game, series or comic.

### No AI in the shorts
The owner decided on 28 December 2026: the shorts are pure myths. The series "The Greeks Feared AI First" ended after part 2 (Talos, Midas). No mention of AI, robots, computers or technology in the script, captions, drawings, title, description, tags or hashtags, and no `series` field. The myths that were planned for it (the golden maidens of Hephaestus, Pandora, Daedalus and Icarus, Pygmalion, Prometheus) may be told as ordinary myths, under the same rules as all others.

## 3. Write `episodes/<slug>/script.json`
Copy the shape of `episodes/argos-waited/script.json`. It must have `"look": "cast"`.
- 7-10 scenes, 90-120 spoken words, 35-50 seconds. British narrator, short plain sentences of at least 5 words (very short ones sound clipped).
- Scene 0 is the hook: the strangest thing in the myth, said at once. No "did you know", no greeting, no "like and subscribe".
- The end pays off the hook.
- `title`: under 70 characters, honest, ends with ` #shorts`. The best titles named no one and teased the drama, such as "This King Outsmarted Death Twice And Paid Forever". `description`: 1-2 sentences, the ancient source it comes from, and 3 hashtags with #greekmythology among them.
- Greek names are often missing from the voice's word list. Write them as below, and check the plan's output for each one.
- `music.mood`: epic, playful, tense, mystery, solemn, wonder. `sfx` types are listed in `SFX` in `studio/sound.py`; keep gains 0.4-0.9.
- `python3 studio/make.py <slug> plan` checks it and prints when each line is spoken. Names it does not know must be written `[Name](/ipa/)` in British sounds, e.g. `[Vasa](/vˈɑːsə/)`. Symbols used: A=ay I=eye Q=oh W=ow Y=oy, ʤ=j ʧ=ch, ˈ before the stressed vowel.

## 4. Draw `episodes/<slug>/scenes.js`
The owner decided on 1 January 2027: the old flat figures were too impersonal. Every short is now told through FACES, in the soft painted look of `episodes/argos-waited`. That episode is the model: look at its `sheet` and read its `scenes.js` before you start. The older episodes are not models for the look any more.
`episode([ (t, L, T) => {...}, ... ])`, one function for each scene: `t` = seconds into the scene, `L[j].s` / `L[j].e` = when line j starts / ends, `T` = scene length. Tie every movement and caption to `L`, not to fixed seconds.
- Read `studio/cast.js` (the guide is at the top) and `studio/engine.js`. Cast: `face bust man3 dog dogLie furBody hand3 limb3 cloth`, feelings `sad joy fear anger tender proud tired shock` that can be mixed, `look` for the eyes, `yaw pitch roll` for the head, `tear`, `age`, `talk(L[j],t)` for a mouth that follows the voice. Places and light: `set light dark motes wall3 cam3`. Put every figure inside `shadowed(() => ...)`, and far or near ones inside `soft(() => ..., px)`.
- People first. At least half of the shots are close-ups or half figures where the viewer can read a face. Every scene must answer: what does this person feel NOW, and what changes in the face while we watch? Turn the head, move the eyes before the head, let a smile fade, let a hand stop half way. Let people look at each other, and at least once straight at the viewer.
- Give each main person one look that is theirs alone (hair, beard, colour of cloth, eyes) and keep it through the whole video. Mix ages, skin tones and hair. Animals and monsters get faces and feelings too: draw new ones in the same soft way, and add good ones to `cast.js` for later.
- Show the moment itself, not a symbol of it. No diagrams, icons, numbers in circles or text on props.
- Light tells the mood: one warm or cold source in each place, blurred background behind close-ups, dust or sparks in the air, a slow camera move with `cam3`. Paint each place once with `set`.
- No black outlines, no flat single-colour shapes. Give each episode its own colours and its own places; do not reuse whole scenes from an earlier one.
- Safe area: captions between y 190 and 620, never over a face; nothing important below y 1560 or right of x 930 between y 900 and 1560 (YouTube's buttons). Captions 2-6 words, at most two lines, 110-150 px, cream and gold with a soft shadow (`say` in the model episode). Mark key words with `*stars*`.
- Captions say the same facts as the voice, shorter.

## 5. Look, fix, render
1. `python3 studio/make.py <slug> sheet`, then open `build/<slug>/sheet.jpg` and look at every frame: text cut off or on top of a drawing, unreadable colours, odd anatomy, a hand over a face, eyes that look the wrong way, stiff or blank faces, empty scenes. Fix and repeat until it is as good as the Argos episode. Use `stills` for a closer look.
2. `python3 studio/make.py <slug> render`. The painted look takes about 10-15 minutes: run it in the background and wait for it, or run it again if it is cut off; finished scenes are kept.

## 6. Publish
1. Commit `episodes/<slug>` to `main` and push.
2. `studio/publish.sh <slug>` prints a link.
3. Windsor.ai for Social Media, `youtube_upload_video`: account `247834` (channel MythicalStories), `video_url` = the link, title, description and tags from the script, `category_id` "27", `made_for_kids` false, `privacy_status` "public".
4. After a successful upload: add the entry (date, slug, topic, video_id, mood, palette) to `published.json`, remove the slug from `pending.json`, commit and push.
5. If the answer is that the daily upload limit is reached: add the entry (slug, topic, mood, palette, made) to `pending.json` if it is not there, commit and push. This is normal, not an error.

If the upload fails for any other reason, try once more. Then stop, do not add the entry, and say in one sentence what is wrong. Never upload the same video twice, and never publish something that failed the checks above. A missed video is better than a wrong one.

Finish with one short sentence in Swedish: the title and the link.

# The weekly long video
One 5-8 minute video in 16:9 every Saturday, not a short: a REAL event that shows a danger of AI, told on its own, or three or four that belong together. The owner decided on 28 December 2026: PURE AI, no myths. No Greek or Roman gods, stories, names, temples, columns, key patterns or chariots in the script, the drawings, the title, the tags or the thumbnail. He also uploads these videos HIMSELF: the run makes the files and sends them to him, and never uploads a long video.
The model episode is `episodes/long-02-four-true-cases`: pure AI, dark and frightening. Look at its `sheet` before you start. (`long-01-escaped-test` and `long-02-nine-seconds` are older and mix in a myth: do not copy them.)
The owner wants these videos SCARY. The fear must come from what is true: exact quotes from the machines and the companies, the numbers, the silence after them, the darkness of the pictures. Never from exaggeration, invented quotes, shock pictures or claims about the future. Say the balancing facts too, in one plain sentence each; they make the rest believable.

## L1. Check first
- Stop if `published.json` already has an entry with `"format": "long"` from the last 5 days. Never repeat an event.

## L2. Choose a real event
- Documented, recent if possible, with a clear story: who, what, when, how it was found, what changed. Search for the newest AI incidents (for example metr.org/agent-incidents, oecd.ai/en/incidents, incidentdatabase.ai) and pick the one with the best evidence and the best story.
- At least one FIRST-HAND source (the company's own report, a court ruling, an authority, a research paper) and one independent source. News articles alone are not enough. Entries in incident lists are only leads: read what they point to.
- Every number, date and quote must be in a source you have read in this run. Where sources disagree, say so in the video or leave it out. Say "according to" when only one side claims it.
- Be fair. Tell what went wrong and what worked. Vary the companies: do not go after the same one twice in a row, and treat Anthropic, which makes the model that writes these videos, exactly like the others. If Anthropic or its competitors are part of the story, say in the video and in the description that it was made with Claude, by Anthropic.
- Leave out: private people's names, victims who are children, suicide and self-harm, party politics and elections, wars, accusations that are not proven, instructions that would help anyone repeat an attack. Company names are fine; no logos and no lookalikes of real people.
- No predictions stated as facts. The video shows a real danger and also what can be done about it, briefly.
- If no event passes these checks, make nothing and say so.

## L3. Find the angle
One clear idea that the viewer takes away, said in one sentence (long-02: an instruction is advice, not a lock). Explain the technology it rests on in plain words, with an everyday comparison (keys, doors, forms, traffic), so that someone who knows nothing about AI can follow. More facts, no filler: what happened step by step, how it works, why nobody stopped it, how common it is if a source says so, what changed, what the viewer can do.

## L4. Script and drawings
- `"format": "long"`, 18-26 scenes, 750-1100 spoken words. Hook in the first 10 seconds, title card, the event, how the technology works, the turn, who or what was to blame, what changed, what can be done, one question for the viewer. Vary this order between episodes.
- `chapters` (scene number: name), `music.sections`, `sources`, and in `description` the words CHAPTERS_HERE and SOURCES_HERE plus a paragraph on how the video was made and one on what is uncertain.
- Voicing takes about 10 minutes the first time. Run `plan` in the background with a long timeout; it keeps what is finished.
- Draw with `studio/engine.js` and `studio/wide.js` (1920x1080): `cam room hatch rack bot board note shelves gate key maze owl timeline alarmBell temple column coast warship wing flyer daedalus minos src glow grad carve`. That list also holds Greek props from the older episodes (`maze temple column coast warship wing flyer daedalus minos`, the chariot, the sun god): leave them out. Use the dark set instead: `agent` (the channel's figure for an AI agent: tall, thin, a screen for a face, with the faces cursor, smile, mask, eye, no, ok, ask, off), `face tank corridor cctv breaker mail logList dim floorD vignette N0`. Not `bot`. Add new props for the new subject to `wide.js`; every episode needs at least four things drawn for it alone. Do not reuse whole scenes from an earlier episode.
- Captions 84-150 px at the top or beside the drawing (`cap` takes `x` and `w`), sources small at the bottom left with `src`. Something moves in every shot, and a shot lasts at most about 8 seconds.
- `thumbnail(() => {...})`: one big figure, at most five words, readable at stamp size.

## L5. Look, fix, render
`sheet` gives several pictures: look at all of them, fix, repeat. `thumb`, look at it. `render` takes 20-40 minutes: run it in the background with a long timeout and wait for it, or run it again if it is cut off; finished scenes are kept. The file must stay under 95 MB.

## L6. Hand over (no upload)
1. Commit the episode and push. Do not run `studio/publish.sh` and do not call `youtube_upload_video`.
2. Send the owner three files with `SendUserFile`: the video, `thumb.jpg`, and a text file with title, tags and the description from `python3 studio/make.py <slug> desc`.
3. Log it in `published.json` with `"format": "long"`, `event`, `"video_id": ""` and `"note": "The owner uploads this one himself. Do not upload it again."`, commit and push.
4. Notify him that the video is ready. In the closing message, in Swedish: the title, the event, the category Education, not made for kids, that image and voice are made with AI, and anything uncertain about the facts.
A missing video is better than a wrong one.
