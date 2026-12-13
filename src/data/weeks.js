// Week-by-week steps. `go` opens the page that step needs:
// learn:<id> · tool:<id> · sheet:<id> · together:<id> · calm · settings
//
// Step flags: `sup: true` shows the step only when a support person is set up; `solo` replaces the text
// when there isn't one.

export const MY_WEEKS = [
  {
    focus: "Learn the loop and get set up",
    steps: [
      { t: "Read how this works", go: "learn:start" },
      { t: "Read the OCD loop", go: "learn:loop" },
      { t: "Read mapping your OCD", go: "learn:map" },
      { t: "Start Worksheets A, B and C (notice only, change nothing yet)", go: "sheet:A" },
      { t: "Pick your daily window time and use the Window timer", go: "tool:window" },
      { t: "Set a fixed wake-up time", go: "learn:body" },
      { t: "Install PTSD Coach and CPT Coach (free)", go: "learn:cptsd" },
      { t: "Give {SUP} their side of the app (Settings has the setup code)", go: "settings", sup: true },
    ],
  },
  {
    focus: "Build your ladder",
    steps: [
      { t: "Finish Worksheets A, B and C", go: "sheet:A" },
      { t: "Read building the ladder", go: "learn:ladder" },
      { t: "Build your ladder", go: "tool:ladder" },
      { t: "Read the rest of the day (response prevention)", go: "learn:rp" },
      { t: "Practise grounding once a day while calm", go: "calm" },
      { t: "First weekly check-in with {SUP}", solo: "First weekly check-in", go: "together:checkin" },
      { t: "Optional: set a decision date in Settings if one big question keeps looping", go: "settings" },
    ],
  },
  {
    focus: "First exposures",
    steps: [
      { t: "Read doing an exposure", go: "learn:exposure" },
      { t: "Daily exposure on a rung around 30–40", go: "tool:exposure" },
      { t: "Use the Delay timer on one compulsion", go: "tool:delay" },
      { t: "Window drops to 20 minutes, or skip one day", go: "tool:window" },
      { t: "Daily movement and daylight", go: "tool:daily" },
      { t: "Weekly check-in", go: "together:checkin" },
    ],
  },
  {
    focus: "Keep climbing, steady the alarm",
    steps: [
      { t: "Daily exposure, next rung when the last is under 25", go: "tool:exposure" },
      { t: "Log each day's urges: delayed, skipped, gave in", go: "tool:daily" },
      { t: "Read emotional flashbacks and practise the steps", go: "learn:cptsd" },
      { t: "Weekly check-in", go: "together:checkin" },
      { t: "Weekly 10-minute talk with {SUP}", go: "together:talk", sup: true },
    ],
  },
  {
    focus: "Harder rungs and imaginal exposure",
    steps: [
      { t: "Ladder: rungs in the 50s", go: "tool:exposure" },
      { t: "Read imaginal exposure", go: "learn:imaginal" },
      { t: "Write your first script and run it daily", go: "tool:script" },
      { t: "Window: 15 minutes, skip two days a week", go: "tool:window" },
      { t: "First stuck point (Worksheet H)", go: "sheet:H" },
      { t: "Weekly check-in", go: "together:checkin" },
      { t: "Weekly 10-minute talk", go: "together:talk", sup: true },
    ],
  },
  {
    focus: "Mental compulsions",
    steps: [
      { t: "Ladder: rungs in the 60s", go: "tool:exposure" },
      { t: "Work on mental reviewing on purpose", go: "learn:rp" },
      { t: "Read thinking traps; use Worksheet G", go: "learn:traps" },
      { t: "Second stuck point", go: "sheet:H" },
      { t: "Look at Progress: compare with week 4", go: "tool:progress" },
      { t: "Weekly check-in", go: "together:checkin" },
      { t: "Weekly 10-minute talk", go: "together:talk", sup: true },
    ],
  },
  {
    focus: "Near the top",
    steps: [
      { t: "Ladder: rungs in the 70s and up", go: "tool:exposure" },
      { t: "Write a harder script", go: "tool:script" },
      { t: "Window: 10 minutes, or set days only", go: "tool:window" },
      { t: "Third stuck point", go: "sheet:H" },
      { t: "Weekly check-in", go: "together:checkin" },
      { t: "Weekly 10-minute talk", go: "together:talk", sup: true },
    ],
  },
  {
    focus: "Look back, plan ahead",
    steps: [
      { t: "Top of the ladder", go: "tool:exposure" },
      { t: "Decision date, if you set one: decide with what you know now, rather than waiting for more", go: "settings" },
      { t: "Look back over Progress: what's lower, what's still high", go: "tool:progress" },
      { t: "Plan for after: one exposure a week, and any low-cost sessions", go: "learn:stuck" },
      { t: "Week-8 check-in: look back at all 8 weeks", go: "together:checkin" },
    ],
  },
];

