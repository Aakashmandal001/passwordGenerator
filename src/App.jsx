import React, { useCallback, useEffect, useRef, useState } from 'react'

const App = () => {
  const [password, setPassword] = useState('')
  const [includeLength, setLength] = useState(12)
  const [includeNumbers, setIncludeNumbers] = useState(false)
  const [includeCharacters, setIncludeCharacters] = useState(false)
  const inputRef= useRef(null)

  const handelPassword = useCallback(() => {
    let pass = '';
    let strn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    const num = "0123456789";
    const specialchar = "!@#$%^&*()_+"

    if (includeNumbers) {
      strn += num

    }

    if (includeCharacters) {
      strn += specialchar
    }

    for (let i = 1; i < includeLength; i++) {
      let renNum = Math.floor(Math.random() * strn.length + 1)
      pass += strn.charAt(renNum)

    }
    setPassword(pass)

  }, [includeNumbers, includeCharacters, includeLength]);

useEffect(()=>{
handelPassword()
},[includeNumbers, includeCharacters, includeLength]);

const copyPassword= ()=>{
 navigator.clipboard.writeText(password);
  inputRef.current?.select() 
}


  return (
    <div className="bg-gray-900 text-white min-h-screen flex  justify-center">
      {console.log(password)}

      <div className="mt-4 text-center text-gray-400 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
        <h1 className="text-4xl font-bold">Password Generator App</h1>
        <p className="mt-2">Create strong and secure passwords easily</p>

        <div className="w-[100%] mt-6 flex flex-col items-center border p-6 rounded-lg bg-gray-800">

          <div className="w-full  flex gap-2 items-center">
            {/* display password input  */}
            <input type="text" className="bg-gray-800 text-white p-2 border rounded-md mt-4"
              value={password}
              placeholder='Password'
              readOnly
              ref={inputRef}
            />
            {/* Button to Copy password */}
            <button onClick={copyPassword} className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded">
              Copy Password
            </button>
          </div>


          <div className="w-full mt-4 flex flex items-start">

            <input type="range" min="6" max="30" value={includeLength} className="w-full mt-2"
              onChange={(e) => setLength(e.target.value)}
            />
            <label htmlFor="passwordLength" className="ml-2 text-gray-400">Length({includeLength}) </label>

            <input type="checkbox" id="includeNumbers" className="ml-2 mt-2"
              onChange={() => setIncludeNumbers(prev => !prev)}
            />

            <label htmlFor="includeNumbers" className="ml-2 text-gray-400" >Include Numbers </label>

            <input type="checkbox" id="includechar" className="ml-2 mt-2"
              onChange={() => setIncludeCharacters(prev => !prev)}
            />
            <label htmlFor="includechar" className="ml-2 text-gray-400" >Include Character</label>
          </div>


        </div>


      </div>

    </div>
  )
}

export default App