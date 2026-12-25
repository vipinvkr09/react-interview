import React, { useState } from 'react';

const ControlledForm = () => {
  const [email, setEmail] = useState('');
  const isValid = email.includes('@');
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button disabled={!isValid}>SEND</button>
    </form>
  );
};

export default ControlledForm;
