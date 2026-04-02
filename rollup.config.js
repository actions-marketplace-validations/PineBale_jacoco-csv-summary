// See: https://rollupjs.org/introduction/

import commonjs from "@rollup/plugin-commonjs";
import { nodeResolve } from "@rollup/plugin-node-resolve";

const config = {
    input: "main.js",
    output: {
        esModule: true,
        file: "dist/main.js",
        format: "es",
        sourcemap: false
    },
    plugins: [commonjs(), nodeResolve({ preferBuiltins: true })]
};

export default config;