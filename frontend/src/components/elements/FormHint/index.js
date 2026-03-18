import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from './styles.module.css';

const propTypes = {
  children: PropTypes.node,
  status: PropTypes.string,
};

const defaultProps = {
  children: null,
  status: false,
};

const FormHint = ({ children, className, status, ...props }) => {
  const classes = clsx(
    styles['form-hint'],
    status && styles[`text-color-${status}`],
    styles[className]
  );

  return (
    <div {...props} className={classes}>
      {children}
    </div>
  );
};

FormHint.propTypes = propTypes;
FormHint.defaultProps = defaultProps;

export default FormHint;
