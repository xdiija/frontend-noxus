/* eslint-env node */

/*
        * This file runs in a Node context (it's NOT transpiled by Babel), so use only
        * the ES6 features that are supported by your Node version. https://node.green/
        */

// Configuration for your app
// https://v2.quasar.dev/quasar-cli-vite/quasar-config-js

const { configure } = require('quasar/wrappers')

module.exports = configure(function (ctx) {
    return {
        eslint: {
            // fix: true,
            // include: [],
            // exclude: [],
            // rawOptions: {},
            warnings: false,
            errors: false
        },

        // https://v2.quasar.dev/quasar-cli/prefetch-feature
        // preFetch: true,

        // app boot file (/src/boot)
        // --> boot files are part of "main.js"
        // https://v2.quasar.dev/quasar-cli/boot-files
        boot: [
            'axios',
            'apexcharts'
        ],

        // https://v2.quasar.dev/quasar-cli-vite/quasar-config-js#css
        css: [
            'app.scss'
        ],

        // https://github.com/quasarframework/quasar/tree/dev/extras
        extras: [
            // 'ionicons-v4',
            // 'mdi-v5',
            // 'fontawesome-v6',
            // 'eva-icons',
            // 'themify',
            // 'line-awesome',
            // 'roboto-font-latin-ext', // this or either 'roboto-font', NEVER both!

            'material-icons' // optional, you are not bound to it
        ],

        // Full list of options: https://v2.quasar.dev/quasar-cli-vite/quasar-config-js#build
        build: {
            target: {
                browser: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13.1'],
                node: 'node16'
            },

            vueRouterMode: 'history', // available values: 'hash', 'history'
            env: {
                // Dev uses a RELATIVE base URL on purpose: it resolves against
                // whatever origin serves the page (localhost:8080, a LAN IP, an
                // ngrok URL) and `devServer.proxy` below forwards it to Laravel.
                // An absolute http://localhost:8989 would point at the *visitor's*
                // machine as soon as the page is opened from anywhere else — and
                // would be blocked as mixed content over an https tunnel.
                API_URL: ctx.dev
                    ? '/api/'
                    : process.env.API_URL
            }
            // vueRouterBase,
            // vueDevtools,
            // vueOptionsAPI: false,

            // rebuildCache: true, // rebuilds Vite/linter/etc cache on startup

            // publicPath: '/',
            // analyze: true,
            // env: {},
            // rawDefine: {}
            // ignorePublicFolder: true,
            // minify: false,
            // polyfillModulePreload: true,
            // distDir

            // extendViteConf (viteConf) {},
            // viteVuePluginOptions: {},

            // vitePlugins: [
            //   [ 'package-name', { ..options.. } ]
            // ]
        },

        // Full list of options: https://v2.quasar.dev/quasar-cli-vite/quasar-config-js#devServer
        // Everything here is handed straight to Vite's `server` config.
        devServer: {
            port: 8080,
            open: true, // opens browser window automatically

            // Bind all interfaces, not just loopback, so the dev server can also be
            // reached from another device on the LAN. Spelled out instead of
            // `host: true`, which @quasar/app-vite v1 prints (and auto-opens) as the
            // bogus "http://true:8080".
            host: '0.0.0.0',

            // Vite >= 5.4.12 rejects requests carrying an unknown Host header
            // (DNS-rebinding protection). Vite 2 — what @quasar/app-vite v1 ships —
            // has no such check, so this is inert today and keeps the tunnel working
            // after an upgrade. Wildcards, never a fixed subdomain: `ngrok http`
            // mints a new one on every run.
            allowedHosts: ['.ngrok-free.app', '.ngrok.app'],

            // Single-tunnel setup — see backend-noxus/docs/playbooks/expose-with-ngrok.md.
            // Only port 8080 is ever exposed; everything the browser fetches is
            // same-origin, so there is no CORS and no mixed content to configure.
            // Both rules use the object form on purpose: Vite's string shorthand
            // (`'/api': 'http://...'`) silently forces `changeOrigin: true`, which
            // overwrites the incoming Host header with the target's — that breaks
            // MinIO's SigV4 check (below) and would send Laravel's redirects to
            // localhost:8989, i.e. to the visitor's own machine.
            proxy: {
                // Laravel API (nginx container on 8989). nginx has no server_name
                // to match, so forwarding the original Host is safe.
                '/api': {
                    target: 'http://localhost:8989',
                    changeOrigin: false
                },

                // MinIO presigned photo/document links. They are path-style
                // (/<bucket>/<key>?X-Amz-...) and SigV4 signs both the request path
                // and the Host header, so both must reach MinIO untouched: no
                // rewrite, and Host preserved. The prefix is AWS_BUCKET (backend .env).
                '/noxus-animals': {
                    target: 'http://localhost:9000',
                    changeOrigin: false
                }
            }
        },

        // https://v2.quasar.dev/quasar-cli-vite/quasar-config-js#framework
        framework: {
            lang: 'pt-BR',
            config: {},

            // iconSet: 'material-icons', // Quasar icon set
            // For special cases outside of where the auto-import strategy can have an impact
            // (like functional components as one of the examples),
            // you can manually specify Quasar components/directives to be available everywhere:
            //
            // components: [],
            // directives: [],

            // Quasar plugins
            plugins: [
                'Notify',
                'Dialog'
            ]
        },

        // animations: 'all', // --- includes all animations
        // https://v2.quasar.dev/options/animations
        animations: [],

        // https://v2.quasar.dev/quasar-cli-vite/quasar-config-js#property-sourcefiles
        // sourceFiles: {
        //   rootComponent: 'src/App.vue',
        //   router: 'src/router/index',
        //   store: 'src/store/index',
        //   registerServiceWorker: 'src-pwa/register-service-worker',
        //   serviceWorker: 'src-pwa/custom-service-worker',
        //   pwaManifestFile: 'src-pwa/manifest.json',
        //   electronMain: 'src-electron/electron-main',
        //   electronPreload: 'src-electron/electron-preload'
        // },

        // https://v2.quasar.dev/quasar-cli/developing-ssr/configuring-ssr
        ssr: {
            // ssrPwaHtmlFilename: 'offline.html', // do NOT use index.html as name!
            // will mess up SSR

            // extendSSRWebserverConf (esbuildConf) {},
            // extendPackageJson (json) {},

            pwa: false,

            // manualStoreHydration: true,
            // manualPostHydrationTrigger: true,

            prodPort: 3000, // The default port that the production server should use
            // (gets superseded if process.env.PORT is specified at runtime)

            middlewares: [
                'render' // keep this as last one
            ]
        },

        // https://v2.quasar.dev/quasar-cli/developing-pwa/configuring-pwa
        pwa: {
            workboxMode: 'generateSW', // or 'injectManifest'
            injectPwaMetaTags: true,
            swFilename: 'sw.js',
            manifestFilename: 'manifest.json',
            useCredentialsForManifestTag: false
            // useFilenameHashes: true,
            // extendGenerateSWOptions (cfg) {}
            // extendInjectManifestOptions (cfg) {},
            // extendManifestJson (json) {}
            // extendPWACustomSWConf (esbuildConf) {}
        },

        // Full list of options: https://v2.quasar.dev/quasar-cli/developing-cordova-apps/configuring-cordova
        cordova: {
            // noIosLegacyBuildFlag: true, // uncomment only if you know what you are doing
        },

        // Full list of options: https://v2.quasar.dev/quasar-cli/developing-capacitor-apps/configuring-capacitor
        capacitor: {
            hideSplashscreen: true
        },

        // Full list of options: https://v2.quasar.dev/quasar-cli/developing-electron-apps/configuring-electron
        electron: {
            // extendElectronMainConf (esbuildConf)
            // extendElectronPreloadConf (esbuildConf)

            inspectPort: 5858,

            bundler: 'packager', // 'packager' or 'builder'

            packager: {
                // https://github.com/electron-userland/electron-packager/blob/master/docs/api.md#options

                // OS X / Mac App Store
                // appBundleId: '',
                // appCategoryType: '',
                // osxSign: '',
                // protocol: 'myapp://path',

                // Windows only
                // win32metadata: { ... }
            },

            builder: {
                // https://www.electron.build/configuration/configuration

                appId: 'AbrigoHub'
            }
        },

        // Full list of options: https://v2.quasar.dev/quasar-cli-vite/developing-browser-extensions/configuring-bex
        bex: {
            contentScripts: [
                'my-content-script'
            ]

            // extendBexScriptsConf (esbuildConf) {}
            // extendBexManifestJson (json) {}
        }
    }
})
