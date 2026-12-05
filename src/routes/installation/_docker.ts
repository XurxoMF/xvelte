import type { InstallationGuideSlug } from "./_data";

type PackageManager = "bun" | "npm" | "pnpm";
type ServerRuntime = "bun" | "node";

type PackageManagerDocker = {
	baseImage: string;
	lockfile: string;
	setup: string;
	install: string;
	installProduction: string;
	build: string;
};

export type DockerFiles = {
	dockerignore: string;
	dockerfile: string;
	compose: string;
	nginx?: string | undefined;
};

const packageManagerDocker = {
	bun: {
		baseImage: "oven/bun:alpine",
		lockfile: "bun.lock",
		setup: "",
		install: "bun install --frozen-lockfile",
		installProduction: "bun install --frozen-lockfile --production --ignore-scripts",
		build: "bun run build"
	},
	npm: {
		baseImage: "node:24-alpine",
		lockfile: "package-lock.json",
		setup: "",
		install: "npm ci",
		installProduction: "npm ci --omit=dev --ignore-scripts",
		build: "npm run build"
	},
	pnpm: {
		baseImage: "node:24-alpine",
		lockfile: "pnpm-lock.yaml",
		setup: "RUN corepack enable\n",
		install: "pnpm install --frozen-lockfile",
		installProduction: "pnpm install --frozen-lockfile --prod --ignore-scripts",
		build: "pnpm build"
	}
} satisfies Record<PackageManager, PackageManagerDocker>;

const dockerignore = `.git
.github
.svelte-kit
.vscode
build
node_modules
src-tauri/target
.env
.env.*
!.env.example`;

const compose = `services:
  app:
    image: app:local
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "\${PORT:-3000}:3000"
    restart: unless-stopped`;

const nginxBase = `server {
	listen 3000 default_server;
	listen [::]:3000 default_server;
	server_name _;

	root /usr/share/nginx/html;
	index index.html;
	charset utf-8;
	absolute_redirect off;

	add_header X-Content-Type-Options "nosniff" always;
	add_header Referrer-Policy "strict-origin-when-cross-origin" always;

	location /_app/immutable/ {
		try_files $uri =404;
		expires 1y;
		add_header Cache-Control "public, immutable";
	}

	location = /health {
		access_log off;
		default_type text/plain;
		return 200 "ok\\n";
	}

	__ROUTE_LOCATION__

	gzip on;
	gzip_vary on;
	gzip_min_length 1024;
	gzip_types
		text/plain
		text/css
		application/javascript
		application/json
		application/xml
		image/svg+xml;
}`;

const ssgNginx = nginxBase.replace(
	"__ROUTE_LOCATION__",
	`location / {
		try_files $uri $uri.html $uri/ =404;
	}`
);

const spaNginx = nginxBase.replace(
	"__ROUTE_LOCATION__",
	`location = /200.html {
		internal;
	}

	location / {
		try_files $uri $uri/ /200.html;
	}`
);

/**
 * Creates the SSR image from the selected package manager and production runtime.
 *
 * @param packageManager - Package manager whose lockfile and install commands the image uses.
 * @param serverRuntime - Runtime that serves the adapter output in production.
 * @returns A complete multistage Dockerfile.
 */
function createSsrDockerfile(packageManager: PackageManager, serverRuntime: ServerRuntime) {
	const manager = packageManagerDocker[packageManager];
	const buildCommand = packageManager === "bun" && serverRuntime === "bun" ? "bun run --bun build" : manager.build;
	const runtimeImage = serverRuntime === "bun" ? "oven/bun:alpine" : "node:24-alpine";
	const healthcheckRuntime = serverRuntime === "bun" ? "bun" : "node";
	const command = serverRuntime === "bun" ? `["bun", "./build"]` : `["node", "build"]`;

	return `FROM ${manager.baseImage} AS build

WORKDIR /app

${manager.setup}COPY package.json ${manager.lockfile} ./
RUN ${manager.install}

COPY . .
RUN ${buildCommand}

FROM ${manager.baseImage} AS dependencies

WORKDIR /app

${manager.setup}COPY package.json ${manager.lockfile} ./
RUN ${manager.installProduction}

FROM ${runtimeImage} AS production

WORKDIR /app

ENV HOST=0.0.0.0
ENV PORT=3000
ENV NODE_ENV=production

COPY package.json ./
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=build /app/build ./build

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
	CMD ${healthcheckRuntime} -e "fetch('http://127.0.0.1:3000/').then(response => process.exit(response.ok ? 0 : 1)).catch(() => process.exit(1))" || exit 1

CMD ${command}`;
}

/**
 * Creates an Nginx image for a static build directory.
 *
 * @param packageManager - Package manager whose lockfile and build commands the image uses.
 * @param outputDirectory - Build-stage directory copied into the Nginx document root.
 * @returns A complete multistage Dockerfile.
 */
function createStaticDockerfile(packageManager: PackageManager, outputDirectory: string) {
	const manager = packageManagerDocker[packageManager];

	return `FROM ${manager.baseImage} AS build

WORKDIR /app

${manager.setup}COPY package.json ${manager.lockfile} ./
RUN ${manager.install}

COPY . .
RUN ${manager.build}

FROM nginx/nginx-unprivileged:alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=nginx:nginx /app/${outputDirectory} /usr/share/nginx/html

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
	CMD wget -q -O /dev/null http://127.0.0.1:3000/health || exit 1`;
}

/**
 * Returns the complete copyable Docker file set for one installation guide.
 *
 * @param kind - Rendering and deployment mode documented by the guide.
 * @param packageManager - Package manager selected by the reader.
 * @param serverRuntime - SSR runtime selected by the reader; ignored by static modes.
 * @returns Docker, Compose, and optional Nginx source ready to paste into project files.
 */
export function getDockerFiles(kind: InstallationGuideSlug, packageManager: PackageManager, serverRuntime: ServerRuntime): DockerFiles {
	if (kind === "web-ssr") {
		return {
			dockerignore,
			dockerfile: createSsrDockerfile(packageManager, serverRuntime),
			compose
		};
	}

	const includesTauri = kind === "web-tauri";
	const isSsg = kind === "web-ssg";

	return {
		dockerignore,
		dockerfile: createStaticDockerfile(packageManager, includesTauri ? "build/web" : "build"),
		compose,
		nginx: isSsg ? ssgNginx : spaNginx
	};
}
