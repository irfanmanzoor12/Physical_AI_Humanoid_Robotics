import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Sidebar configuration for Physical AI & Humanoid Robotics Textbook
 * Organized by modules for independent navigation
 *
 * NOTE: Chapter items will be added incrementally as they are authored
 * (Phases 3-5 of implementation plan)
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: 'Introduction',
    },
    {
      type: 'category',
      label: 'Module 0: Foundations of Physical AI',
      link: {
        type: 'doc',
        id: 'module-0/index',
      },
      items: [
        'module-0/module-0-chapter-1',
        'module-0/module-0-chapter-2',
        'module-0/module-0-chapter-3',
        'module-0/module-0-chapter-4',
      ],
    },
    {
      type: 'category',
      label: 'Module 1: ROS 2 as a Robotic Nervous System',
      link: {
        type: 'doc',
        id: 'module-1/module-1-index',
      },
      items: [
        'module-1/module-1-chapter-1',
      ],
    },
    {
      type: 'doc',
      id: 'glossary',
      label: 'Glossary',
    },
  ],
};

export default sidebars;
