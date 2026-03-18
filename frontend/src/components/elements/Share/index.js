import React, { useState } from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';

import { QRCodeSVG } from 'qrcode.react';
import Modal from '../Modal';

function ShareFacebook({ shareUrl }) {
  //   Svg = require('@site/static/img/facebook.svg').default;
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Link
          href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=share_this`}
          target="_blank"
        >
          <img src="/img/facebook.svg" />
        </Link>
      </div>
    </div>
  );
}

function ShareInstagram({ shareUrl }) {
  //   Svg = require('@site/static/img/instagram.svg').default;
  return (
    <div className={clsx('col col--1')}>
      <div className="text--center button--primary">
        <Link
          className="text--center button--primary"
          href={`https://www.instagram.com/mossy_bottom_mushrooms?u=${shareUrl}`}
          target="_blank"
        >
          <img src="/img/instagram.svg" />
        </Link>
      </div>
    </div>
  );
}

function ShareTwitter({ shareUrl, shareText }) {
  //   Svg = require('@site/static/img/twitter.svg').default;
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Link
          href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURI(
            shareText
          )}`}
          target="_blank"
        >
          <img src="/img/qr-code.svg" />
        </Link>
      </div>
    </div>
  );
}

function ShareX({ shareUrl, shareText }) {
  //   Svg = require('@site/static/img/twitter.svg').default;
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Link
          href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURI(
            shareText
          )}`}
          target="_blank"
        >
          <img src="/img/x.svg" />
        </Link>
      </div>
    </div>
  );
}

export default function Share({ shareUrl, shareText }) {
  const [modalActive, setModalActive] = useState(true);

  const openModal = () => {
    setModalActive(true);
  };

  const closeModal = (e) => {
    e.preventDefault();
    setModalActive(false);
  };
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <ShareFacebook shareUrl={shareUrl} />
          <ShareInstagram shareUrl={shareUrl} />
          <ShareTwitter shareUrl={shareUrl} shareText={shareText} />
          <ShareX shareUrl={shareUrl} shareText={shareText} />
        </div>
        <div>
          <Modal id="message-modal" show={modalActive} handleClose={closeModal}>
            <p>Scan to share</p>
            <QRCodeSVG value={shareUrl} size="400" />
            <p>{shareUrl}</p>
          </Modal>
        </div>
      </div>
    </section>
  );
}
