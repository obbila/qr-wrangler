import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useColorMode } from '@docusaurus/theme-common';

import styles from './styles.module.css';
import Image from '../elements/Image/Image';

function HeroImage() {
  const { colorMode } = useColorMode(); // light or dark
  const imageUrl = '/img/mbm-social.jpeg';
  return (
    <div className="text--center">
      <Image className="has-shadow" src={imageUrl} alt="MBM Hero" />
    </div>
  );
}
export default function HomeHero() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <HeroImage />
      </div>
    </header>
  );
}
