"use client";

import { useState, useEffect } from "react";
import { questions } from "@/lib/questions";

// ─── Types ────────────────────────────────────────────────────────────────────

type Screen = "intro" | "quiz" | "loading" | "result" | "error";

interface Answer {
  questionId: number;
  questionText: string;
  optionText: string;
}

interface GuestResult {
  guestId: string;
  guestName: string;
  guestTitle: string;
  savageLiner: string;
  traits: string[];
  whyMatched: string;
  episodeUrl: string;
  episodeTitle: string;
}

// ─── Loading messages ─────────────────────────────────────────────────────────

const LOADING_MESSAGES = [
  "Finding your product soulmate…",
  "Consulting 300 hours of podcast wisdom…",
  "Triangulating your PM archetype…",
  "Running the vibes through the algorithm…",
  "Cross-referencing with the transcript corpus…",
  "Almost there…",
];

// ─── Intro Screen ─────────────────────────────────────────────────────────────

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8 animate-fade-in">
        {/* Eyebrow */}
        <p className="text-amber-400 text-xs font-semibold tracking-[0.2em] uppercase">
          Based on Lenny&apos;s Podcast
        </p>

        {/* Title */}
        <div className="space-y-3">
          <h1 className="text-5xl font-bold text-white leading-[1.1] tracking-tight">
            Which Lenny
            <br />
            Guest Are You?
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            8 questions. One brutal diagnosis.
            <br />
            300 hours of podcast wisdom → your PM archetype.
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          className="inline-flex items-center gap-2 px-8 py-4 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-bold rounded-2xl text-lg transition-all duration-150 hover:scale-[1.03] active:scale-[0.98]"
        >
          Find out →
        </button>

        {/* Footer note */}
        <p className="text-slate-600 text-sm">Takes ~2 min · Powered by Claude AI</p>
      </div>
    </div>
  );
}

// ─── Quiz Screen ──────────────────────────────────────────────────────────────

function QuizScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: {
  question: (typeof questions)[0];
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (optionId: string) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const progress = ((questionNumber - 1) / totalQuestions) * 100;

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 40);
    return () => clearTimeout(t);
  }, []);

  const handleSelect = (optionId: string) => {
    if (selected) return;
    setSelected(optionId);
    setTimeout(() => onAnswer(optionId), 350);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Progress bar */}
      <div className="h-1 bg-slate-100 flex-shrink-0">
        <div
          className="h-full bg-amber-400 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Content */}
      <div
        className={`flex-1 flex flex-col items-center justify-center p-6 py-12 transition-all duration-300 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <div className="max-w-xl w-full space-y-8">
          {/* Counter */}
          <p className="text-slate-400 text-sm font-medium tabular-nums">
            {questionNumber} / {totalQuestions}
          </p>

          {/* Question */}
          <h2 className="text-2xl font-semibold text-slate-900 leading-snug">
            {question.text}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = selected === option.id;
              const isDimmed = selected && !isSelected;
              return (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  disabled={!!selected}
                  className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 leading-snug ${
                    isSelected
                      ? "border-amber-400 bg-amber-50 text-slate-900 scale-[1.01]"
                      : isDimmed
                      ? "border-slate-100 bg-slate-50 text-slate-400 cursor-default"
                      : "border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50 active:scale-[0.99]"
                  }`}
                >
                  {option.text}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Loading Screen ───────────────────────────────────────────────────────────

function LoadingScreen() {
  const [msgIdx, setMsgIdx] = useState(0);
  const [dots, setDots] = useState(1);

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIdx((i) => Math.min(i + 1, LOADING_MESSAGES.length - 1));
    }, 2000);
    const dotTimer = setInterval(() => {
      setDots((d) => (d % 3) + 1);
    }, 500);
    return () => {
      clearInterval(msgTimer);
      clearInterval(dotTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-8 animate-fade-in">
        {/* Spinner */}
        <div className="w-14 h-14 border-4 border-slate-700 border-t-amber-400 rounded-full animate-spin mx-auto" />

        {/* Message */}
        <div className="space-y-2">
          <p className="text-white text-xl font-medium min-h-[1.75rem]">
            {LOADING_MESSAGES[msgIdx]}
            {".".repeat(dots)}
          </p>
          <p className="text-slate-600 text-sm">Powered by Claude AI</p>
        </div>
      </div>
    </div>
  );
}

// ─── Result Screen ────────────────────────────────────────────────────────────

