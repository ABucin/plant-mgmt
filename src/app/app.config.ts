import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { provideOptimus } from '@openng/optimus-ui/config';
import Material from '@openng/optimus-ui-themes/material';
import { definePreset } from "@openng/optimus-ui-themes";

registerLocaleData(en);

const colorPalette = 'neutral';

const MaterialSlate = definePreset(Material, {
    semantic: {
        primary: {
            50: `{${colorPalette}.50}`,
            100: `{${colorPalette}.100}`,
            200: `{${colorPalette}.200}`,
            300: `{${colorPalette}.300}`,
            400: `{${colorPalette}.400}`,
            500: `{${colorPalette}.500}`,
            600: `{${colorPalette}.600}`,
            700: `{${colorPalette}.700}`,
            800: `{${colorPalette}.800}`,
            900: `{${colorPalette}.900}`,
            950: `{${colorPalette}.950}`,
        },
    },
});

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        provideOptimus({
            theme: {
                preset: MaterialSlate,
                options: {
                    darkModeSelector: '.dark-mode',
                },
            },
        }),
    ],
};
