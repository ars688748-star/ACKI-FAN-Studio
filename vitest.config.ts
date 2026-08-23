import { defineConfig } from "vitest/config";

export default defineConfig({

    test: {

        include: [
            "src/**/*.test.ts",
            "desktop/app/src/renderer/views/UniverseView.project-switch.test.js"
        ],

        exclude: [
            "dist/**",
            "node_modules/**"
        ]

    }

});// U1.6.55 TEST