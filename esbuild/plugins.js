import * as fs from 'fs-extra'
import path from 'path'
import { fileURLToPath } from 'url'

import { sassPlugin } from 'esbuild-sass-plugin'
import { sveltePreprocess } from 'svelte-preprocess'
import esbuildSvelte from 'esbuild-svelte'
import postcss from 'postcss'
import autoprefixer from 'autoprefixer'
import { tailwindPlugin } from 'esbuild-plugin-tailwindcss'

const __filename = fileURLToPath(import.meta.url); // get the resolved path to the file
const __dirname = path.dirname(__filename); // get the name of the directory

/**
 * This plugin tells esbuild that url() paths in our Sass are external.
 * 
 * If you end up needing to tell the system to ignore more paths, you can duplicate the build.onResolve()
 * function and add more paths as needed.
 * 
 * Be sure to restart the esbuild process if you want to see your changes take effect.
 * 
 * @see https://esbuild.github.io/plugins/#on-resolve
 * @see https://github.com/evanw/esbuild/issues/800
 */
const onResolvePlugin = {
  name: 'external-url-plugin',
  setup(build) {
    // Mark paths beginning with '/img' or '/images' as external
    build.onResolve({ filter: /^\/(?:img|images)/ }, args => {
      return { path: args.path, external: true } 
    })
    // Mark all external HTTP[S] paths as external
    build.onResolve({ filter: /^(http|https):\/\// }, args => {
      return { external: true }
    })
  },
}

/**
 * esbuild plugin to rewrite Mock Service Worker files to be empty strings
 */
const hopefullyActuallyIgnoreFilesPlugin = {
  name:'ignore-files-plz',
  setup(build) {
    build.onLoad({filter: /mockContent\.js|msw-handlers\.js|msw-browser\.js/}, ()=> {
      return {
        contents: '',
      }
    })
  }
}

/**
* Goes with the plugin below it, but needs to be outside of it to maintain state
* This allows us to copy things for the local sandbox while preventing them from 
* copying on every file save.
*/
const copyObj = {
  // 'fontawesome': {
  //   from: path.join(__dirname, '../../../wwwroot/font-awesome'),
  //   to: path.join(__dirname, '../assets/dist/font-awesome'),
  //   isCopied: false,
  // },
  // 'static': {
  //   from: path.join(__dirname, '../assets/static'),
  //   to: path.join(__dirname, '../assets/dist/static'),
  //   isCopied: false,
  // },
  // 'service-worker': {
  //   from: path.join(__dirname, './mockServiceWorker.js'),
  //   to: path.join(__dirname, '../assets/dist/mockServiceWorker.js'),
  //   isCopied: false,
  // },
  // 'service-worker-for-dotnet': {
  //   from: path.join(__dirname, './mockServiceWorker.js'),
  //   to: path.join(__dirname, '../../../wwwroot/mockServiceWorker.js'),
  //   isCopied: false,
  // },
}

/**
 * Copies things we need for using the local dev sandbox that'll run during `npm run dev`
 */
const copyAssetsPlugin = {
  name: 'copy-assets',
  setup(build) {
    build.onEnd(async () => {
      const keys = Object.keys(copyObj)

      keys.map(async key => {
        const { from, to, isCopied } = copyObj[key]
        if(isCopied) return

        try {
          await fs.copy(from, to)
          console.log(`${key} copied successfully`)
          copyObj[key].isCopied = true
        } catch (err) {
          console.error(`error copying ${key}`, err)
        }
      })
    })
  },
}

export const sassOptions = {
  loadPaths: ['../src/sass',],
  async transform(source) {
    const { css } = await postcss([autoprefixer]).process(source, { from: undefined })
    return css
  },
}

export const prodPlugins = [
  onResolvePlugin,
  hopefullyActuallyIgnoreFilesPlugin,
  esbuildSvelte({
    preprocess: sveltePreprocess(),
    compilerOptions: {
      css: 'external',
      dev: false,
    }
  }),
  tailwindPlugin(),
  sassPlugin(sassOptions),
]

export const devPlugins = [
  onResolvePlugin,
  esbuildSvelte({
    preprocess: sveltePreprocess(),
    compilerOptions: {
      css: 'external',
      dev: true,
    }
  }),
  copyAssetsPlugin,
  tailwindPlugin(),
  sassPlugin(sassOptions),
]