import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Repack from '@callstack/repack';
import fs from 'fs';

const packageJsonPath = path.resolve(process.cwd(), 'package.json');
const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

delete pkg.dependencies['@react-navigation/bottom-tabs']
delete pkg.dependencies['@react-navigation/native']

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  context: __dirname,
  entry: './index.js',
  resolve: {
    ...Repack.getResolveOptions(),
  },
  module: {
    rules: [
      ...Repack.getJsTransformRules(),
      ...Repack.getAssetTransformRules(),
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
    ],
  },
  plugins: [
    new Repack.RepackPlugin(),
    new Repack.plugins.ModuleFederationPluginV2({
      name: 'HostApp',
      dts: false,
      shared: Object.fromEntries(
        Object.entries(pkg.dependencies).map(([dep, { version }]) => {
          return [
            dep,
            { singleton: true, eager: true, requiredVersion: version },
          ];
        }),
      ),
    }),
  ],
};
