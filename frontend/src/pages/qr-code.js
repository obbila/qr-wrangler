import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useColorMode } from '@docusaurus/theme-common';
import Layout from '@theme/Layout';

import Heading from '@theme/Heading';
import styles from './index.module.css';
import Image from '../components/elements/Image/Image';
import Share from '../components/elements/Share';

function HeroImage() {
  const { colorMode } = useColorMode(); // light or dark
  const imageUrl = useBaseUrl(
    colorMode === 'dark'
      ? '/img/logo-green-512.png' // shown in dark mode
      : '/img/logo-brown-512.png', // shown in light mode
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
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">Use this page to view QR Codes</p>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout title="QR Code Page" description="Nothing to see here.">
      <HomepageHeader />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              <Share
                shareUrl={
                  'https://mossybottommushrooms.com/guides/preserved-products/mushroom-jerky?utm_source=nature-meet-poster&utm_medium=print&utm_content=main-qr'
                }
                shareText="Here is a great blog"
              />
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
