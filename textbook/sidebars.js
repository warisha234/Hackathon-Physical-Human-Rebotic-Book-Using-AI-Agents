// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 * - create an ordered group of docs
 * - render a sidebar for each doc of that group
 * - provide next/previous navigation
 *
 * The sidebars can be generated from the filesystem, or explicitly defined here.
 *
 * Create as many sidebars as you want.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  tutorialSidebar: [
    'chapter1-intro',                  // chapter1-intro.md
    'chapter2-ros2',                   // chapter2-ros2.md
    'chapter3-digital-twin',           // chapter3-digital-twin.md
    'chapter4-isaac-sim',              // chapter4-isaac-sim.md
    'chapter5-humanoid',               // chapter5-humanoid.md
    'chapter6-conversational-robotics', // chapter6-conversational-robotics.md
  ],
};

module.exports = sidebars;
