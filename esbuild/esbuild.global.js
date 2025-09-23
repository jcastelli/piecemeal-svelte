export const globalOptions = {
  external: [
    'https://*',
    'http://*',
  ],
  entryPoints: [
    'src/main.ts',
    'src/example-separate-bundle.ts',
  ],
  mainFields: ["svelte", "browser", "module", "main"],
  conditions: ["svelte", "browser", "style"],
  bundle: true,
  outdir: 'dist',
}