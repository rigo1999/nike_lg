module.exports = {
  root: true, // Ensures this is the root ESLint configuration
  env: {
    browser: true, // Enables browser global variables
    es2020: true, // Allows modern ECMAScript features
  },
  extends: [
    'eslint:recommended', // Basic ESLint recommended rules
    'plugin:react/recommended', // React-specific linting rules
    'plugin:react-hooks/recommended', // Ensures hooks are used properly
    'plugin:jsx-a11y/recommended', // Accessibility rules for JSX
    'plugin:prettier/recommended', // Integrates Prettier for code formatting
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'], // Files and directories to ignore
  parserOptions: {
    ecmaVersion: 'latest', // Use the latest ECMAScript version
    sourceType: 'module', // Allow usage of ES modules
  },
  settings: {
    react: {
      version: 'detect', // Automatically detect the React version
    },
  },
  plugins: [
    'react-refresh', // Optional: for React Fast Refresh
    'jsx-a11y', // Accessibility plugin
  ],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    'no-unused-vars': [
      'error',
      { vars: 'all', args: 'after-used', ignoreRestSiblings: false },
    ], // Prevent unused variables
    'react/prop-types': 'off', // Disable prop-types as we're using TypeScript or prefer not to use them
    'prettier/prettier': 'error', // Prettier formatting as ESLint errors
    'react/jsx-uses-react': 'off', // Not needed in React 17+ with the new JSX transform
    'react/react-in-jsx-scope': 'off', // Not needed in React 17+ with the new JSX transform
    'jsx-a11y/anchor-is-valid': 'warn', // Accessibility rule for anchor tags
  },
};