export const SUPPORT_WEEKS = [
  {
    focus: "Get the basics",
    steps: [
      { t: "Read the 30-second version", go: "learn:short" },
      { t: "Read your part (the 4 steps)", go: "learn:part" },
      { t: "Read this goes both ways", go: "learn:both" },
      { t: "Do the reminders setup", go: "learn:phone" },
      { t: "Practise the 4 steps once, on anything {ME} tells you", go: "learn:part" },
    ],
  },
  {
    focus: "Repeat questions and signal words",
    steps: [
      { t: "Read when the same question comes back", go: "learn:again" },
      { t: "Learn the two signal words (shown on Today)", go: null },
      { t: "Read when it's a flashback", go: "learn:flash" },
      { t: "First weekly check-in", go: "together:checkin" },
    ],
  },
  {
    focus: "Turning toward {ME}",
    steps: [
      { t: "Read turning toward {ME}", go: "learn:toward" },
      { t: "Daily phone-free time (use the timer)", go: "tool:phonefree" },
      { t: "{ME} starts practice exercises: expect more anxiety for a while", go: null },
      { t: "Use the 4 steps at least once a day", go: "learn:part" },
      { t: "Weekly check-in", go: "together:checkin" },
    ],
  },
  {
    focus: "The weekly talk",
    steps: [
      { t: "Read the weekly 10-minute talk, at the end of turning toward {ME}", go: "learn:toward" },
      { t: "First weekly 10-minute talk", go: "together:talk" },
      { t: "Ask {ME}: \"Is there anything I do that makes you feel shut out?\" Listen; don't defend", go: null },
      { t: "Weekly check-in", go: "together:checkin" },
    ],
  },
  {
    focus: "More patience, more closeness",
    steps: [
      { t: "The exercises get harder this week. Stay close", go: null },
      { t: "Read things to avoid, and slips", go: "learn:avoid" },
      { t: "Weekly check-in and talk", go: "together:checkin" },
    ],
  },
  {
    focus: "Notice what's better",
    steps: [
      { t: "Tell {ME} one thing that's got better", go: null },
      { t: "Read looking after yourself", go: "learn:self" },
      { t: "Weekly check-in and talk", go: "together:checkin" },
    ],
  },
  {
    focus: "Keep going",
    steps: [
      { t: "Nothing new this week. Phone-free time, the 4 steps, stay close", go: "tool:phonefree" },
      { t: "Weekly check-in and talk", go: "together:checkin" },
    ],
  },
  {
    focus: "Look back together",
    steps: [
      { t: "Week-8 check-in: what helped, what didn't", go: "together:checkin" },
      { t: "Decide together what to keep doing", go: null },
      { t: "Think about whether you want a plan of your own", go: "learn:both" },
    ],
  },
];

// Example rungs by theme. [rating, situation]. The Ladder tool loads one set at a time.
export const LADDER_EXAMPLES = {
  checking: {
    label: "Checking (doors, stove, locks, messages)",
    rungs: [
      [20, "Leave my phone in another room for 30 minutes"],
      [25, "Lock the door once, walk away, and don't go back to test it"],
      [30, "Check the stove once, not three times"],
      [35, "Leave the house without checking that everything is off"],
      [40, "Delay a check for 15 minutes after the urge hits"],
      [45, "Take a photo of nothing and don't look back at it for the day"],
      [50, "Leave the house, then stay out an hour without going back or texting someone to check"],
      [60, "Skip my daily checking window once"],
      [70, "Leave for the day without checking anything, and don't ask anyone to check for me"],
      [80, "Skip my window two days in a row"],
      [90, "Three days without any checking routine"],
      [100, "A week without checking, asking, or mentally reviewing"],
    ],
  },
  washing: {
    label: "Washing and contamination",
    rungs: [
      [20, "Touch a door handle and wait 5 minutes before washing"],
      [25, "Wash hands once for 20 seconds, not twice"],
      [30, "Touch a doorknob in a shop, then touch my phone"],
      [35, "Sit on a public bench and don't clean my clothes after"],
      [40, "Touch a shopping trolley handle, then eat without washing"],
      [50, "Put a phone that was in a public place on a table where I eat"],
      [55, "Use a public bathroom and wash only once, briefly"],
      [65, "Touch the bathroom door handle on the way out and don't wash for 30 minutes"],
      [75, "Handle money, then touch my face, without washing for an hour"],
      [85, "Come home and sit on my bed in my outside clothes"],
      [100, "A day with only my normal washing, and no cleaning after anything I touched"],
    ],
  },
  reassurance: {
    label: "Reassurance and mental reviewing",
    rungs: [
      [20, "Wait 15 minutes before asking the question I want to ask"],
      [25, "Catch a mental replay and stop it halfway, on purpose"],
      [30, "Don't reread a conversation I've already reviewed today"],
      [35, "Say \"I'm wanting to ask again\" instead of asking the same question twice"],
      [40, "Don't search online about it for one day"],
      [45, "Close a record, app or message thread halfway through, without finishing"],
      [50, "Don't ask a repeat question for a whole day"],
      [55, "Notice a detail that bothers me and don't look into it until my window"],
      [60, "Don't talk it over with a friend or an AI chatbot for 3 days"],
      [65, "Say out loud: \"I might never know for sure.\" Leave it there"],
      [70, "Read my imaginal script once without reviewing anything after"],
      [80, "Notice a detail that bothers me and never look into it"],
      [90, "Three days without reassurance from anyone, anything, or my own head"],
      [100, "A week without asking, searching, or mentally reviewing"],
    ],
  },
  thoughts: {
    label: "Unwanted thoughts and \"what if I'm the kind of person who...\"",
    rungs: [
      [20, "Write the thought down once and leave the page on the table for an hour"],
      [25, "Let the thought pass through while I do the dishes, without arguing with it"],
      [30, "Say \"I'm having the thought that...\" in front of the thought, out loud"],
      [35, "Read the thought written in my own handwriting without adding \"but I'd never\""],
      [40, "Sit with the thought for 10 minutes without trying to prove it wrong"],
      [50, "Write the thought in a short story, and read it once"],
      [55, "Be near the thing it's about, with no safety moves"],
      [65, "Read my story aloud for 15 minutes, daily"],
      [75, "Say \"Maybe it's true, maybe it isn't, and I'll live my day\" and mean it"],
      [85, "Record the story and listen to it for 30 minutes"],
      [100, "A day with the thought around and no avoiding, checking, or arguing"],
    ],
  },
};

export const WINDOW_MINUTES = [30, 30, 30, 20, 20, 15, 15, 10, 10, 10];
