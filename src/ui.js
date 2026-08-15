import React from 'react';
import PropTypes from 'prop-types';

export const Filter = ({ onChange = null, placeholder }) => (
  <div className="data-table-extensions-filter">
    {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
    <label
      htmlFor="filterDataTable"
      className="icon"
    />
    <input
      type="text"
      name="filterDataTable"
      className="filter-text"
      placeholder={placeholder}
      onChange={e => onChange(e)}
    />
  </div>
);

Filter.propTypes = {
  onChange: PropTypes.func,
  placeholder: PropTypes.string.isRequired,
};

export const Export = props => {
  const { className = '', onDropdown = null, onClick = null } = props;
  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
      <button
        type="button"
        className={`download ${className}`}
        onClick={() => onDropdown()}
      />
      <div className={`dropdown ${className}`}>
        <button type="button" onClick={e => onClick(e, 'csv')}>Csv File</button>
        <button type="button" onClick={e => onClick(e, 'excel')}>Excel File</button>
      </div>
    </>
  );
};

Export.propTypes = {
  className: PropTypes.string,
  onDropdown: PropTypes.func,
  onClick: PropTypes.func,
};

export const Print = ({ onClick = null }) => (
  // eslint-disable-next-line jsx-a11y/control-has-associated-label
  <button type="button" className="print" onClick={() => onClick()} />
);

Print.propTypes = {
  onClick: PropTypes.func,
};
