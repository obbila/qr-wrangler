import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomeHero from '@site/src/components/HomeHero';
import HomeTiles from '@site/src/components/HomeTiles';
import styles from './index.module.css';

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Growing and Selling Gourmet Mushrooms in Katy, Texas."
    >
      <HomeHero />
      <main>
        <HomeTiles />
      </main>
    </Layout>
  );
}
