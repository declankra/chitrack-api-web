import posthog from 'posthog-js/dist/module.slim';
import { AnalyticsExtensions } from 'posthog-js/dist/extension-bundles';

const projectToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const productionHosts = ['chitrack.com', 'www.chitrack.com'];

if (projectToken && productionHosts.includes(window.location.hostname)) {
  posthog.init(projectToken, {
    api_host: 'https://us.i.posthog.com',
    __extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture },
    capture_pageview: 'history_change',
    capture_pageleave: false,
    autocapture: false,
    person_profiles: 'never',
    persistence: 'sessionStorage',
    respect_dnt: true,
  });
}
