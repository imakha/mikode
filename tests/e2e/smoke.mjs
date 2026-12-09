import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import electronPath from 'electron';
import { _electron as electron } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const workspaceRoot = await mkdtemp(path.join(tmpdir(), 'mikode-e2e-'));
await writeFile(path.join(workspaceRoot, 'README.md'), '# MIKOde workspace\nRead-only content.\n');
await mkdir(path.join(workspaceRoot, 'src'));
await writeFile(path.join(workspaceRoot, 'src', 'index.ts'), 'export const value = 42;\n');
await mkdir(path.join(workspaceRoot, 'node_modules'));
await writeFile(path.join(workspaceRoot, 'node_modules', 'hidden.js'), 'hidden\n');

const env = { ...process.env, MIKODE_TEST_WORKSPACE: workspaceRoot };
delete env.ELECTRON_RUN_AS_NODE;

const app = await electron.launch({
  executablePath: electronPath,
  args: [root],
  cwd: root,
  env,
});

try {
  const page = await app.firstWindow({ timeout: 20_000 });

  await page.locator('[data-testid="sidebar"]').waitFor();
  await page.locator('[data-testid="chat-zone"]').waitFor();
  await page.locator('[data-testid="statusbar"]').waitFor();
  await page.waitForFunction(() => Boolean(document.documentElement.dataset.theme));

  const statusText = await page.getByTestId('statusbar').innerText();
  assert.match(statusText, /MIKOde v0\.1\.0/);
  assert.match(statusText, /Ready/);
  assert.match(statusText, /No folder/);

  await page.getByTestId('nav-files').click();
  await page.getByTestId('main-zone').waitFor();
  await page.getByTestId('open-folder').click();
  await page.getByTestId('file-tree').waitFor();

  assert.equal(await page.locator('[data-path="node_modules"]').count(), 0);
  assert.equal(await page.locator('[data-path="README.md"]').count(), 1);
  assert.equal(await page.locator('[data-path="src"]').count(), 1);

  const outsideError = await page.evaluate(async () => {
    try {
      await window.mikode.workspace.read('../etc/passwd');
      return 'NO_ERROR';
    } catch (error) {
      return error instanceof Error ? error.message : String(error);
    }
  });
  assert.match(outsideError, /E_PATH_OUTSIDE_WORKSPACE/);

  await page.locator('[data-path="src"]').click();
  await page.locator('[data-path="src/index.ts"]').waitFor();
  await page.locator('[data-path="src/index.ts"]').click();
  await page.getByTestId('file-content').waitFor();
  assert.match(await page.getByTestId('file-content').innerText(), /export const value = 42/);
  assert.equal(
    (await page.getByTestId('workspace-name').innerText()).trim(),
    path.basename(workspaceRoot),
  );

  await page.getByTestId('nav-settings').click();
  await page.getByTestId('settings-zone').waitFor();
  assert.match(
    await page.getByTestId('settings-zone').innerText(),
    /More settings coming in Phase 7/,
  );

  const before = await page.locator('html').getAttribute('data-theme');
  const expected = before === 'dark' ? 'light' : 'dark';

  await page.getByTestId('theme-toggle').click();
  await page.waitForFunction((theme) => document.documentElement.dataset.theme === theme, expected);

  const after = await page.locator('html').getAttribute('data-theme');
  assert.equal(after, expected);

  const stored = await page.evaluate(() => localStorage.getItem('mikode.theme'));
  assert.equal(stored, expected);

  console.log(`E2E smoke passed: ${before} -> ${after}`);
} finally {
  await app.close();
  await rm(workspaceRoot, { recursive: true, force: true });
}
