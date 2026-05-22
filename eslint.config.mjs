import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

// the below code helps with code completion for the configuration
/** @type {import('eslint').Linter.Config[]} */
export default [
  // doing recommended vs all
  js.configs.recommended,
  {
    files: ["**/*.js", "**/*.jsx"],
    languageOptions: {
      // globals to be aware of
      // to have access to things like window, document, etc.
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
  },
  prettier,
];
