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
        // GNOME 42-44 build uses the old module system
        files: ['legacy/**/*.js'],
        languageOptions: {sourceType: 'script'},
    },
    {
        files: ['test/**/*.js'],
        languageOptions: {globals: globals.node},
    },
];
