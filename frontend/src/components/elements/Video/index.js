import React, { useState } from 'react';
import clsx from 'clsx';
import Image from '../Image/Image';
import styles from './styles.module.css';
import Heading from '@theme/Heading';

export default function Video({
  title = false,
  imagePlaceHolder = '/img/logo-brown-512.png',
  imageAlt = 'video link',
  imgHeight = '',
  imgWidth = 560,
  portrait = false,
  videoUrl,
  caption,
}) {
  const [videoModalActive, setVideomodalactive] = useState(false);
  const openModal = (e) => {
    e.preventDefault();
    setVideomodalactive(true);
  };

  return (
    <div className="col">
      <div className="text--center">
        <Heading as="h1">{title && title}</Heading>
      </div>

      {!videoModalActive && (
        <a href="#0" aria-controls="video-modal" onClick={openModal}>
          <Image
            className="has-shadow"
            src={imagePlaceHolder}
            alt={imageAlt}
            width={imgWidth}
            // height={imgHeight}
          />
        </a>
      )}
      {videoModalActive && (
        <div className={clsx(styles.VideoContent)}>
          <div
            className={clsx(portrait ? styles.vidPortrait : styles.vidWrapper)}
          >
            <iframe
              // width={imgWidth}
              // height={imgHeight}
              src={videoUrl}
              title="Farmer"
              frameBorder="0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      <div className={clsx(styles.videoCaption)}>{caption && caption}</div>
    </div>
  );
}
