const REPO = "https://github.com/aritzmmartinez/quoin";

export const links = {
  repo: REPO,
  changelog: `${REPO}/blob/main/CHANGELOG.md`,
  newIssue: `${REPO}/issues/new`,
  compose: `${REPO}/blob/main/compose.yaml`,
  dockerGuide: `${REPO}#with-docker`,
  dockerHub: "https://hub.docker.com/r/aritzmmartinez/quoin",
  contact: "mailto:quoin@aritzmmartinez.dev",
} as const;

export const external = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
export const isExternal = (href: string) => /^https?:\/\//.test(href);

export const DOCKER_COMPOSE = `mkdir backups
docker compose up -d`;

export const BETA: { group: string; optIn: string } | null = {
  group: "https://groups.google.com/g/quoin-beta",
  optIn: "https://play.google.com/apps/testing/dev.aritzmmartinez.quoin",
};
