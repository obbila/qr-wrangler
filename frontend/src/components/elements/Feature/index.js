import React from 'react';
import clsx from 'clsx';
import Image from '../Image/Image';
import Link from '@docusaurus/Link';

export default function Feature({
  img,
  title,
  description,
  size = '4',
  link,
  linkTwo,
}) {
  return (
    <div className={clsx('col', `col--${size}`)}>
      <div className="text--center">
        <Image className="has-shadow" src={img.src} alt={img.alt} width={400} />
      </div>
      <div className="text--center padding-horiz--md margin-vert--md">
        <h2 className="text--center">{title}</h2>
        <p>{description}</p>
        {linkTwo && (
          <div className="text--center margin-vert--sm">
            <Link
              className="button button--secondary button--outline button--sm"
              to={linkTwo.url}
            >
              {linkTwo.label}
            </Link>
          </div>
        )}
      </div>
      {link && (
        <div className="text--center padding-horiz--md margin-vert--md">
          <Link
            className="button button--primary button--lg margin--md"
            to={link.url}
          >
            {link.label}
          </Link>
        </div>
      )}
    </div>
  );
}
