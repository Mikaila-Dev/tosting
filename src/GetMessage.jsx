import React, { useEffect } from 'react';

export default function GetMessage() {

  useEffect(() => {
    fetch("https://testing-exze.onrender.com/get")
    .then(res => res.json())
    .then(data => {
      const n = data.map((t) => {
        return `<li class="small">Email: ${t.name} <br> Password: ${t.age} <li/>`;
      });
      
      console.log(n)
      document.querySelector('.el').innerHTML = n;
    })
  })
  return (
    <div className='get-message-container'>
      <h1>Welcome</h1>
      <div className='el'></div>
    </div>
  );
}
