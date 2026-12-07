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

// Google Group that grants access to the Android closed beta. While it is
// null the Beta section is not rendered and the Hero, Download and FAQ say
// the beta is coming soon; set the URL to switch them all to "open".
export const BETA_GROUP: string | null = null;
