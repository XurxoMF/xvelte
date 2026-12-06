export type OperatingSystem = "windows" | "linux" | "macos";

type PlatformCommands = {
	findLatestRelease: string;
	cloneRelease: string;
	copyWebLibrary: string;
	copyCompleteLibrary: string;
	copyTauriLibrary: string;
	copyTauriApplication: string;
	copyStyles: string;
	copyMessages: string;
	copyInlangProject: string;
	copyTooling: string;
	copyEditorSettings: string;
	createSkillDirectory: string;
	copySkill: string;
	removeSource: string;
};

const posixCommands = {
	findLatestRelease: `XVELTE_RELEASE=$(curl -fsSL https://api.github.com/repos/XurxoMF/xvelte/releases/latest | grep '"tag_name"' | cut -d '"' -f 4)`,
	cloneRelease: `git -c core.autocrlf=false clone --depth 1 --branch "$XVELTE_RELEASE" https://github.com/XurxoMF/xvelte.git .xvelte-source`,
	copyWebLibrary: "cp -R .xvelte-source/src/lib/. src/lib/ && rm -rf src/lib/tauri",
	copyCompleteLibrary: "cp -R .xvelte-source/src/lib/. src/lib/",
	copyTauriLibrary: "cp -R .xvelte-source/src/lib/tauri src/lib/tauri",
	copyTauriApplication: "cp -R .xvelte-source/src-tauri ./src-tauri",
	copyStyles: "cp .xvelte-source/src/routes/layout.css src/routes/layout.css",
	copyMessages: "cp -R .xvelte-source/messages ./messages",
	copyInlangProject: "cp -R .xvelte-source/project.inlang ./project.inlang",
	copyTooling:
		"cp .xvelte-source/.gitattributes .xvelte-source/.editorconfig .xvelte-source/.prettierrc .xvelte-source/.prettierignore .xvelte-source/eslint.config.js ./",
	copyEditorSettings: "mkdir -p .vscode && cp -R .xvelte-source/.vscode/. .vscode/",
	createSkillDirectory: "mkdir -p .agents/skills/xvelte",
	copySkill: "cp -R .xvelte-source/.agents/skills/xvelte/. .agents/skills/xvelte/",
	removeSource: "rm -rf .xvelte-source"
} satisfies PlatformCommands;

export const platformCommands = {
	windows: {
		findLatestRelease: "$xvelteRelease = (Invoke-RestMethod https://api.github.com/repos/XurxoMF/xvelte/releases/latest).tag_name",
		cloneRelease: "git -c core.autocrlf=false clone --depth 1 --branch $xvelteRelease https://github.com/XurxoMF/xvelte.git .xvelte-source",
		copyWebLibrary: "Copy-Item -Recurse -Force .xvelte-source/src/lib/* src/lib/; Remove-Item -Recurse -Force src/lib/tauri",
		copyCompleteLibrary: "Copy-Item -Recurse -Force .xvelte-source/src/lib/* src/lib/",
		copyTauriLibrary: "Copy-Item -Recurse -Force .xvelte-source/src/lib/tauri src/lib/tauri",
		copyTauriApplication: "Copy-Item -Recurse -Force .xvelte-source/src-tauri ./src-tauri",
		copyStyles: "Copy-Item -Force .xvelte-source/src/routes/layout.css src/routes/layout.css",
		copyMessages: "Copy-Item -Recurse -Force .xvelte-source/messages ./messages",
		copyInlangProject: "Copy-Item -Recurse -Force .xvelte-source/project.inlang ./project.inlang",
		copyTooling:
			"Copy-Item -Force .xvelte-source/.gitattributes,.xvelte-source/.editorconfig,.xvelte-source/.prettierrc,.xvelte-source/.prettierignore,.xvelte-source/eslint.config.js ./",
		copyEditorSettings: "New-Item -ItemType Directory -Force .vscode | Out-Null; Copy-Item -Recurse -Force .xvelte-source/.vscode/* .vscode/",
		createSkillDirectory: "New-Item -ItemType Directory -Force .agents/skills/xvelte",
		copySkill: "Copy-Item -Recurse -Force .xvelte-source/.agents/skills/xvelte/* .agents/skills/xvelte/",
		removeSource: "Remove-Item -Recurse -Force .xvelte-source"
	},
	linux: posixCommands,
	macos: posixCommands
} satisfies Record<OperatingSystem, PlatformCommands>;
