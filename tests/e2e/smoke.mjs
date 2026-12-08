import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import electronPath from 'electron';
import { _electron as electron } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const env = { ...process.env };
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

  await page.getByTestId('nav-files').click();
  await page.getByTestId('main-zone').waitFor();
  assert.match(await page.getByTestId('main-zone').innerText(), /Select a file to open/);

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
}
