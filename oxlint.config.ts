import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
   extends: [cloudflare],
   env: cloudflare.env,
   ignorePatterns: [...cloudflare.ignorePatterns, 'dist'],
   rules: {
      'import/consistent-type-specifier-style': 'off',
      'typescript/array-type': 'off',
      'typescript/no-unnecessary-type-assertion': 'off',
      'typescript/no-unsafe-return': 'off',
      'typescript/no-unsafe-type-assertion': 'off',
   },
});
