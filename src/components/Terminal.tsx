"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { resumeData } from "@/data/resume";

interface CommandDef {
  name: string;
  description: string;
}

const COMMANDS: CommandDef[] = [
  { name: "bio", description: "About me and background" },
  { name: "resume", description: "Full formatted resume" },
  { name: "experience", description: "Work and research experience" },
  { name: "education", description: "Degree and coursework" },
  { name: "projects", description: "Selected software projects" },
  { name: "skills", description: "Languages, scientific computing, and ML" },
  { name: "contact", description: "GitHub and LinkedIn links" },
  { name: "help", description: "List all available commands" },
  { name: "clear", description: "Clear terminal screen" },
];

interface HistoryEntry {
  id: number;
  command: string;
  output: React.ReactNode;
}

const BOX_WIDTH = 74;

function wrapLine(text: string, width: number, subsequentIndent = ""): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];

  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= width) {
      current += " " + word;
    } else {
      lines.push(current);
      current = subsequentIndent + word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function boxRule(width = BOX_WIDTH): string {
  return `+${"-".repeat(width + 2)}+`;
}

function boxRow(text: string, width = BOX_WIDTH): string {
  return `| ${text.padEnd(width, " ")} |`;
}

function buildSectionBox(title: string, groups: string[][], width = BOX_WIDTH): string {
  const out: string[] = [
    boxRule(width),
    boxRow(title, width),
    boxRule(width),
  ];

  groups.forEach((group, idx) => {
    if (idx > 0) {
      out.push(boxRule(width));
    }
    for (const rawLine of group) {
      if (rawLine === "") {
        out.push(boxRow("", width));
      } else if (rawLine.startsWith("- ")) {
        const wrapped = wrapLine(rawLine, width, "  ");
        wrapped.forEach((w) => out.push(boxRow(w, width)));
      } else {
        const wrapped = wrapLine(rawLine, width);
        wrapped.forEach((w) => out.push(boxRow(w, width)));
      }
    }
  });

  out.push(boxRule(width));
  return out.join("\n");
}

function AsciiBlock({ text }: { text: string }) {
  return (
    <pre className="whitespace-pre overflow-x-auto leading-relaxed font-normal text-sm sm:text-base">
      {text}
    </pre>
  );
}

function formatBio(): string {
  const groups = resumeData.profile.bio.map((p) => [p]);
  return buildSectionBox("BIO", groups);
}

function formatExperience(): string {
  const groups = resumeData.experience.map((exp) => {
    const lines = [
      exp.role,
      `${exp.company}, ${exp.location}`,
      exp.period,
    ];
    if (exp.bullets.length > 0) {
      lines.push("");
      exp.bullets.forEach((b) => lines.push(`- ${b}`));
    }
    return lines;
  });
  return buildSectionBox("EXPERIENCE", groups);
}

function formatEducation(): string {
  const groups = resumeData.education.map((edu) => {
    const lines = [
      edu.institution,
      edu.degree,
      edu.period,
    ];
    if (edu.honors) {
      lines.push(`Honors: ${edu.honors}`);
    }
    lines.push("");
    lines.push(`Current Coursework: ${edu.currentCoursework.join(", ")}`);
    lines.push(`Completed Coursework: ${edu.completedCoursework.join(", ")}`);
    return lines;
  });
  return buildSectionBox("EDUCATION", groups);
}

function formatProjects(): string {
  const groups = resumeData.projects.map((proj) => {
    const lines = [
      proj.name,
      `Stack: ${proj.technologies.join(", ")}`,
    ];
    if (proj.bullets.length > 0) {
      lines.push("");
      proj.bullets.forEach((b) => lines.push(`- ${b}`));
    }
    return lines;
  });
  return buildSectionBox("PROJECTS", groups);
}

function formatSkills(): string {
  const { skills } = resumeData;
  return buildSectionBox("SKILLS", [
    [
      `Languages:            ${skills.languages.join(", ")}`,
      `Scientific Computing: ${skills.scientificcomputing.join(", ")}`,
      `Machine Learning:     ${skills.machinelearning.join(", ")}`,
    ],
  ]);
}

function formatContact(): string {
  const lines = resumeData.profile.socials.map(
    (s) => `${(s.label + ":").padEnd(11, " ")} ${s.url}`
  );
  return buildSectionBox("CONTACT", [lines]);
}

function formatHelp(): string {
  const cmdLines = COMMANDS.map(
    (cmd) => `${cmd.name.padEnd(13, " ")} ${cmd.description}`
  );
  return buildSectionBox("AVAILABLE COMMANDS", [
    cmdLines,
    ["Tab or Right Arrow to autofill, Up or Down for history, Ctrl+L to clear."],
  ]);
}

function formatRicci(): string {
  return [
    "                               ..--\"\"--..",
    "                            .-'   |  |   '-.",
    "    ..---..               .'  /   |  |   \\  '.               ..---..",
    "  .'  / |  '.           .'   /    |  |    \\   '.           .'  | \\  '.",
    " /   /  |   |''--...--''    |     |  |     |    ''--...--''|   |  \\   \\",
    "|---/---+---|----+----+-----+-----+--+-----+-----+----+----|---+---\\---|",
    " \\   \\  |   |..--'''--..    |     |  |     |    ..--'''--..|   |  /   /",
    "  '.  \\ |  .'           '.   \\    |  |    /   .'           '.  | /  .'",
    "    ''---''               '.  \\   |  |   /  .'               ''---''",
    "                            '-.   |  |   .-'",
    "                               ''--..--''",
  ].join("\n");
}

function format42(): string {
  return "The Answer to the Ultimate Question of Life, the Universe, and Everything.";
}

function renderResume() {
  return (
    <div className="space-y-4">
      <AsciiBlock text={formatBio()} />
      <AsciiBlock text={formatEducation()} />
      <AsciiBlock text={formatExperience()} />
      <AsciiBlock text={formatProjects()} />
      <AsciiBlock text={formatSkills()} />
      <AsciiBlock text={formatContact()} />
    </div>
  );
}

export default function Terminal() {
  const [input, setInput] = useState("");
  const [cursorPos, setCursorPos] = useState(0);
  const [isFocused, setIsFocused] = useState(true);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  const promptLabel = "guest:~$";

  const suggestions = useMemo(() => {
    const query = input.trim().toLowerCase();
    if (!query) return [];
    return COMMANDS.filter((c) => c.name.startsWith(query));
  }, [input]);

  const ghostSuffix = useMemo(() => {
    const trimmed = input.trimStart().toLowerCase();
    if (!trimmed || suggestions.length === 0) return "";
    const top = suggestions[0].name;
    if (top.startsWith(trimmed) && top !== trimmed) {
      return top.slice(trimmed.length);
    }
    return "";
  }, [input, suggestions]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const syncCursor = () => {
    if (inputRef.current) {
      setCursorPos(inputRef.current.selectionStart ?? input.length);
    }
  };

  const executeCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev]);
    setHistoryCursor(-1);
    setInput("");
    setCursorPos(0);

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    let output: React.ReactNode;
    switch (cmd) {
      case "bio":
        output = <AsciiBlock text={formatBio()} />;
        break;
      case "experience":
        output = <AsciiBlock text={formatExperience()} />;
        break;
      case "education":
        output = <AsciiBlock text={formatEducation()} />;
        break;
      case "projects":
        output = <AsciiBlock text={formatProjects()} />;
        break;
      case "skills":
        output = <AsciiBlock text={formatSkills()} />;
        break;
      case "resume":
        output = renderResume();
        break;
      case "contact":
        output = <AsciiBlock text={formatContact()} />;
        break;
      case "help":
        output = <AsciiBlock text={formatHelp()} />;
        break;
      case "ricci":
      case "soliton":
        output = <AsciiBlock text={formatRicci()} />;
        break;
      case "42":
        output = <AsciiBlock text={format42()} />;
        break;
      default:
        output = (
          <div>
            command not found: {cmd}. type help for available commands.
          </div>
        );
    }

    setHistory((prev) => [
      ...prev,
      { id: nextId.current++, command: cmd, output },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(input);
      return;
    }

    if (
      e.key === "Tab" ||
      (e.key === "ArrowRight" && ghostSuffix && cursorPos === input.length)
    ) {
      if (suggestions.length > 0 && input.trim()) {
        e.preventDefault();
        const completed = suggestions[0].name;
        setInput(completed);
        setCursorPos(completed.length);
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyCursor + 1, cmdHistory.length - 1);
      const nextCmd = cmdHistory[nextIdx];
      setHistoryCursor(nextIdx);
      setInput(nextCmd);
      setCursorPos(nextCmd.length);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput("");
        setCursorPos(0);
      } else {
        const nextIdx = historyCursor - 1;
        const nextCmd = cmdHistory[nextIdx];
        setHistoryCursor(nextIdx);
        setInput(nextCmd);
        setCursorPos(nextCmd.length);
      }
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setHistory([]);
    }
  };

  const beforeCursor = input.slice(0, cursorPos);
  const charAtCursor = input[cursorPos] ?? "";
  const afterCursor = input.slice(cursorPos + (charAtCursor ? 1 : 0));

  return (
    <div
      className="min-h-screen w-full bg-black text-white p-4 sm:p-6 md:p-8 text-sm sm:text-base font-normal cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="max-w-4xl space-y-6">
        {history.map((entry) => (
          <div key={entry.id} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="shrink-0">{promptLabel}</span>
              <span>{entry.command}</span>
            </div>
            <div>{entry.output}</div>
          </div>
        ))}

        {/* Active Command Prompt */}
        <div className="flex items-center gap-2">
          <span className="shrink-0">{promptLabel}</span>
          <div className="relative flex-1 flex items-center min-h-[1.5em]">
            {/* Visual text + thick block insert cursor + ghost autofill */}
            <div
              aria-hidden="true"
              className="pointer-events-none flex items-center whitespace-pre"
            >
              <span>{beforeCursor}</span>
              <span
                className={`inline-block min-w-[0.6em] h-[1.2em] leading-[1.2em] ${
                  isFocused
                    ? "bg-white text-black terminal-block-cursor"
                    : "border border-white text-white"
                }`}
              >
                {charAtCursor || " "}
              </span>
              <span>{afterCursor}</span>
              {ghostSuffix && (
                <span className="text-neutral-600">{ghostSuffix}</span>
              )}
            </div>

            {/* Hidden-caret native input for typing & mobile keyboard */}
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setCursorPos(e.target.selectionStart ?? e.target.value.length);
              }}
              onKeyDown={handleKeyDown}
              onKeyUp={syncCursor}
              onClick={syncCursor}
              onSelect={syncCursor}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              autoFocus
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal command input"
              className="absolute inset-0 w-full bg-transparent text-transparent caret-transparent outline-none"
            />
          </div>
        </div>

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
