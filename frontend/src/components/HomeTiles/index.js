import styles from './styles.module.css';
import Feature from '../elements/Feature';

const FeatureList = [
  {
    title: 'QR-code',
    img: '',
    description: <>original</>,
    size: '4',
    link: {
      url: '/qr-code',
      label: 'Open',
    },
  },

  {
    title: 'Recipes',
    img: '',
    description: <>Easy, quick ways to cook mushrooms.</>,
    size: '4',
    link: {
      url: '/blog',
      label: 'Browse Recipes',
    },
  },
];

export default function HomeTiles() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
