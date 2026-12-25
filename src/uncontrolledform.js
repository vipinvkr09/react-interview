import React, { useState } from 'react';

const UncontrolledForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get('email') ?? '');
    console.log(email);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" defaultValue="" />
      <button>SEND</button>
    </form>
  );
};

export default ControlledForm;
