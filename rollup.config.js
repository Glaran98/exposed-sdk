import { terser } from '@rollup/plugin-terser';

export default [
  // Build para navegador (ES modules)
  {
    input: 'src/frontend/core/sdk.js',
    output: {
      file: 'dist/exposed-sdk.esm.js',
      format: 'es',
      name: 'NextTrustSDK'
    },
    plugins: [
      terser({
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      })
    ]
  },
  // Build para navegador (UMD)
  {
    input: 'src/frontend/core/sdk.js',
    output: {
      file: 'dist/exposed-sdk.umd.js',
      format: 'umd',
      name: 'NextTrustSDK'
    },
    plugins: [
      terser({
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      })
    ]
  },
  // Build para navegador (IIFE)
  {
    input: 'src/frontend/core/sdk.js',
    output: {
      file: 'dist/exposed-sdk.js',
      format: 'iife',
      name: 'NextTrustSDK'
    },
    plugins: [
      terser({
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      })
    ]
  },
  // Build de desenvolvimento (sem minificação)
  {
    input: 'src/frontend/core/sdk.js',
    output: {
      file: 'dist/exposed-sdk.dev.js',
      format: 'iife',
      name: 'NextTrustSDK'
    }
  }
];
