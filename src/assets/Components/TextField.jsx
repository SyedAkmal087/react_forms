import React from "react";

function TextField({ label, type, name, id, value, HanldeInput, error }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        name={name}
        id={id}
        value={value}
        onInput={HanldeInput}
      />
      <p>{error}</p>
    </>
  );
}

export default TextField;
