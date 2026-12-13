// The reading for the person doing the plan. Worksheets, the ladder and the schedule are interactive
// in the app, so they are not repeated here.
//
// Tokens: {SUP} support person's name. Page flag `sup: true` hides the page when nobody is set up as a
// support person. A line that starts with `~sup ` is kept only when there is a support person; `~solo `
// only when there isn't. See learn.js.

export const MY_GUIDE = [
  {
    id: "start",
    title: "How this works",
    blurb: "The 8 weeks at a glance",
    md: `
This is an 8-week plan you can do at home for OCD and complex PTSD (CPTSD). If only one of the two fits you, use the parts that do and skip the rest. It uses the same methods therapists use: exposure and response prevention (ERP) for OCD, and the skills-first approach used for CPTSD, with pieces from cognitive processing therapy (CPT) and EMDR self-help.

It is written from scratch, not copied from any book. *Getting Over OCD* (Jonathan Abramowitz), *The OCD Workbook* (Bruce Hyman and Cherry Pedrick) and *Getting Past Your Past* (Francine Shapiro) go deeper if you can get them; libraries usually carry them.

**The shape of the 8 weeks:**

1. **Weeks 1–2:** learn the loop, map your OCD, build your ladder, start the daily window, set up the calming skills.
2. **Weeks 3–4:** first exposures from the bottom of the ladder, shrink the window, practise grounding.
3. **Weeks 5–6:** move up the ladder, add imaginal exposure, start the stuck-point worksheets.
4. **Weeks 7–8:** top of the ladder, a plan for after.

~solo **On your own or with someone:** you can do all of this alone. If someone close to you wants to help, add their name in Settings. They get their own short side of the app, and the Check-in tab becomes a weekly check-in for both of you.
~sup **With {SUP}:** {SUP} has their own short side of this app, and the Together tab runs a weekly check-in for both of you.

**How the app walks you through it:** the Today tab shows this week's steps. Each step has a button that opens the reading, worksheet or tool it needs. The Calm button at the top is there any time.

**What it can't do:** it can't adjust itself to you the way a therapist can, and it isn't a diagnosis. "Setbacks and getting stuck" says what to do if you stall.`,
  },
  {
    id: "loop",
    title: "The OCD loop",
    blurb: "Why doing the compulsion makes it stronger",
    md: `
OCD keeps going because the thing that brings relief is the same thing that makes it stronger.

1. **Trigger.** Something happens or you notice something: a door you can't remember locking, a doorknob, a stray thought, a late reply, even a quiet day.
2. **Scary thought.** A "what if" arrives with a feeling of urgency, as if it has to be settled now.
3. **Anxiety.** Discomfort rises and feels like it will keep rising.
4. **Compulsion.** You do something to make it stop: check, wash, review, ask, repeat, analyse, avoid.
5. **Relief.** The anxiety drops, for a while.
6. **The lesson.** Your brain files it as "that thought was dangerous, and what I did saved me." The next trigger hits sooner and harder.

**Why ERP works.** If you don't do the compulsion, the anxiety still comes down on its own. It peaks and fades, usually within 20 to 45 minutes. Each time, your brain learns a new lesson: "I can feel this, and nothing has to be done."

**Three things to hold onto:**

- **The goal isn't to stop the thoughts.** It's to change what you do when they arrive.
- **The goal isn't certainty.** Nothing gives 100%. Living with "maybe" is the skill.
- **The goal isn't to feel calm during exposures.** Anxiety during an exposure means it's working.

**How CPTSD fits in.** When the alarm was set by real past harm, checking can feel like protection rather than a habit. Both can be true: it protected you once, and it keeps the loop running now.

**Real concerns versus the loop.** ERP works on the checking pattern, not on whether a worry is true. Real concerns still get a lane: the weekly check-in, and, if one big question keeps looping, a decision date you set in Settings.`,
  },
  {
    id: "map",
    title: "Mapping your OCD",
    blurb: "Notice before you change",
    md: `
Before you change the loop, get a clear picture of it. Spend three or four days just noticing. Use Worksheets A, B and C in Tools as things come up.

**Obsessions** are thoughts, images, doubts or urges that show up uninvited and bring anxiety, often starting with "what if." The themes vary a lot from person to person:

- Contamination, germs, illness
- Harm: "what if I hurt someone, or let harm happen?"
- Responsibility and mistakes: "what if I left something on, or missed something?"
- Unwanted violent, sexual or religious thoughts
- Relationships and "is this right?"
- Order, symmetry, or things feeling "just right"
- Health and body sensations
- Morality, identity, and "what kind of person am I?"

The theme can differ and the loop is the same. An unwanted thought doesn't say anything about you; having it is what OCD does.

**Compulsions** are what you do to get rid of the anxiety:

- **Checking:** doors, stoves, locks, phones, messages, records, apps, your own memory.
- **Washing and cleaning:** more, or in a set way, than the situation needs.
- **Reviewing:** going back over a conversation, an event, a timeline.
- ~sup **Reassurance:** asking {SUP}, friends or family, searching online, or asking an AI chatbot to tell you it's fine.
- ~solo **Reassurance:** asking friends or family, searching online, or asking an AI chatbot to tell you it's fine.
- **Repeating, ordering, counting** until it feels right.
- **Mental compulsions:** replaying, analysing, building the case, arguing both sides, mentally "undoing" a thought.
- **Avoidance:** staying away from places, topics, objects or times that set it off.

Mental compulsions count as much as physical ones. They're easy to miss because nobody sees them.

**When you're done:** look at which compulsions eat the most minutes, which fear sits under most of them, and which triggers come up most. Your ladder gets built from those.`,
  },
  {
    id: "ladder",
    title: "Building the ladder",
    blurb: "Easiest to hardest",
    md: `
The ladder is 15 to 20 situations, ranked from easiest to hardest to face without doing the compulsion. You start at the bottom and climb one rung at a time.

| Rating | What it feels like |
| --- | --- |
| 0 | Completely calm |
| 25 | Noticeable, easy to carry |
| 50 | Hard, but you could stay with it |
| 75 | Very hard; the urge is loud |
| 100 | The worst you can imagine |

**How to build it:**

1. For each trigger or compulsion on your worksheets, write a situation where you'd face it *and not do the compulsion*.
2. Make versions at different strengths: how long you wait, where you are, how much of it you face.
3. Rate each one 0–100.
4. Aim for a few at every level, not big jumps.
5. If something is a 100 with nothing below it, break it into smaller pieces.

The Ladder tool has example rungs for four themes: checking, washing and contamination, reassurance and mental reviewing, and unwanted thoughts. Load the set closest to yours, then change the rungs to fit you. Delete the ones that don't apply.

**Where to start:** the first rung you can face at around 30 to 40.`,
  },
  {
    id: "exposure",
    title: "Doing an exposure",
    blurb: "Before, during, after",
    md: `
One exposure a day, 30 to 60 minutes, on the same rung until it drops under 25. That usually takes 3 to 7 days per rung. The Exposure tool walks you through it and asks for your rating every 5 minutes.

### Before

1. Pick the rung and how long.
2. Rate how upset you expect to be.
3. Decide what you won't do: no checking, washing, asking, reviewing, mental arguing, or distracting yourself on purpose.

### During

1. Face it on purpose. Let the thought be there.
2. When the urge comes, name it: "That's the urge to ___." Don't argue with it and don't obey it.
3. If your mind starts reassuring you, answer with "Maybe it is, maybe it isn't."
4. Stay until the anxiety drops by about half from its peak, or the time is up.

### After

1. No checking, washing or reviewing for at least an hour.
2. Note how bad it actually was versus what you expected, and one line on what you learned.

### Rules that make it work

- **Same rung, daily, until it's easy.**
- **No hidden safety moves.** Holding the phone "just in case," carrying sanitiser, or planning to check later count as compulsions.
- **Spikes are normal** in the first 10 minutes.
- **If it never drops,** the rung is too high. Go back one or make it smaller.
- **If you do the compulsion,** don't punish yourself. Redo the exposure as soon as you can.`,
  },
  {
    id: "rp",
    title: "The rest of the day",
    blurb: "Window, delay, reassurance",
    md: `
Exposures are the practice; response prevention is the other 23 hours. Every compulsion you skip or delay is a small exposure.

### The daily window

One fixed time each day for anything to do with the main worry. The Window timer in Tools sets the length for your week: 30 minutes in weeks 1–2, 20 in weeks 3–4, 15 in weeks 5–6, 10 in weeks 7–8.

When the urge hits outside it, say "Not now. At [time]," and go back to what you were doing. When the window comes, you may use it but don't have to. When it ends, stop, even mid-thought.

### Delay when you can't skip

Use the Delay timer: 5 minutes, then 15, then 30, then an hour. Often the urge passes before the time is up. You can also **shorten** a compulsion (once instead of three times) or **change** it (a different way, on purpose).

### Reassurance

~sup Asking for reassurance feeds the loop the same way checking does. That includes asking {SUP}, friends, searching, or asking an AI chatbot to go back over things with you.
~solo Asking for reassurance feeds the loop the same way checking does. That includes asking friends or family, searching, or asking an AI chatbot to go back over things with you.

- **New question:** it gets a real answer.
~sup - **Same question again, in any wording:** say "I'm wanting to ask again" instead. {SUP} responds to you, not the question, and stays close. If you can't hold back, ask; they answer briefly and kindly.
~solo - **Same question again, in any wording:** don't ask. Tell yourself "I'm wanting to ask again," then delay or ground instead.

### Mental compulsions

1. **Notice it.** "I'm reviewing."
2. **Don't finish it.** Stop mid-review, on purpose.
3. **Answer with uncertainty:** "Maybe, maybe not. I'm not solving this right now."
4. **Come back to the room.** Five things you see, or back to what your hands were doing.

Pushing the thought away doesn't work. Let it stay; just don't work on it.`,
  },
  {
    id: "imaginal",
    title: "Imaginal exposure",
    blurb: "Facing the fear on paper",
    md: `
Some fears can't be faced in real life, like "I'll never know for sure." For those, you write the fear as a short story and face the story. Start this in week 5. The Script tool holds yours and runs it as an exposure.

### How to write it

1. **First person, present tense.**
2. **The feared outcome,** what OCD says happens if you stop doing the compulsion.
3. **Include the uncertainty:** "I don't know, and I may never know."
4. **Include the feelings,** in your body and about yourself.
5. **No reassurance inside it.** No happy ending.
6. **One page or less.**

### Examples (rewrite one for your own fear)

> I left the house without going back to check the door. All day I don't know for sure it's locked. Maybe it isn't. My chest is tight and I want to go home and look. I don't. I may never know for sure, and I'm getting on with my day anyway.

> The thought comes that I might have made a terrible mistake, and I can't prove I didn't. I feel sick and ashamed. I want to go back over it until I'm sure. I let the thought stay and I don't work on it. I don't know, and I may never know.

Read it aloud or listen to a recording, over and over for about 30 minutes, daily, until it's under 25.

**Keep this for OCD fears, not trauma memories.** If a script pulls up a real past event and you feel flooded, numb or far away, stop and press Calm.`,
  },
  {
    id: "traps",
    title: "Thinking traps",
    blurb: "Name it, don't argue it",
    md: `
OCD runs on a few predictable thinking errors. Name the trap, then go back to response prevention. Don't use these to argue with the thought until you feel sure; that becomes a compulsion.

| Trap | What it sounds like | A better answer |
| --- | --- | --- |
| Needing certainty | "I have to know for sure." | "Nobody gets 100%. I can act on 'probably' or 'I don't know.'" |
| Overestimating danger | "If I don't check, something terrible happens." | "How often did checking change the outcome?" |
| Too much responsibility | "If I miss it, it's my fault." | "Missing something isn't causing it." |
| Feeling equals fact | "I wouldn't feel this unless something were wrong." | "A feeling is an alarm, not evidence." |
| Just one more check | "One more look and I'm done." | "The last 'one more' didn't end it." |
| Can't stand it | "I can't take this feeling." | "I've taken it before. It peaks and passes." |

Worksheet G in Tools is for catching your own.`,
  },
  {
    id: "cptsd",
    title: "Complex PTSD",
    blurb: "Skills first, memories later",
    md: `
With CPTSD, skills come first and memories later: steady yourself, then work on the beliefs the trauma left, then (slowly) the memories.

**What CPTSD adds to PTSD:** big emotional swings, a harsh or shame-filled view of yourself, and trouble feeling safe or close with people. These are learned responses to long-running harm, and they can be unlearned.

### Tools

| Tool | Cost | Use it for |
| --- | --- | --- |
| PTSD Coach app (U.S. VA) | Free | Grounding and triggers in the moment |
| CPT Coach app (U.S. VA) | Free | Stuck-point worksheets |
| *Complex PTSD: From Surviving to Thriving*, Pete Walker | About $15 | Emotional flashbacks, the inner critic |
| *Getting Past Your Past*, Francine Shapiro | About $15 | Calm-place and resource exercises |

### Weeks 1–4: steady yourself

**Your window.** There's a zone where you can feel things and still think. Above it: panic, rage, racing. Below it: numb, shut down, far away. Do everything in this plan inside the window. Outside it, ground first. The Calm button walks you through grounding and breathing; practise once a day while calm.

**Emotional flashbacks** are sudden floods of old fear, shame or helplessness, often with no clear memory. They feel like now but come from then.

1. Name it: "I'm having a flashback."
2. "This feeling is old. I'm an adult now, and I have choices I didn't have then."
3. Ground.
4. Talk to yourself the way you would to someone you love. Answer the inner critic.
5. No big decisions or important messages until it passes.

### Weeks 5–8: stuck points

Stuck points are beliefs the trauma left that keep you on guard or ashamed:

- "If I stop watching, I'll get blindsided again."
- "I can't trust anyone."
- "I should have seen it coming."
- "If I let my guard down, I'm a fool."

One a week, using Worksheet H.

**Where CPTSD and OCD overlap.** When you're flooded or in a flashback, ground and be kind to yourself; that isn't a compulsion. When you're in your window and feel the urge to check, use response prevention.

### After week 8: memories, slowly

Working on the memories themselves is the step most worth doing with a therapist, even a few low-cost sessions. At home, keep it small and stop if you leave your window.`,
  },
  {
    id: "body",
    title: "Body basics",
    blurb: "Sleep, movement, light",
    md: `
A tired, wired body makes every urge louder. These don't fix OCD or CPTSD, but they turn the volume down.

| Habit | Target | Why |
| --- | --- | --- |
| Same wake-up time | Every day, within 30 minutes | Steadier mood and sleep |
| Movement | 20–30 minutes; walking counts | Lowers baseline anxiety |
| Daylight | 10–15 minutes outside, early | Better sleep, better mood |
| Caffeine | None after noon | It feels like anxiety and feeds the urge to check |

- **Keep the window well before bed,** and the phone out of reach at night.
- **Alcohol and weed** usually make anxiety and sleep worse the next day.
- **Eat regularly.** Low blood sugar feels like anxiety.`,
  },
  {
    id: "support",
    sup: true,
    title: "Working with {SUP}",
    blurb: "What you agree on",
    md: `
{SUP} has their own side of this app. Their part is to stay warm and close while the checking and asking shrink, at a pace you set.

**What to ask of them most:** to show they can see your perspective and not shut you out. Their side is built around that. Being understood isn't reassurance, so it doesn't feed the loop.

**It goes both ways.** Their side tells them they can have a plan like this too, for anything they want to work on, and that you'll support them in whatever ways you're able to.

### What their side already has from your setup

1. **Repeat questions:** you say "I'm wanting to ask again"; they respond to you with closeness, not to the question. If you ask anyway, they answer briefly and kindly. You decide when those answers get shorter.
2. **New questions** always get an honest answer. Nothing here means anyone hides things or stops talking.
3. **Your two signal words,** for "I'm in the loop" and "I'm in a flashback."
4. **The weekly check-in** time, run together in the Together tab.
5. **Connection day to day:** phone down when you talk, daily phone-free time, showing rather than only saying.

### Your "more of" lines

In Settings you can write up to three things you'd like more of from {SUP}. They show on their side. **Write them as asks** ("I'd like you to..."), not as what they don't do. They can act on an ask.

**Asking for closeness versus asking for proof.** Feeling unwanted or unseen is a real need, and it belongs in the weekly talk. In the moment, an ask they can act on ("sit with me," "tell me what you're thinking") usually lands better than a question they have to answer ("do you still care?"). The question isn't wrong; it just rarely settles the feeling, and the ask can.

**CPTSD and closeness.** You can stop at any point, for any reason. Their side tells them to stop with no disappointment when you use the flashback word. If certain touches or words set off old fear, tell them in the weekly talk, not mid-moment.

### What not to ask of them

- To decide whether a worry is OCD or real.
- To track your progress or remind you to do exposures.
- To be there for every spike. Grounding and response prevention you can do on your own.`,
  },
  {
    id: "stuck",
    title: "Setbacks and getting stuck",
    blurb: "And low-cost help",
    md: `
A bad day or week is a lapse, not a relapse. Progress comes in waves.

### After a bad day

1. Go back one rung, not back to the start.
2. Do one exposure the next day, even a small one.
3. Look at what was different: sleep, stress, a big trigger.
4. Bring it to the check-in, briefly.

### Signs you're stuck

- Same rung for 2 weeks and the anxiety isn't coming down.
- A new compulsion replaced the old one, like mental reviewing instead of checking.
- Exposures keep tipping you into flashbacks or shutdown.
- You're skipping most days.

Any of these means outside help, even a few sessions.

### Low-cost help

| Option | Typical cost | How to find it |
| --- | --- | --- |
| University training clinics | $0–$40 a session | Search "[nearest city] university psychology clinic"; many offer ERP |
| Open Path Collective | $30–$80 a session | openpathcollective.org |
| Community mental health centers | Sliding scale | Your county health department |
| Medicaid | Often free | If your income qualifies |
| IOCDF support groups | Free | iocdf.org, Find Help |

These are U.S. options; outside the U.S., search for the local equivalent of a low-cost clinic or a national OCD charity.

Ask a therapist: "Do you do ERP for OCD?" and "Have you worked with complex PTSD?" The Progress page in Tools sums up your work to show them.`,
  },
];
