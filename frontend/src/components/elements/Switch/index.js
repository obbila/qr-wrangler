import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from './styles.module.css';

const propTypes = {
  children: PropTypes.node,
  name: PropTypes.string,
  value: PropTypes.string,
  rightLabel: PropTypes.string,
  disabled: PropTypes.bool,
  checked: PropTypes.bool,
};

const defaultProps = {
  children: null,
  name: undefined,
  value: undefined,
  rightLabel: undefined,
  disabled: false,
  checked: undefined,
};

const Switch = ({
  className,
  children,
  name,
  value,
  rightLabel,
  disabled,
  checked,
  ...props
}) => {
  const classes = clsx(styles['form-switch'], className);

  return (
    // <label className={classes}>
    //   <input
    //     {...props}
    //     type="checkbox"
    //     name={name}
    //     value={value}
    //     disabled={disabled}
    //     checked={checked}
    //   />
    //   <span className={clsx(styles['form-switch-icon'])}></span>
    //   <span>{children}</span>
    //   {rightLabel && <span>{rightLabel}</span>}
    // </label>
    <div className="row">
      <label class={clsx(styles['switch'], 'margin--xs')}>
        <input
          {...props}
          type="checkbox"
          name={name}
          value={value}
          disabled={disabled}
          checked={checked}
        />
        <span class={clsx(styles['slider'], styles['round'])}></span>
      </label>
      {rightLabel && <span className="margin--xs">{rightLabel}</span>}
    </div>
  );
};

Switch.propTypes = propTypes;
Switch.defaultProps = defaultProps;

export default Switch;
