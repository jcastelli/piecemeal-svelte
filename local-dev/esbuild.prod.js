import * as esbuild from 'esbuild'

import { globalOptions } from './esbuild.global.js'
import { prodPlugins as plugins } from './plugins.js'

// console.log('process.env', process.env.NODE_ENV)

await esbuild.build({
  ...globalOptions,
  define: {
    'process.env.ENVIRONMENT': '"production"',
    'process.env.NODE_ENV': '"production"',
  },
  external: [
    './mocks/*',
  ],
  plugins,
  sourcemap: true,
  minify: true,
}).catch(()=> process.exit(1))