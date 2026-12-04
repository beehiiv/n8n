import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
   extends: [cloudflare],
   env: cloudflare.env,
   ignorePatterns: [...cloudflare.ignorePatterns, 'dist'],
   rules: {
      'typescript/array-type': 'off',
      'typescript/no-unsafe-type-assertion': 'off',
   },
});
