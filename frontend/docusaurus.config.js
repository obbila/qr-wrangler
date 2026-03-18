// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Mossy Bottom Mushrooms',
  tagline: 'Growing and Selling Mushrooms in Katy, Texas',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://lab.mossybottommushrooms.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'obbila', // Usually your GitHub org/user name.
  projectName: 'mbm', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'guides',
          sidebarPath: './sidebars.js',
        },
        blog: {
          routeBasePath: 'blog',
          showReadingTime: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-8WB082QYS4',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/mbm-social.jpeg',
      navbar: {
        title: 'Mossy Bottom Mushrooms',
        logo: {
          alt: 'Mossy Bottom Mushrooms Logo',
          src: 'img/logo-head-56.png',
        },
        items: [
          {
            to: 'https://mossybottommushrooms.com',
            label: 'Shop',
            position: 'left',
          },
          { to: '/blog', label: 'Recipes', position: 'left' },
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Guides',
          },

          {
            href: 'https://mossybottommushrooms.com/pages/about',
            label: 'About',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Info',
            items: [
              {
                label: 'Shop Mushrooms',
                to: 'https://mossybottommushrooms.com',
              },
              {
                label: 'Recipes',
                to: '/blog',
              },
              {
                label: 'Guides',
                to: '/guides/intro',
              },
            ],
          },

          {
            title: 'More',
            items: [
              {
                label: 'About',
                to: 'https://mossybottommushrooms.com/pages/about',
              },

              {
                label: 'Contact',
                to: 'https://mossybottommushrooms.com/pages/contact',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Facebook',
                href: 'https://www.facebook.com/people/Mossy-Bottom-Mushrooms/61568138596668/',
              },
              {
                label: 'Instagram',
                href: 'https://instagram.com/mossy_bottom_mushrooms',
              },
              {
                label: 'Tiktoc',
                href: 'https://www.tiktok.com/@mossy_bottom_mushrooms',
              },
            ],
          },
        ],
        copyright: `<div>
        Copyright © 
        <a color="inherit" href="https://www.mossybottommushrooms.com/">
          Mossy Bottom Mushrooms
        </a> 
        ${new Date().getFullYear()}
        . | All rights reserved.
      </div>`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
