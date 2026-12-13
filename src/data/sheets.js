// Worksheet definitions. Each entry the user saves is an object keyed by field id.

export const SHEETS = {
  A: {
    title: "Worksheet A: Obsessions",
    intro: "The thoughts, images or urges that show up uninvited and bring anxiety.",
    fields: [
      { id: "thought", label: "What the thought or image is", type: "textarea" },
      { id: "trigger", label: "What sets it off", type: "text" },
      { id: "often", label: "How often per day", type: "number" },
      { id: "strength", label: "How strong (0–100)", type: "rating" },
    ],
  },
  B: {
    title: "Worksheet B: Compulsions",
    intro: "What you do to get rid of the anxiety, seen or in your head.",
    fields: [
      { id: "what", label: "What I do", type: "textarea" },
      { id: "kind", label: "Kind", type: "select", options: ["Checking", "Washing or cleaning", "Reviewing or replaying", "Asking someone or something", "Repeating, ordering or counting", "In my head", "Avoiding", "Other"] },
      { id: "minutes", label: "Minutes per day", type: "number" },
      { id: "fear", label: "What I'm afraid happens if I don't", type: "textarea" },
    ],
  },
  C: {
    title: "Worksheet C: Avoidance and triggers",
    intro: "What you stay away from, including anything that sets off old fear.",
    fields: [
      { id: "what", label: "What I avoid", type: "textarea" },
      { id: "fear", label: "What I'm afraid would happen", type: "textarea" },
      { id: "limits", label: "How much it limits my life (0–10)", type: "number" },
    ],
  },
  G: {
    title: "Worksheet G: My thinking traps",
    intro: "Catch a trap, name it, then go back to response prevention.",
    fields: [
      { id: "when", label: "When it happened", type: "text" },
      { id: "thought", label: "The thought", type: "textarea" },
      { id: "trap", label: "Which trap", type: "select", options: ["Needing certainty", "Overestimating danger", "Too much responsibility", "Feeling equals fact", "Just one more check", "Can't stand it"] },
      { id: "instead", label: "What I did instead", type: "textarea" },
    ],
  },
  H: {
    title: "Worksheet H: Stuck point",
    intro: "One belief the trauma left behind, worked through one question at a time.",
    stepwise: true,
    fields: [
      { id: "point", label: "The stuck point, in one sentence", type: "textarea" },
      { id: "first", label: "When did I first start believing it?", type: "textarea" },
      { id: "protects", label: "What does it protect me from?", type: "textarea" },
      { id: "costs", label: "What does it cost me?", type: "textarea" },
      { id: "for", label: "What's the evidence for it?", type: "textarea" },
      { id: "against", label: "What's the evidence against it?", type: "textarea" },
      { id: "always", label: "Is it always true, or only sometimes?", type: "textarea" },
      { id: "friend", label: "What would I say to a friend who believed this?", type: "textarea" },
      { id: "balanced", label: "A more balanced version", type: "textarea" },
      { id: "belief", label: "How much do I believe the old version now (0–100)?", type: "rating" },
    ],
  },
};
