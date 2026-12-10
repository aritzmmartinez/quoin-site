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

export const DOCKER_COMPOSE = `mkdir backups
docker compose up -d`;

// Android closed beta: join the Google Group, then opt in on Google Play.
// While it is null the Beta section is not rendered and the Hero, Download
// and FAQ say the beta is coming soon; set it to switch them all to "open",
// pointing at #beta so everyone sees both steps.
export const BETA: { group: string; optIn: string } | null = {
  group: "https://groups.google.com/g/quoin-beta",
  optIn: "https://play.google.com/apps/testing/dev.aritzmmartinez.quoin",
};
