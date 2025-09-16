export const globalOptions = {
  external: [
    'https://*',
    'http://*',
  ],
  entryPoints: [
    'assets/src/main.ts',
    'assets/src/ff-bundle.js',
    'assets/src/ancillary-rollup-bundles/news/news.ts',
    'assets/src/ancillary-rollup-bundles/ucphysician/ucphysician.ts',
  ],
  mainFields: ["svelte", "browser", "module", "main"],
  conditions: ["svelte", "browser"],
  bundle: true,
  outdir: 'assets/dist',
}