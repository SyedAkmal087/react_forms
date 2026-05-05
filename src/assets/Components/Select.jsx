import React from "react";

function Select({
  label,
  name,
  id,
  value,
  HandleInput,
  error,
  defaultOption,
  options,
}) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <select name={name} id={id} value={value} onInput={HandleInput}>
        <option value="" hidden>
          {defaultOption}
        </option>
        {options.map((item) => {
          return (
            <option key={item} value={item}>
              {item}
            </option>
          );
        })}
      </select>
      <p>{error}</p>
    </>
  );
}

export default Select;
