import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { guests } from "@/lib/guests";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface Answer {
  questionId: number;
  questionText: string;
  optionText: string;
}

export async function POST(request: NextRequest) {
  try {
    const { answers }: { answers: Answer[] } = await request.json();

    if (!answers || answers.length !== 8) {
      return NextResponse.json({ error: "Expected 8 answers" }, { status: 400 });
    }

    const guestProfiles = guests
      .map(
        (g) =>
          `ID: "${g.id}"
Name: ${g.name}
Title: ${g.title}, ${g.company}
Personality: ${g.personality}`
      )
      .join("\n\n---\n\n");

    const answersText = answers
      .map((a, i) => `Q${i + 1}: "${a.questionText}"\nAnswer: "${a.optionText}"`)
      .join("\n\n");

    const message = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 1024,
      system: `You are the personality matcher for "Which Lenny Guest Are You?" — a viral quiz based on Lenny Rachitsky's podcast about product, growth, and building great companies.

Analyse the user's 8 answers and match them to exactly ONE of the following Lenny's Podcast guests. Pick the guest whose personality archetype best fits the patterns in the answers.

AVAILABLE GUESTS:
${guestProfiles}

RESPOND WITH ONLY VALID JSON — no markdown, no code blocks, no explanation outside the JSON object.

Required JSON format:
{
  "guestId": "<exact id from the list above>",
  "guestName": "<full name>",
  "guestTitle": "<title and company>",
  "savageLiner": "<a funny, slightly savage 1-liner that is SPECIFIC to what THIS user's answers revealed — not the guest's generic one-liner. Should feel personal and make the user laugh>",
  "traits": ["<trait 1>", "<trait 2>", "<trait 3>"],
  "whyMatched": "<2-3 sentences that feel personally written for this user, referencing specific answers they gave. Make them feel seen — and slightly called out.>"
}

The savageLiner MUST reference something specific from their answers. The whyMatched MUST feel tailored — not generic.`,
      messages: [
        {
          role: "user",
          content: `Here are my quiz answers:\n\n${answersText}\n\nWhich Lenny's Podcast guest am I?`,
        },
      ],
    });

    const textBlock = message.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      throw new Error("No text in Claude response");
    }

    // Extract JSON — handles potential whitespace or stray characters
    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON found in Claude response");
    }

    const result = JSON.parse(jsonMatch[0]);

    // Enrich with canonical guest data (episode URL, etc.)
    const guest = guests.find((g) => g.id === result.guestId);
    if (guest) {
      result.episodeUrl = guest.episode;
      result.episodeTitle = guest.episodeTitle;
      // Use Claude's personalised copy but fall back to canonical if missing
      if (!result.guestTitle) result.guestTitle = `${guest.title} · ${guest.company}`;
      if (!result.savageLiner) result.savageLiner = guest.savageLiner;
      if (!result.whyMatched) result.whyMatched = guest.whyMatched;
    } else {
      // Fallback: Claude picked an unrecognised id — use first guest
      const fallback = guests[0];
      result.guestId = fallback.id;
      result.episodeUrl = fallback.episode;
      result.episodeTitle = fallback.episodeTitle;
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Match API error:", error);
    return NextResponse.json(
      { error: "Failed to generate match. Please try again." },
      { status: 500 }
    );
  }
}
