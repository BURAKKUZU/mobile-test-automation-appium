import type { Options } from '@wdio/types';

export const sharedConfig: Partial<WebdriverIO.Config> = {
  runner: 'local',
  specs: ['../test/specs/**/*.spec.ts'],
  maxInstances: 1,
  logLevel: 'warn',
  bail: 0,
  waitforTimeout: 15000,
  connectionRetryTimeout: 240000,
  connectionRetryCount: 2,
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: { ui: 'bdd', timeout: 180000 },
  services: [['appium', { args: { port: 4723, relaxedSecurity: true }, command: 'appium' } as Options.Testrunner]],
  afterTest: async function (_test, _context, { passed }) {
    if (!passed) {
      await driver.saveScreenshot(`./reports/failure-${Date.now()}.png`).catch(() => undefined);
    }
  },
};
