import './App.css'
import React from 'react';
import { useState, useEffect } from 'react';
function App() {

  const [password, setPassword] = useState('');
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [char, setChar] = useState(false);
  const [save, setSave] = useState([]);
  console.log(length, number, char)

  const generatePassword = () => {
    let pass = '';
    let str = 'abcdefghijklmnopqrstuvwxyz'
    if (number) str += '0123456789'
    if (char) str += '`~@#$%*'
    for (let i = 1; i <= length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length)
      let charPicked = str.charAt(randomIndex);
      pass += charPicked

    }
    console.log(pass);
    setPassword(pass);
  }

  const clear = () => {
    setLength(8);
    setNumber(false);
    setChar(false);
  }

  useEffect(() => {
    generatePassword()
  }, [number, char, length])

  const copyPassword = () => {
    navigator.clipboard.writeText(password)
  }

  return (
    <>
      <div className="flex flex-col gap-5 items-center">
        <h1 className='text-center mt-5 text-amber-500'>Password Generator</h1>
        <div className='bg-green-300 rounded h-80 w-100 p-4'>
          <form onSubmit={(e) => e.preventDefault()}>
              <input type='text' readOnly={true} value={password} className="outline-none border-none bg-gray-200 px-3 py-1 rounded-lg w-90" /><br />
              <div className='my-5'>
              <input type='range' min={0} max={100} value={length} onChange={(e) => setLength(e.target.value)} /> <br />
              <input type='checkbox' name='number' checked={number} onChange={(e) => setNumber(e.target.checked)} />Number Allowed<br />
              <input type='checkbox' name='char' checked={char} onChange={(e) => setChar(e.target.checked)} />character Allowed<br />
              <button onClick={copyPassword} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Copy Password</button><br />
              <button onClick={clear} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-3'>Reset Password</button><br />
              <button onClick={() => {
                setSave([...save, password])
              }} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Save Password</button>
              {save.map((item) => {
                return (
                  <p key={item}>{item}</p>
                )
              })}
            </div>
          </form>
        </div>

      </div>
    </>
  )
}

export default App
