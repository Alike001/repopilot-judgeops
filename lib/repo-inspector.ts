import type { RepoInspection } from "@/lib/types";

const DEFAULT_REPO_URL = "https://github.com/Alike001/repopilot-judgeops";

function parseGitHubUrl(repoUrl: string) {
  try {
    const url = new URL(repoUrl);
    if (url.hostname !== "github.com") return null;
    const [owner, rawRepo] = url.pathname.replace(/^\/+/, "").split("/");
    if (!owner || !rawRepo) return null;
    return { owner, repo: rawRepo.replace(/\.git$/, "") };
  } catch {
    return null;
  }
}

function fallbackInspection(repoUrl = DEFAULT_REPO_URL, error?: string): RepoInspection {
  const parsed = parseGitHubUrl(repoUrl) ?? { owner: "Alike001", repo: "repopilot-judgeops" };
  return {
    repoUrl,
    owner: parsed.owner,
    repo: parsed.repo,
    defaultBranch: "main",
    description: "Autonomous hackathon repository readiness agent for Jurix-style AI judging.",
    homepage: "https://repopilot-judgeops.vercel.app",
    files: ["README.md", ".env.example", "Dockerfile", "package.json", ".github/workflows/ci.yml", "tests/audit-engine.test.ts", "docs/architecture.md"],
    hasReadme: true,
    hasPackageJson: true,
    hasEnvExample: true,
    hasTests: true,
    hasDockerfile: true,
    hasCi: true,
    hasDocs: true,
    fetchedLive: false,
    error
  };
}

async function githubFetch<T>(url: string): Promise<T> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "RepoPilot-JudgeOps"
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(url, { headers, next: { revalidate: 120 } });
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} for ${url}`);
  }
  return (await response.json()) as T;
}

export async function inspectGitHubRepo(repoUrl = DEFAULT_REPO_URL): Promise<RepoInspection> {
  const parsed = parseGitHubUrl(repoUrl);
  if (!parsed) return fallbackInspection(repoUrl, "Only public github.com repository URLs are supported in this build.");

  try {
    const repoMeta = await githubFetch<{
      default_branch: string;
      description: string | null;
      homepage: string | null;
    }>(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}`);

    const tree = await githubFetch<{
      tree: Array<{ path: string; type: string }>;
    }>(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/trees/${repoMeta.default_branch}?recursive=1`);

    const files = tree.tree.filter((item) => item.type === "blob").map((item) => item.path);
    const lowerFiles = files.map((file) => file.toLowerCase());
    const hasPath = (predicate: (file: string) => boolean) => lowerFiles.some(predicate);

    return {
      repoUrl,
      owner: parsed.owner,
      repo: parsed.repo,
      defaultBranch: repoMeta.default_branch,
      description: repoMeta.description ?? undefined,
      homepage: repoMeta.homepage ?? undefined,
      files: files.slice(0, 80),
      hasReadme: hasPath((file) => file === "readme.md"),
      hasPackageJson: hasPath((file) => file === "package.json"),
      hasEnvExample: hasPath((file) => file === ".env.example" || file.endsWith("/.env.example")),
      hasTests: hasPath((file) => file.startsWith("test/") || file.startsWith("tests/") || file.includes(".test.") || file.includes(".spec.")),
      hasDockerfile: hasPath((file) => file === "dockerfile" || file.endsWith("/dockerfile")),
      hasCi: hasPath((file) => file.startsWith(".github/workflows/")),
      hasDocs: hasPath((file) => file.startsWith("docs/") || file.endsWith("architecture.md") || file.endsWith("pitch.md")),
      fetchedLive: true
    };
  } catch (error) {
    return fallbackInspection(repoUrl, error instanceof Error ? error.message : "GitHub inspection failed.");
  }
}

export const defaultRepoUrl = DEFAULT_REPO_URL;
