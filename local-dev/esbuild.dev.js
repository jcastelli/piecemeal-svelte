import * as esbuild from 'esbuild'
import { globalOptions } from './esbuild.global.js'
import { devPlugins as plugins } from './plugins.js'

let ctx = await esbuild.context({
  ...globalOptions,
  loader: {
    '.html': 'copy',
    '.svg': 'copy',
  },
  // override the entryPoints for a normal JS/CSS build.
  // This include the HTML in the dist folder for serving a local sandbox. 
  entryPoints: [
    'assets/src/main.ts',
    'assets/src/ff-bundle.js',
    'assets/src/ancillary-rollup-bundles/news/news.ts',
    'assets/src/index.html',
  ],
  conditions: ["svelte", "browser", "development"],
  define: {
    'process.env.ENVIRONMENT': '"development"', // in a different file: const environment = process.env.ENVIRONMENT
    'process.env.NODE_ENV': '"development"',
  },
  plugins,
})

await ctx.watch()

let { host, port } = await ctx.serve({  
  servedir: 'assets/dist',
})

console.log(`listening on ${host}:${port}`)