function ResultScreen({
  result,
  onRetake,
}: {
  result: GuestResult;
  onRetake: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const handleShare = async () => {
    const shareText = `I just found out I'm the ${result.guestName} of product 😂\n\n"${result.savageLiner}"\n\nFind out which Lenny guest YOU are →`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Which Lenny Guest Are You?",
          text: shareText,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(shareText + "\n" + window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // User cancelled share — ignore
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start p-6 py-12">
      <div
        className={`max-w-lg w-full space-y-5 transition-all duration-500 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        {/* You are… */}
        <div className="text-center space-y-1 pt-4">
          <p className="text-amber-500 text-xs font-semibold tracking-[0.2em] uppercase">
            You are…
          </p>
          <h1 className="text-4xl font-bold text-slate-900">{result.guestName}</h1>
          <p className="text-slate-500 text-sm">{result.guestTitle}</p>
        </div>

        {/* Savage liner */}
        <div className="bg-slate-900 rounded-2xl p-6 text-center">
          <p className="text-amber-300 text-lg font-medium italic leading-snug">
            &ldquo;{result.savageLiner}&rdquo;
          </p>
        </div>

        {/* Traits */}
        <div className="flex gap-2 flex-wrap justify-center">
          {result.traits.map((trait, i) => (
            <span
              key={i}
              className="px-4 py-1.5 bg-amber-100 text-amber-800 rounded-full text-sm font-medium"
            >
              {trait}
            </span>
          ))}
        </div>

        {/* Why matched */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <p className="text-slate-700 leading-relaxed">{result.whyMatched}</p>
        </div>

        {/* Episode link */}
        <a
          href={result.episodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-slate-400 hover:text-slate-700 text-sm transition-colors group w-fit mx-auto"
        >
          <svg
            className="w-4 h-4 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 19V6l12-3v13M9 19c0 1.105-.895 2-2 2s-2-.895-2-2 .895-2 2-2 2 .895 2 2zm12-3c0 1.105-.895 2-2 2s-2-.895-2-2 .895-2 2-2 2 .895 2 2zM9 10l12-3"
            />
          </svg>
          <span className="group-hover:underline underline-offset-2">
            Listen: {result.episodeTitle}
          </span>
        </a>

        {/* Divider */}
        <div className="border-t border-slate-200" />

        {/* CTAs */}
        <div className="flex gap-3">
          <button
            onClick={handleShare}
            className="flex-1 py-3.5 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-semibold rounded-xl transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            {copied ? "Copied!" : "Share result"}
          </button>
          <button
            onClick={onRetake}
            className="flex-1 py-3.5 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 font-semibold rounded-xl border border-slate-200 transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            Retake quiz
          </button>
        </div>

        {/* Credit */}
        <p className="text-center text-slate-400 text-xs pb-4">
          Built on{" "}
          <a
            href="https://www.lennyspodcast.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-600 underline underline-offset-2"
          >
            Lenny&apos;s Podcast
          </a>{" "}
          data · Powered by Claude AI
        </p>
      </div>
    </div>
  );
}

// ─── Error Screen ─────────────────────────────────────────────────────────────

function ErrorScreen({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="max-w-sm w-full text-center space-y-6 animate-fade-in">
        <p className="text-4xl">😬</p>
        <div className="space-y-2">
          <h2 className="text-white text-xl font-semibold">Something went wrong</h2>
          <p className="text-slate-400 text-sm">
            The algorithm failed. Even great products have bugs.
          </p>
        </div>
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold rounded-xl transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [result, setResult] = useState<GuestResult | null>(null);

  const handleAnswer = async (optionId: string) => {
    const question = questions[currentQuestion];
    const option = question.options.find((o) => o.id === optionId)!;

    const newAnswers: Answer[] = [
      ...answers,
      {
        questionId: question.id,
        questionText: question.text,
        optionText: option.text,
      },
    ];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      // All 8 answered — call Claude
      setScreen("loading");
      try {
        const res = await fetch("/api/match", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers: newAnswers }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: GuestResult = await res.json();
        setResult(data);
        setScreen("result");
      } catch (err) {
        console.error("Match failed:", err);
        setScreen("error");
      }
    }
  };

  const handleRetake = () => {
    setScreen("intro");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <>
      {screen === "intro" && <IntroScreen onStart={() => setScreen("quiz")} />}

      {screen === "quiz" && (
        <QuizScreen
          key={currentQuestion} // force remount per question → resets local state
          question={questions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {screen === "loading" && <LoadingScreen />}

      {screen === "result" && result && (
        <ResultScreen result={result} onRetake={handleRetake} />
      )}

      {screen === "error" && <ErrorScreen onRetry={handleRetake} />}
    </>
  );
}
