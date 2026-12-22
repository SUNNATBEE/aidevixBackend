// sunnatbeeCLI config/agents.conf (origin/main) dan olingan nom va buyruqlar.
// Agent qo'shilsa shu ro'yxatni ham yangilang; README'dagi son bilan bir xil bo'lishi kerak.
export const AGENT_GROUPS: { title: string; agents: [name: string, command: string][] }[] = [
  {
    title: "Kod yozish agentlari",
    agents: [
      ["Claude Code", "claude"],
      ["OpenAI Codex", "codex"],
      ["Gemini CLI", "gemini"],
      ["GitHub Copilot", "copilot"],
      ["OpenCode", "opencode"],
      ["Crush", "crush"],
      ["Qwen Code", "qwen"],
      ["Continue", "cn"],
      ["Cursor Agent", "cursor-agent"],
      ["Plandex", "plandex"],
      ["Freebuff", "freebuff"],
      ["Codebuff", "codebuff"],
      ["Amp", "amp"],
      ["Droid", "droid"],
      ["Auggie", "auggie"],
      ["Jules", "jules"],
      ["Forge", "forge"],
      ["iFlow CLI", "iflow"],
      ["Qodo Command", "qodo"],
      ["CodeBuddy", "codebuddy"],
      ["Kimi CLI", "kimi"],
      ["Nanocoder", "nanocoder"],
      ["Micro Agent", "micro-agent"],
      ["Amazon Q", "q chat"],
      ["Cody", "cody"],
      ["Cline CLI", "cline"],
      ["Kilo CLI", "kilo"],
      ["Grok Build", "grok"],
      ["Antigravity", "antigravity"],
    ],
  },
  {
    title: "Juftlik dasturlash",
    agents: [
      ["Aider", "aider"],
    ],
  },
  {
    title: "Avtonom agentlar",
    agents: [
      ["Goose", "goose session"],
      ["Open Interpreter", "interpreter"],
      ["OpenHands", "openhands"],
      ["SWE-agent", "sweagent"],
      ["gptme", "gptme"],
      ["gpt-engineer", "gpte"],
    ],
  },
  {
    title: "Lokal modellar",
    agents: [
      ["Ollama", "ollama run llama3.2"],
    ],
  },
  {
    title: "Chat va yordamchi CLI'lar",
    agents: [
      ["llm", "llm"],
      ["AIChat", "aichat"],
      ["Shell GPT", "sgpt"],
      ["Mods", "mods"],
      ["AI Shell", "ai-shell"],
      ["Fabric", "fabric"],
      ["Gorilla CLI", "gorilla"],
    ],
  },
  {
    title: "Ish jarayoni vositalari",
    agents: [
      ["GitHub CLI", "gh"],
      ["CodeRabbit", "coderabbit"],
      ["aicommits", "aicommits"],
    ],
  },
];

export const AGENT_COUNT = AGENT_GROUPS.reduce((n, g) => n + g.agents.length, 0);
