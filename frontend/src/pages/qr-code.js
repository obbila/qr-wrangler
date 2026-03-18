import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useColorMode } from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import { useHistory } from '@docusaurus/router';

import Heading from '@theme/Heading';
import styles from './index.module.css';
import Image from '../components/elements/Image/Image';

import QrGenerator from '../components/QrGenerator';

function HeroImage() {
  const { colorMode } = useColorMode();

  const imageUrl = useBaseUrl(
    colorMode === 'dark'
      ? '/img/logo-green-512.png'
      : '/img/logo-brown-512.png',
  );

  return (
    <div className="text--center">
      <Image className="has-shadow" src={imageUrl} alt="MBM Logo" width={350} />
    </div>
  );
}

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <HeroImage />
        <Heading as="h1">{siteConfig.title}</Heading>
        <p>QR Code + UTM Builder</p>
      </div>
    </header>
  );
}

export default function QRPage() {
  const history = useHistory();

  return (
    <Layout title="QR Builder">
      <HomepageHeader />

      <main>
        <div className="container" style={{ padding: '2rem 0' }}>
          <QrGenerator />

          {/* Back Button */}
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <button onClick={() => history.push('/')}>Back to Home</button>
          </div>
        </div>
      </main>
    </Layout>
  );
}
