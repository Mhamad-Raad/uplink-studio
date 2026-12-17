import type { ToolGroup } from "@/lib/schemas";

/** "Tools we work with": only what we really use on client work. Camera brands come later (owner to confirm). */
export const toolGroups: ToolGroup[] = [
  {
    id: "software",
    tools: [
      { name: "React", icon: "react", use: "Websites" },
      {
        name: "Next.js",
        icon: "nextjs",
        use: "Fast websites",
      },
      {
        name: "TypeScript",
        icon: "typescript",
        use: "Safer code",
      },
      { name: "Node.js", icon: "nodejs", use: "Servers" },
      {
        name: "NestJS",
        icon: "nestjs",
        use: "Business systems",
      },
      {
        name: "PostgreSQL",
        icon: "postgresql",
        use: "Databases",
      },
      {
        name: "Flutter",
        icon: "flutter",
        use: "Phone apps",
      },
      {
        name: "Laravel",
        icon: "laravel",
        use: "Online shops",
      },
    ],
  },
  {
    id: "servers",
    tools: [
      {
        name: "Cloudflare",
        icon: "cloudflare",
        use: "Fast and safe",
      },
      { name: "Vercel", icon: "vercel", use: "Hosting" },
      { name: "Linux", icon: "linux", use: "Servers" },
    ],
  },
  {
    id: "ai",
    tools: [
      {
        name: "Claude",
        icon: "claude",
        use: "Writing code",
      },
      {
        name: "ChatGPT",
        icon: "chatgpt",
        use: "Ideas and text",
      },
      {
        name: "Gemini",
        icon: "gemini",
        use: "Search and images",
      },
    ],
  },
];
