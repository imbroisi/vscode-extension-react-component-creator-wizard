import { defineConfig } from '@vscode/test-cli';

export default defineConfig({
	files: '__tests-vscode__/**/*.test.ts',
	// The repo lives on a long volume path. VS Code's IPC socket must stay
	// under macOS's 103-character limit, so keep these directories in /tmp.
	launchArgs: [
		'--user-data-dir=/tmp/vscode-rccw-data',
		'--extensions-dir=/tmp/vscode-rccw-ext',
	],
});
