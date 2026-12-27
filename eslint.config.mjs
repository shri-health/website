import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // three.js scene code mutates GPU objects (uniforms, matrices) every frame by design.
  // That is correct for R3F but trips the React Compiler immutability rule, so it is off for the scene only.
  {
    files: ["src/components/three/**", "src/components/body-atlas/AtlasScene.tsx", "src/components/home/HelixScene.tsx", "src/components/vitals/VitalsScene.tsx", "src/components/vitals/BandModel.tsx"],
    rules: { "react-hooks/immutability": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
