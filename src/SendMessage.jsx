import React, { useEffect, useState } from 'react';


export function SendMessage() {
  const [email, setemail] = useState('');
  const [password, setPassword] = useState('');

  async function sendHandleClick() {
    await fetch("https://testing-exze.onrender.com/users", {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify({
        name: email,
        age: password
      })
    });
  };

  return (
    <div className='send-message-container'>
      <h1>Welcome</h1>
      <input type="text" placeholder='Email' onChange={(e) => setemail(e.target.value)}/><br />
      <input type="password" placeholder='password' onChange={(e) => setPassword(e.target.value)}/><br />
      <button onClick={sendHandleClick}>Send</button>
    </div>
  );
}
