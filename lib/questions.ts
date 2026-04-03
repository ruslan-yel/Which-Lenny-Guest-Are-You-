export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Your PM Slacks you at 11pm: 'quick question 🙂'. You:",
    options: [
      { id: "a", text: "Reply instantly. This is what dedication looks like." },
      { id: "b", text: "Phone face-down. This can wait until standup." },
      { id: "c", text: "Reply 'sure!' then spend 45 minutes spiralling about what it could mean." },
      { id: "d", text: "Set status to 🌙 and pretend it never happened." },
    ],
  },
  {
    id: 2,
    text: "Your north star metric is:",
    options: [
      { id: "a", text: "Whatever the board is measuring this quarter." },
      { id: "b", text: "Something elegant that nobody else fully gets — but you know it's right." },
      { id: "c", text: "Revenue. Just revenue. Let's be honest." },
      { id: "d", text: "A ratio with a Greek letter in it that lives rent-free in your head." },
    ],
  },
  {
    id: 3,
    text: "After your feature ships, you:",
    options: [
      { id: "a", text: "Monitor dashboards for the next 72 hours." },
      { id: "b", text: "Tweet about it before the retrospective is written." },
      { id: "c", text: "Write a post-mortem. Yes, even when nothing went wrong." },
      { id: "d", text: "You're already mentally building the next thing. This one's done." },
    ],
  },
  {
    id: 4,
    text: "A user says your feature is confusing. You:",
    options: [
      { id: "a", text: "Schedule five user interviews before end of week." },
      { id: "b", text: "Quietly agree, then defend it in the all-hands anyway." },
      { id: "c", text: "Ask: 'But have they actually tried the onboarding flow?'" },
      { id: "d", text: "Redesign it overnight and push without announcement." },
    ],
  },
  {
    id: 5,
    text: "Your product roadmap is:",
    options: [
      { id: "a", text: "A beautiful Notion database with colour-coded swimlanes nobody reads." },
      { id: "b", text: "Three clear priorities, stored in your head, non-negotiable." },
      { id: "c", text: "A living doc that engineering has quietly started to fear." },
      { id: "d", text: "Vibes, conviction, and a strong sense of where the world is heading." },
    ],
  },
  {
    id: 6,
    text: "Your team is behind schedule. You:",
    options: [
      { id: "a", text: "Cut scope ruthlessly. Ship something smaller. Move the goalpost, not the team." },
      { id: "b", text: "Work nights. Say nothing. Fix it quietly." },
      { id: "c", text: "Tell stakeholders you're 'on track' and course-correct in silence." },
      { id: "d", text: "Call an all-hands. Renegotiate in public. Transparency is a value here." },
    ],
  },
  {
    id: 7,
    text: "What type of meeting are you?",
    options: [
      { id: "a", text: "The 15-minute standup that always runs 45." },
      { id: "b", text: "The optional design review that somehow became mandatory." },
      { id: "c", text: "The skip-level that makes everyone slightly nervous." },
      { id: "d", text: "The all-hands where the founder does 80% of the talking." },
    ],
  },
  {
    id: 8,
    text: "In 10 years, your legacy will be:",
    options: [
      { id: "a", text: "A framework everyone uses and few people credit you for." },
      { id: "b", text: "A company you started in a hotel room at 3am." },
      { id: "c", text: "The person who really, truly understood the customer." },
      { id: "d", text: "A quote that keeps getting screenshot and shared without context." },
    ],
  },
];
