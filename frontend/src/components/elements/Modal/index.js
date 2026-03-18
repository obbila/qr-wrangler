import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { clsx } from 'clsx';
import styles from './styles.module.css';

const propTypes = {
  children: PropTypes.node,
  handleClose: PropTypes.func.isRequired,
  show: PropTypes.bool.isRequired,
  closeHidden: PropTypes.bool,
  video: PropTypes.string,
  videoTag: PropTypes.oneOf(['iframe', 'video']),
};

const defaultProps = {
  children: null,
  show: false,
  closeHidden: false,
  video: '',
  videoTag: 'iframe',
};

const Modal = ({
  className,
  children,
  handleClose,
  show,
  closeHidden,
  video,
  videoTag,
  ...props
}) => {
  useEffect(() => {
    document.addEventListener('keydown', keyPress);
    document.addEventListener('click', stopProgagation);
    return () => {
      document.removeEventListener('keydown', keyPress);
      document.removeEventListener('click', stopProgagation);
    };
  });

  useEffect(() => {
    handleBodyClass();
  }, [props.show]);

  const handleBodyClass = () => {
    if (document.querySelectorAll('.modal.is-active').length) {
      document.body.classList.add('modal-is-active');
    } else {
      document.body.classList.remove('modal-is-active');
    }
  };

  const keyPress = (e) => {
    e.keyCode === 27 && handleClose(e);
  };

  const stopProgagation = (e) => {
    e.stopPropagation();
  };

  const classes = clsx(
    styles.modal,
    show && styles['is-active'],
    video && styles['modal-video'],
    styles[className]
  );

  return (
    <>
      {show && (
        <div {...props} className={classes} onClick={handleClose}>
          <div
            className={clsx(styles['modal-inner'])}
            onClick={stopProgagation}
          >
            {video ? (
              <div className={clsx(styles['responsive-video'])}>
                {videoTag === 'iframe' ? (
                  <iframe
                    className={clsx(styles['iframe'])}
                    title="video"
                    src={video}
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <video v-else controls src={video}></video>
                )}
              </div>
            ) : (
              <>
                {!closeHidden && (
                  <button
                    className={clsx(styles['modal-close'])}
                    aria-label="close"
                    onClick={handleClose}
                  ></button>
                )}
                <div className={clsx(styles['modal-content'])}>{children}</div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

Modal.propTypes = propTypes;
Modal.defaultProps = defaultProps;

export default Modal;
