import js from '@eslint/js';
import globals from 'globals';

export default [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.es2021,
                // GJS globals
                log: 'readonly',
                logError: 'readonly',
                print: 'readonly',
                printerr: 'readonly',
                imports: 'readonly',
                global: 'readonly',
                console: 'readonly',
            },
        },
    },
    {
        files: ['test/**/*.js'],
        languageOptions: {globals: globals.node},
    },
];
