export interface Guest {
  id: string;
  name: string;
  title: string;
  company: string;
  episode: string;
  episodeTitle: string;
  personality: string;
  traits: string[];
  savageLiner: string;
  whyMatched: string;
}

export const guests: Guest[] = [
  {
    id: "julie-zhuo",
    name: "Julie Zhuo",
    title: "Author & Product Advisor",
    company: "Ex-VP Design, Facebook · Figma Advisor",
    episode: "https://www.lennyspodcast.com/the-nature-of-product-marty-cagan-silicon-valley-product-group/",
    episodeTitle: "Becoming a better product leader",
    personality:
      "Deeply empathetic, design-forward, framework-obsessed, grows managers with intention, believes that design thinking and leadership thinking are the same thing. Writes about both feelings AND spreadsheets. Schedules user interviews reflexively. Created detailed Notion docs for her Notion docs.",
    traits: ["Empathetic leader", "Framework builder", "Quiet force"],
    savageLiner: "You have a Notion doc for your Notion docs.",
    whyMatched:
      "You lead with empathy before you lead with data. When something breaks, your instinct is to go talk to a human — not open a dashboard. People describe your feedback as 'the most useful and also somehow the most kind' which is frankly unfair to the rest of us.",
  },
  {
    id: "shreyas-doshi",
    name: "Shreyas Doshi",
    title: "Product Advisor & Angel Investor",
    company: "Ex-PM at Stripe, Twitter, Yahoo, Google",
    episode: "https://www.lennyspodcast.com/becoming-a-better-pm-in-2023-shreyas-doshi/",
    episodeTitle: "Becoming a better PM",
    personality:
      "Frameworks for everything. Twitter/X thread master. Cerebral, precise, believes most PM problems are actually thinking problems. Created DRI and LNO frameworks. Has a 2x2 matrix for deciding which 2x2 matrix to use. Writes post-mortems proactively. Metric has Greek letters.",
    traits: ["Systems thinker", "Precision obsessed", "Framework creator"],
    savageLiner: "You have a 2x2 matrix for deciding which 2x2 matrix to use.",
    whyMatched:
      "You don't just solve problems — you taxonomize them first. Your brain runs on frameworks the way other people's brains run on caffeine. People find you intimidating until they realise you're just being precise, and then they find you even more intimidating.",
  },
  {
    id: "brian-chesky",
    name: "Brian Chesky",
    title: "CEO & Co-Founder",
    company: "Airbnb",
    episode: "https://www.lennyspodcast.com/the-art-of-the-founder-mode-brian-chesky-airbnb/",
    episodeTitle: "The Art of Founder Mode",
    personality:
      "Obsessive about product quality. Brought back founder mode. Believes in doing less but doing it at a 7-star level. Reads every support email. Monitors dashboards obsessively post-launch. Works nights silently. Will rewrite a button label at midnight and feel nothing.",
    traits: ["Quality obsessive", "Founder energy", "Detail fanatic"],
    savageLiner: "You once rewrote a button label at midnight and felt nothing.",
    whyMatched:
      "Your bar is higher than everyone around you — sometimes frustratingly so, but the output proves it every time. You're the person who still cares about the detail that everyone else stopped caring about two sprints ago. The product is personal to you, and that's both a strength and a scheduling problem.",
  },
  {
    id: "marty-cagan",
    name: "Marty Cagan",
    title: "Founder & Author",
    company: "Silicon Valley Product Group (SVPG)",
    episode: "https://www.lennyspodcast.com/the-product-model-marty-cagan-svpg/",
    episodeTitle: "The Product Model",
    personality:
      "Zero tolerance for output-over-outcome thinking. Hates roadmaps on principle. Believes most companies are doing 'IT delivery' not product. The OG PM purist. Cuts scope ruthlessly. Vibes + conviction about where the world is heading. Has told a stakeholder their roadmap was 'just a list of features' — to their face.",
    traits: ["No-BS honesty", "Outcome evangelist", "Scope cutter"],
    savageLiner: "You've told a stakeholder their roadmap was 'just a list of features' — to their face.",
    whyMatched:
      "You see through the theatre. When everyone's celebrating a shipping milestone, you're the one quietly asking whether it actually moved the metric. You're probably unpopular in sprint planning and very popular with the engineers who actually want to build things that matter.",
  },
  {
    id: "des-traynor",
    name: "Des Traynor",
    title: "Co-Founder & Chief Strategy Officer",
    company: "Intercom",
    episode: "https://www.lennyspodcast.com/how-to-build-a-great-product-strategy-des-traynor-intercom/",
    episodeTitle: "How to build a great product strategy",
    personality:
      "Blunt, intellectually confident, product philosophy nerd. Renegotiates in public. Transparency as a core value. Tells stakeholders the hard truth. Believes most startups are building the wrong thing in the wrong market for the wrong reason. Calls all-hands when things go sideways.",
    traits: ["Strategically direct", "Transparency evangelist", "Says what others won't"],
    savageLiner: "Your product reviews end with 'so what are we actually solving for?' — every time.",
    whyMatched:
      "You say what you mean. In a world of carefully-worded feedback and diplomatic Slack messages, you're the person who just... tells people. Not because you're harsh, but because you believe clarity is the most respectful thing you can give someone.",
  },
  {
    id: "andrew-chen",
    name: "Andrew Chen",
    title: "General Partner",
    company: "Andreessen Horowitz (a16z)",
    episode: "https://www.lennyspodcast.com/the-cold-start-problem-andrew-chen-a16z/",
    episodeTitle: "The Cold Start Problem",
    personality:
      "Network effects evangelist. Growth loop architect. Wrote 'The Cold Start Problem'. Data-driven above all else. Believes distribution beats product in the long run. Tracks whatever the board tracks. Revenue-focused. Has a whiteboard in their home.",
    traits: ["Growth architect", "Data-driven", "Network effects nerd"],
    savageLiner: "You've explained network effects at three dinner parties this month.",
    whyMatched:
      "You think in systems and loops. When you look at a product, you simultaneously see the viral coefficient, the retention curve, and the network effects — and you immediately want to run a test. You believe the best products are engines, not features, and you have the spreadsheet to prove it.",
  },
  {
    id: "wes-kao",
    name: "Wes Kao",
    title: "Co-Founder",
    company: "Maven · Ex-altMBA",
    episode: "https://www.lennyspodcast.com/the-science-of-executive-communication-wes-kao/",
    episodeTitle: "The science of executive communication",
    personality:
      "Communication frameworks evangelist. Teaches through structure. Believes most miscommunication is a framing problem. Writes the most actionable threads on the internet. Revised the same Slack message four times to get the framing right. Post-mortem writer. Detailed Notion doc creator.",
    traits: ["Communication architect", "Framing master", "Clarity crusader"],
    savageLiner: "You've revised the same Slack message four times because the framing wasn't right.",
    whyMatched:
      "You believe that most problems are communication problems in disguise. You're the person everyone asks to 'punch up' their executive deck, and you always have a framework ready. You write things that make people think 'why didn't I say it that way?' — and then they screenshot it and post it without credit.",
  },
  {
    id: "noah-kagan",
    name: "Noah Kagan",
    title: "Founder & CEO",
    company: "AppSumo · Ex-Facebook, Mint",
    episode: "https://www.lennyspodcast.com/how-to-get-your-first-1000-customers-noah-kagan/",
    episodeTitle: "How to get your first 1,000 customers",
    personality:
      "Radical bias for action. Validates before building. Deeply uncomfortable with overthinking. Ships before the retrospective is written. Tweets before QA checks. Redesigns overnight without announcement. Has asked strangers to buy tacos to prove a business concept works.",
    traits: ["Bias for action", "Validation first", "Uncomfortable with inaction"],
    savageLiner: "You validated three business ideas before 9am and forgot about two of them by lunch.",
    whyMatched:
      "You don't wait for permission. Where others write specs, you send emails. Where others schedule discovery sessions, you run a test. You've probably frustrated at least one engineer by shipping something 'too early' — but you've also been right about the market more often than you should be.",
  },
];
