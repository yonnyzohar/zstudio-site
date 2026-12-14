import React, { useState, useRef } from 'react';
import SEO from './SEO';
import { CONTACT_EMAIL, DISCORD_URL } from './site';

interface DemoVersion {
  label: string;
  url: string;
  repo: string;
}

interface Demo {
  title: string;
  description: string;
  icon: string;
  versions: DemoVersion[];
  /** Extra links shown under the source-code buttons, e.g. the scene files. */
  extraLinks?: { label: string; url: string }[];
}

const demos: Demo[] = [
  {
    title: 'A New Mother',
    description: 'An interactive storybook experience built with zStudio. Follow the touching story of a new mother through beautifully animated scenes.',
    icon: '📖',
    versions: [
      { label: 'Pixi.js', url: '/gameDemos/pixi/aNewMother/index.html', repo: 'https://github.com/yonnyzohar/aNewMother_pixi7' },
      { label: 'Phaser', url: '/gameDemos/phaser/aNewMother/index.html', repo: 'https://github.com/yonnyzohar/aNewMother_phaser' },
    ],
  },
  {
    title: 'Slot Machine',
    description: 'A fully-featured slot machine demo built with zStudio. Play a classic Wild West themed slot machine with multiple reels, animations, and win logic.',
    icon: '🎰',
    versions: [
      { label: 'Pixi.js', url: '/gameDemos/pixi/slotMachine/index.html', repo: 'https://github.com/yonnyzohar/slotMatchine' },
      { label: 'Phaser', url: '/gameDemos/phaser/slotMachine/index.html', repo: 'https://github.com/yonnyzohar/slotMachine_phaser' },
    ],
  },
  {
    title: 'Space Shooter',
    description: 'An action-packed space shooter demo built with zStudio. Pilot your ship, dodge enemies, and blast your way through waves of alien invaders.',
    icon: '🚀',
    versions: [
      { label: 'Pixi.js', url: '/gameDemos/pixi/spaceShooter/index.html', repo: 'https://github.com/zStudiosLTD/zImporter_PIXI_spaceShooter' },
      { label: 'Phaser', url: '/gameDemos/phaser/spaceShooter/index.html', repo: 'https://github.com/yonnyzohar/zImporter_Phaser_spaceShooter' },
    ],
  },
  {
    title: 'Scene Viewer',
    description: 'Exported zStudio scenes loaded at runtime with zImporter, with their timelines playing: two animated characters and eight inventory screens in different styles. Switch scenes from the menu in the top-left corner.',
    icon: '🎬',
    extraLinks: [
      { label: 'Scene files on GitHub ↗', url: 'https://github.com/zStudiosLTD/zStuidioAssetsExample' },
    ],
    versions: [
      { label: 'Pixi.js', url: '/gameDemos/pixi/sceneViewer/index.html', repo: 'https://github.com/zStudiosLTD/zImporter_PIXI_Example' },
      { label: 'Phaser', url: '/gameDemos/phaser/sceneViewer/index.html', repo: 'https://github.com/zStudiosLTD/zImporter_Phaser_Example' },
    ],
  },
];

const Demos: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<DemoVersion | null>(null);
  // Track whether a mousedown started inside the modal so releasing outside
  // (e.g. after a resize drag) doesn't accidentally close the popup.
  const mouseDownInsideModal = useRef(false);

  const openDemo = (version: DemoVersion) => {
    setActiveDemo(version);
  };

  const closeDemo = () => {
    setActiveDemo(null);
  };

  const handleBackdropMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only flag a real backdrop click if mousedown originated on the backdrop itself
    mouseDownInsideModal.current = e.target !== e.currentTarget;
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && !mouseDownInsideModal.current) {
      closeDemo();
    }
    mouseDownInsideModal.current = false;
  };

  return (
    <div className="demos-page">
      <SEO
        title="Game Demos – See zStudio in Action"
        description="Explore interactive game demos built with zStudio. See scenes exported to Pixi.js and Phaser — including an interactive storybook and a space shooter."
        canonical="/demos"
      />
      <div className="container">
        <div className="demos-header">
          <h1>Game Demos</h1>
          <p className="demos-subtitle">
            Explore interactive demos built with zStudio. See how zStudio-designed scenes come to life across different rendering engines.
          </p>
        </div>

        <div className="demos-section">
          <div className="demos-grid">
            {demos.map((demo) => (
              <div key={demo.title} className="demo-card">
                <div className="demo-card-icon">{demo.icon}</div>
                <div className="demo-card-content">
                  <h3 className="demo-card-title">{demo.title}</h3>
                  <p className="demo-card-description">{demo.description}</p>
                  <div className="demo-card-versions">
                    <span className="demo-versions-label">Choose version:</span>
                    <div className="demo-version-buttons">
                      {demo.versions.map((version) => (
                        <button
                          key={version.label}
                          className="demo-version-btn"
                          onClick={() => openDemo(version)}
                        >
                          {version.label}
                        </button>
                      ))}
                    </div>
                    <span className="demo-versions-label demo-source-label">Source code:</span>
                    <div className="demo-version-buttons">
                      {demo.versions.map((version) => (
                        <a
                          key={version.label}
                          className="demo-source-btn"
                          href={version.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {version.label} on GitHub ↗
                        </a>
                      ))}
                      {demo.extraLinks?.map((link) => (
                        <a
                          key={link.url}
                          className="demo-source-btn"
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="demos-submit">
          <h2>Made something with zStudio?</h2>
          <p>
            We'd love to feature it here. Send us a link to a playable build, and to the source code if you're
            happy to share it, and we'll add it to this page.
          </p>
          <div className="demos-submit-actions">
            <a
              className="demo-version-btn"
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('zStudio demo submission')}`}
            >
              Email {CONTACT_EMAIL}
            </a>
            <a className="demo-source-btn" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
              Post it in #showcase on Discord ↗
            </a>
          </div>
        </div>
      </div>

      {activeDemo && (
        <div className="demo-modal-backdrop" onMouseDown={handleBackdropMouseDown} onClick={handleBackdropClick}>
          <div className="demo-modal">
            <div className="demo-modal-header">
              <span className="demo-modal-title">{activeDemo.label} — {demos.find(d => d.versions.some(v => v.url === activeDemo.url))?.title ?? ''}</span>
              <button className="demo-modal-close" onClick={closeDemo}>✕</button>
            </div>
            <div className="demo-modal-body">
              <iframe
                src={activeDemo.url}
                title={`Slot Machine - ${activeDemo.label}`}
                className="demo-iframe"
                allow="autoplay"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Demos;
