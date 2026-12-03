import {
  profile,
  projects as curatedProjects,
  type ProjectCategory,
  type ProjectItem,
} from "@/app/data";

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  stargazers_count: number;
  updated_at: string;
  topics?: string[];
}

const IGNORED_REPOS = new Set(["portafolio", "bigdata"]);

const FALLBACK_IMAGES: Record<ProjectCategory, string> = {
  "Full Stack":
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800",
  "Móvil & IA":
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800",
  "Backend & Datos":
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800",
  Frontend:
    "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800",
};

function inferCategory(language: string | null): ProjectCategory {
  if (language === "Dart") return "Móvil & IA";
  if (language === "Java" || language === "Python") return "Backend & Datos";
  return "Full Stack";
}

function formatRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export async function getPortfolioProjects(): Promise<ProjectItem[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "portafolio-juan-avila",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }
    );

    if (!response.ok) {
      return curatedProjects;
    }

    const repos = (await response.json()) as GitHubRepo[];
    if (!Array.isArray(repos)) {
      return curatedProjects;
    }

    const repoByName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
    const matchedNames = new Set<string>();

    const enrichedCurated = curatedProjects.map((project) => {
      const key = project.repoName?.toLowerCase();
      const liveRepo = key ? repoByName.get(key) : undefined;
      if (!liveRepo) return project;

      matchedNames.add(liveRepo.name.toLowerCase());
      return {
        ...project,
        repoUrl: liveRepo.html_url,
        demoUrl: project.demoUrl || liveRepo.homepage || undefined,
        updatedAt: liveRepo.updated_at,
        stars: liveRepo.stargazers_count,
      };
    });

    const discoveredRepos: ProjectItem[] = repos
      .filter((repo) => {
        const lower = repo.name.toLowerCase();
        return !repo.fork && !IGNORED_REPOS.has(lower) && !matchedNames.has(lower);
      })
      .map((repo) => {
        const category = inferCategory(repo.language);
        const techs = [
          ...(repo.language ? [repo.language] : []),
          ...(repo.topics ?? []).slice(0, 4),
        ];

        return {
          id: `gh-${repo.name}`,
          repoName: repo.name,
          title: formatRepoTitle(repo.name),
          category,
          summary:
            repo.description ||
            `Repositorio público en GitHub${repo.language ? ` desarrollado con ${repo.language}` : ""}.`,
          description:
            repo.description ||
            `Proyecto sincronizado automáticamente desde github.com/${profile.githubUsername}/${repo.name}.`,
          highlights: [
            `Repositorio público: ${repo.name}`,
            ...(repo.language ? [`Lenguaje principal: ${repo.language}`] : []),
            ...(repo.homepage ? ["Cuenta con despliegue en vivo"] : []),
          ],
          technologies: techs.length > 0 ? techs : ["GitHub"],
          imageSrc: FALLBACK_IMAGES[category],
          repoUrl: repo.html_url,
          demoUrl: repo.homepage || undefined,
          status: repo.homepage ? "En producción" : "Repositorio GitHub",
          updatedAt: repo.updated_at,
          stars: repo.stargazers_count,
        };
      });

    return [...enrichedCurated, ...discoveredRepos].sort((a, b) => {
      const timeA = a.updatedAt ? Date.parse(a.updatedAt) : 0;
      const timeB = b.updatedAt ? Date.parse(b.updatedAt) : 0;
      return timeB - timeA;
    });
  } catch {
    return curatedProjects;
  }
}
