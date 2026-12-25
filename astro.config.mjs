import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import cloudflare from '@astrojs/cloudflare';

import mdx from "@astrojs/mdx";
import { fileURLToPath } from 'node:url';

// Starlight's <Steps>/<Tabs>/<FileTree> call `satteri`'s htmlToHast at request
// time. Inside the Cloudflare Worker that resolves to satteri's WASM build,
// which cannot run on workerd, so server environments get a pure-JS
// equivalent. See src/lib/satteri-workerd-shim.ts.
const satteriWorkerdShim = {
  name: 'signal-range:satteri-workerd-shim',
  enforce: 'pre',
  applyToEnvironment: (environment) => environment.config.consumer === 'server',
  resolveId(id) {
    if (id === 'satteri') {
      return fileURLToPath(new URL('./src/lib/satteri-workerd-shim.ts', import.meta.url));
    }
    return null;
  },
};

// GA4 measurement ID for the SignalRange property. The same stream is used by
// the app (signal-range/src/analytics.ts) and the home site
// (signal-range-home/src/config.ts); split surfaces by hostName in GA4.
// Set to 'G-PLACEHOLDER' to render no tag and send nothing.
// Opt-in only: public/sr-consent.js (shared with the home site) loads gtag.js
// after the visitor presses "Allow"; inside the app's brief iframes it never
// shows a banner and follows the choice made on the app.
const GA4_MEASUREMENT_ID = 'G-QNLH2DZXEK';
const analyticsHead =
  GA4_MEASUREMENT_ID && GA4_MEASUREMENT_ID !== 'G-PLACEHOLDER'
    ? [
        {
          tag: 'script',
          attrs: {
            src: '/sr-consent.js',
            'data-ga-id': GA4_MEASUREMENT_ID,
            defer: true,
          },
        },
      ]
    : [];

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough', // This is where the setting is used
  }),
  // The site never uses Astro.session. Without this, @astrojs/cloudflare 13+
  // enables KV-backed sessions and adds a SESSION KV binding that
  // `wrangler deploy` would auto-provision.
  session: false,
  redirects: {
    '/checklists/5-0-gpsdo-power-on': '/equipment/gps-disciplined-oscillator/',
  },
  vite: {
    plugins: [satteriWorkerdShim],
  },
  site: 'https://docs.signalrange.space',
  integrations: [starlight({
    prerender: false,
    head: analyticsHead,
    title: 'Official Documentation',
    description: 'Learn how to start communicating with satellites using SignalRange',
    favicon: './favicon.ico',
    logo: {
      src: './assets/brand/signalrange-lockup-white.svg',
      replacesTitle: true,
    },
    components: {
      TableOfContents: './src/components/TableOfContents.astro',
      PageFrame: './src/components/PageFrame.astro',
      ThemeProvider: './src/components/ThemeProvider.astro',
      ThemeSelect: './src/components/ThemeSelect.astro',
    },
    social: [
      { icon: 'github', label: 'GitHub', href: 'https://github.com/thkruz/signal-range-docs' },
    ],
    customCss: [
      './src/styles/global.css',
    ],
    sidebar: [
      {
        label: 'Getting Started',
        items: [
          { label: 'Welcome', slug: 'getting-started' },
          { label: 'Overview', slug: 'intro/overview' },
        ],
      },
      {
        label: 'Mission Control',
        items: [{ autogenerate: { directory: 'mission-control' } }],
      },
      {
        label: 'Equipment',
        items: [{ autogenerate: { directory: 'equipment' } }],
      },
      {
        label: 'Systems',
        items: [{ autogenerate: { directory: 'systems' } }],
      },
      {
        label: 'Plugins',
        items: [{ autogenerate: { directory: 'plugins' } }],
      },
      {
        label: 'Campaigns',
        collapsed: true,
        items: [{
      collapsed: true,
      label: 'Campaign 1: North Atlantic Teleport Services',
      items: [
        {
          label: 'Scenario 1: First Day',
          slug: 'campaign-1/scenario-1'
        },
        {
          label: 'Scenario 2: Scheduled Maintenance',
          slug: 'campaign-1/scenario-2'
        },
        {
          label: 'Scenario 3 - Weather Emergency Handover',
          slug: 'campaign-1/scenario-3'
        },
        {
          label: 'Scenario 4 - New Bird No Handbook',
          slug: 'campaign-1/scenario-4'
        },
        {
          label: 'Scenario 5 - Interference Hunt',
          slug: 'campaign-1/scenario-5'
        },
        {
          label: 'Scenario 6 - Old Faithful',
          slug: 'campaign-1/scenario-6'
        },
        {
          label: 'Scenario 7 - Uplink Validation',
          slug: 'campaign-1/scenario-7'
        },
        {
          label: 'Scenario 8 - Night Shift',
          slug: 'campaign-1/scenario-8'
        },
        {
          label: 'Scenario 9 - Morning Rounds: Multi-Satellite Health Check',
          slug: 'campaign-1/scenario-9'
        },
        {
          label: 'Scenario 10 - Customer Pass: High-Throughput Window on AURORA-7',
          slug: 'campaign-1/scenario-10'
        },
        {
          label: 'Scenario 11 - Planned Maintenance: Hand Off',
          slug: 'campaign-1/scenario-11'
        },
        {
          label: 'Scenario 12 - Planned Maintenance: Return to Service',
          slug: 'campaign-1/scenario-12'
        },
        {
          label: 'Scenario 13 - Thermal Anomaly',
          slug: 'campaign-1/scenario-13'
        },
        {
          label: 'Scenario 14 - Rain Fade',
          slug: 'campaign-1/scenario-14'
        },
        {
          label: 'Scenario 15 - Frequency Coordination',
          slug: 'campaign-1/scenario-15'
        },
        {
          label: 'Scenario 16 - Cascade Failure',
          slug: 'campaign-1/scenario-16'
        },
        {
          label: 'Scenario 17 - Solar Event: Sun Transit Outage',
          slug: 'campaign-1/scenario-17'
        },
        {
          label: 'Scenario 18 - Satellite Anomaly: TIDEMARK-2 Station-Keeping Drift',
          slug: 'campaign-1/scenario-18'
        },
        {
          label: 'Scenario 19 - Train the New Hire: Producing the Quick-Reference Card',
          slug: 'campaign-1/scenario-19'
        },
        {
          label: 'Scenario 20 - Dual Outage: Concurrent Site Loss, Prioritized Recovery',
          slug: 'campaign-1/scenario-20'
        },
        {
          label: 'Scenario 21 - Hostile RF: Suspected Intentional Interference',
          slug: 'campaign-1/scenario-21'
        },
        {
          label: 'Scenario 22 - End-of-Life Planning: AURORA-7 Sunset Recommendation',
          slug: 'campaign-1/scenario-22'
        },
        {
          label: 'Scenario 23 - Emergency Bypass: Manual Operations During Automation Failure',
          slug: 'campaign-1/scenario-23'
        },
        {
          label: 'Scenario 24 - Constellation Crisis: Campaign Capstone',
          slug: 'campaign-1/scenario-24'
        }
      ]
    }, {
      collapsed: true,
      label: 'Campaign 2: NATS Europe',
      items: [
        {
          label: 'Scenario 1 - First Light Over Galway',
          slug: 'campaign-2/scenario-1'
        },
        {
          label: 'Scenario 2 - Proving the Link',
          slug: 'campaign-2/scenario-2'
        },
        {
          label: 'Scenario 3 - Two-Way Street',
          slug: 'campaign-2/scenario-3'
        },
        {
          label: 'Scenario 4 - Keys to the Bird',
          slug: 'campaign-2/scenario-4'
        },
        {
          label: 'Scenario 5 - Shetland Comes Online',
          slug: 'campaign-2/scenario-5'
        },
        {
          label: 'Scenario 6 - Watch the Watchers',
          slug: 'campaign-2/scenario-6'
        },
        {
          label: 'Scenario 7 - Moving Target',
          slug: 'campaign-2/scenario-7'
        },
        {
          label: 'Scenario 8 - Night Passes',
          slug: 'campaign-2/scenario-8'
        },
        {
          label: 'Scenario 9 - Morning Constellation',
          slug: 'campaign-2/scenario-9'
        },
        {
          label: 'Scenario 10 - Priority Tasking',
          slug: 'campaign-2/scenario-10'
        },
        {
          label: 'Scenario 11 - LEOP: Launch Day',
          slug: 'campaign-2/scenario-11'
        },
        {
          label: 'Scenario 12 - LEOP: Commissioning',
          slug: 'campaign-2/scenario-12'
        },
        {
          label: "Scenario 13 - The Numbers Don't Lie",
          slug: 'campaign-2/scenario-13'
        },
        {
          label: 'Scenario 14 - Atlantic Low',
          slug: 'campaign-2/scenario-14'
        },
        {
          label: 'Scenario 15 - Rotation Day',
          slug: 'campaign-2/scenario-15'
        },
        {
          label: 'Scenario 16 - Cascade',
          slug: 'campaign-2/scenario-16'
        },
        {
          label: 'Scenario 17 - Unusual Activity',
          slug: 'campaign-2/scenario-17'
        },
        {
          label: 'Scenario 18 - Dirty Spectrum',
          slug: 'campaign-2/scenario-18'
        },
        {
          label: 'Scenario 19 - Frequency Agility',
          slug: 'campaign-2/scenario-19'
        },
        {
          label: 'Scenario 20 - False Time',
          slug: 'campaign-2/scenario-20'
        },
        {
          label: 'Scenario 21 - Knocking on the Door',
          slug: 'campaign-2/scenario-21'
        },
        {
          label: 'Scenario 22 - Connecting the Dots',
          slug: 'campaign-2/scenario-22'
        },
        {
          label: 'Scenario 23 - Dark Passes',
          slug: 'campaign-2/scenario-23'
        },
        {
          label: 'Scenario 24 - North Atlantic Storm',
          slug: 'campaign-2/scenario-24'
        },
        {
          label: 'Drill 1 - Site Orientation',
          slug: 'campaign-2/scenario-25'
        },
        {
          label: 'Drill 2 - Baseline Check',
          slug: 'campaign-2/scenario-26'
        },
        {
          label: 'Drill 3 - Removable Media',
          slug: 'campaign-2/scenario-27'
        },
        {
          label: 'Drill 4 - Vendor Session',
          slug: 'campaign-2/scenario-28'
        }
      ]
    }, {
      collapsed: true,
      label: 'Campaign 3: Backyard Operator',
      items: [
        {
          label: 'Scenario 1 - The First Signal',
          slug: 'campaign-3/scenario-1'
        },
        {
          label: 'Scenario 2 - Power on the Bench',
          slug: 'campaign-3/scenario-2'
        },
        {
          label: 'Scenario 3 - Your First Contact',
          slug: 'campaign-3/scenario-3'
        },
        {
          label: 'Scenario 4 - I Can Hear Them',
          slug: 'campaign-3/scenario-4'
        },
        {
          label: 'Scenario 5 - Build the Better Antenna',
          slug: 'campaign-3/scenario-5'
        },
        {
          label: 'Scenario 6 - Where Did the Watts Go?',
          slug: 'campaign-3/scenario-6'
        },
        {
          label: 'Scenario 7 - It Only Fails When I Transmit',
          slug: 'campaign-3/scenario-7'
        },
        {
          label: 'Scenario 8 - Noise in the Shack',
          slug: 'campaign-3/scenario-8'
        },
        {
          label: 'Scenario 9 - Send the Message',
          slug: 'campaign-3/scenario-9'
        },
        {
          label: 'Scenario 10 - Beyond the Local Horizon',
          slug: 'campaign-3/scenario-10'
        },
        {
          label: 'Scenario 11 - A Contact Through Space',
          slug: 'campaign-3/scenario-11'
        },
        {
          label: 'Scenario 12 - Your Station, Your Call',
          slug: 'campaign-3/scenario-12'
        }
      ]
    }, {
      collapsed: true,
      label: 'Campaign 4: Counter Communications',
      items: [
        {
          label: 'Scenario 2 - Failover',
          slug: 'campaign-4/scenario-2'
        },
        {
          label: 'Scenario 3 - First Shift',
          slug: 'campaign-4/scenario-3'
        },
        {
          label: 'Scenario 4 - State of Health',
          slug: 'campaign-4/scenario-4'
        },
        {
          label: 'Scenario 5 - Ranging Pass',
          slug: 'campaign-4/scenario-5'
        }
      ]
    }, {
      collapsed: true,
      label: 'Campaign 5: Signal Hunter',
      items: [
        {
          label: 'Scenario 1 - First Fix',
          slug: 'campaign-5/scenario-1'
        },
        {
          label: 'Scenario 2 - Two Carriers',
          slug: 'campaign-5/scenario-2'
        },
        {
          label: 'Scenario 3 - Cold Trail',
          slug: 'campaign-5/scenario-3'
        },
        {
          label: 'Scenario 4 - Prove It',
          slug: 'campaign-5/scenario-4'
        }
      ]
      }]
      },
      {
      label: 'Contributing',
      items: [{
        label: 'Contributing',
        slug: 'contributing/contributing'
      }, {
        label: 'License',
        slug: 'contributing/license'
      },
      {
        label: 'Writing a Plugin',
        slug: 'contributing/plugins'
      },
      ]
    }]
  }), mdx()]
});