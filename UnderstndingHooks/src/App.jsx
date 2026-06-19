import { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

   
    if (numberAllowed) {
      str += "0123456789";
    }
    
    if (charAllowed) {
      str += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    }

    for (let i = 1; i <= length; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);

    navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-gray-800 rounded-2xl shadow-lg px-8 py-10">
        <h1 className="text-white text-4xl font-semibold text-center mb-10">
          Password Generator
        </h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-8">
          <input
            type="text"
            value={password}
            ref={passwordRef}
            readOnly
            className="outline-none w-full py-4 px-5 text-2xl text-orange-500 bg-white"
            placeholder="Password"
          />

          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-700 text-white px-8 text-2xl hover:bg-blue-800"
          >
            copy
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-orange-500 text-xl">
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={6}
              max={30}
              value={length}
              onChange={(event) => setLength(Number(event.target.value))}
              className="cursor-pointer"
            />

            <label>Length: {length}</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prevValue) => !prevValue)}
              className="w-5 h-5 cursor-pointer"
            />

            <label>Numbers</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prevValue) => !prevValue)}
              className="w-5 h-5 cursor-pointer"
            />

            <label>Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;