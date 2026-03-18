import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from './styles.module.css';

const propTypes = {
  children: PropTypes.node,
  labelHidden: PropTypes.bool,
  id: PropTypes.string,
};

const defaultProps = {
  children: null,
  labelHidden: false,
  id: null,
};

const FormLabel = ({ className, children, labelHidden, id, ...props }) => {
  const classes = clsx(
    styles['form-label'],
    labelHidden && styles['screen-reader'],
    styles[className]
  );

  return (
    <label {...props} className={classes} htmlFor={id}>
      {children}
    </label>
  );
};

FormLabel.propTypes = propTypes;
FormLabel.defaultProps = defaultProps;

export default FormLabel;
