import React from 'react';
import SEO from './SEO';
import { EDITOR_LICENSE_URL, COMMERCIAL_LICENSE_URL } from './site';

const Terms: React.FC = () => {
  return (
    <div className="container">
      <SEO
        title="Terms of Use – zStudio"
        description="Read the terms of use for zStudio software. Understand how zStudio is licensed (AGPL-3.0 or commercial), how our online services are covered, and our warranty disclaimer."
        canonical="/terms"
      />
      <h1>zStudio</h1>

      <h2 style={{ color: '#fbbb1a', marginTop: '2rem', marginBottom: '1rem' }}>Copyright 2025–2026 zStudios Ltd</h2>

      <h3 style={{ color: '#fbbb1a', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Software licence</h3>
      <p>
        The zStudio editor is open source. Its source code is published under the{' '}
        <a href={EDITOR_LICENSE_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#14b8a6' }}>GNU Affero General Public License v3.0</a>{' '}
        (AGPL-3.0). You may use, study, modify and share it under the terms of that licence. If you distribute a
        modified version, or make one available to others over a network, you must release your changes under the
        same licence.
      </p>

      <h3 style={{ color: '#fbbb1a', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Commercial licence</h3>
      <p>
        If you want to use or modify zStudio without the AGPL-3.0 obligations, for example inside a closed-source
        product or pipeline, you can buy a{' '}
        <a href={COMMERCIAL_LICENSE_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#14b8a6' }}>commercial licence</a> from
        zStudios Ltd.
      </p>

      <h3 id="acceptable-use" style={{ color: '#fbbb1a', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
        Acceptable use of AI features
      </h3>
      <p>
        zStudio includes optional AI features: the built-in AI Chat assistant, cloud image generation through
        zStudio Cloud, and support for AI models you run on your own computer. When using these features you
        must not create, request, or try to create:
      </p>
      <ul style={{ marginLeft: '2rem' }}>
        <li>Any content that sexualises minors, or sexual content involving anyone under 18.</li>
        <li>Sexually explicit or pornographic content.</li>
        <li>Content that is illegal in the United Kingdom or where you live.</li>
        <li>
          Content that infringes the copyright, trademarks, or other rights of others, such as copying a
          protected character, artwork, logo, or brand you do not have the rights to use.
        </li>
        <li>
          Content that harasses, threatens, defames, or impersonates a real person, or shows a real person
          without their consent.
        </li>
        <li>Content that promotes terrorism, violence, hatred, or discrimination.</li>
        <li>Malware, or content designed to deceive, defraud, or mislead others.</li>
      </ul>
      <p>
        You are responsible for the prompts and images you submit and for how you use anything the AI features
        produce. Cloud requests are processed by third-party AI providers (such as Leonardo AI), which apply their
        own content filters and may block requests that break their policies. AI models you run locally are under
        your sole control, and you are fully responsible for their use and output.
      </p>
      <p>
        If you break these rules we may suspend or end your access to zStudio Cloud and your zStudio account. To
        report misuse or harmful AI output, email{' '}
        <a href="mailto:jonzohar@zstudiosltd.com">jonzohar@zstudiosltd.com</a>. If you got zStudio through Steam,
        you can also report content using the Steam overlay.
      </p>

      <h3 style={{ color: '#fbbb1a', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Online services and pricing</h3>
      <p>
        zStudio is free to download and use. Optional zStudio Cloud features (the built-in AI Chat and cloud image
        generation) are paid for with AI credits, which you can buy from within the app. Accounts, credits and other
        services provided by zStudios Ltd are not covered by the software licence; they are governed by these terms.
        Credits are non-refundable once used.
      </p>

      <h3 style={{ color: '#fbbb1a', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Trademarks</h3>
      <p>
        "zStudio" and the zStudio logo are trademarks of zStudios Ltd. The software licence does not grant
        permission to use them. Modified versions must use a different name and logo.
      </p>

      <h3 style={{ color: '#fbbb1a', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Disclaimer</h3>
      <p>
        This software is provided "as is", without warranty of any kind, express or implied. In no event shall the
        author be liable for any claim, damages, or other liability arising from the use of this software.
      </p>

      <p>
        By using this software or our online services, you agree to these terms. These terms are governed by the
        laws of the United Kingdom.
      </p>
    </div>
  );
};

export default Terms;