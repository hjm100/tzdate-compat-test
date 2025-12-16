const esbuild = require('esbuild');

const config = {
  entryPoints: ['index.ts'],
  bundle: true,
  format: 'iife',
  outfile: 'dist/index.js',
  platform: 'browser',
  target: 'es2020',
};

const isWatch = process.argv.includes('--watch');

if (isWatch) {
  esbuild.context(config).then(async (ctx) => {
    await ctx.watch();
    console.log('Watching for changes...');
  }).catch(() => process.exit(1));
} else {
  esbuild.build(config).catch(() => process.exit(1));
}
