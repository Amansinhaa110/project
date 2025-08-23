// App.js
import React, { useState } from 'react';

function App() {
  // Different state types
  const [string, setString] = useState("hello");
  const [number, setNumber] = useState(42);
  const [boolean, setBoolean] = useState(true);
  const [array, setArray] = useState([1, 2, 3]);
  const [object, setObject] = useState({ name: "John", age: 30 });
  const [nullValue, setNull] = useState(null);
  const [undefinedValue] = useState(); // defaults to undefined

  return (
    <div style={{ padding: '20px' }}>
      <h1>State Data Types Demo</h1>
      
      <div>
        <h2>String: {string}</h2>
        <button onClick={() => setString("world")}>Update String</button>
      </div>

      <div>
        <h2>Number: {number}</h2>
        <button onClick={() => setNumber(n => n + 1)}>Increment</button>
      </div>

      <div>
        <h2>Boolean: {boolean.toString()}</h2>
        <button onClick={() => setBoolean(b => !b)}>Toggle</button>
      </div>

      <div>
        <h2>Array: {JSON.stringify(array)}</h2>
        <button onClick={() => setArray(arr => [...arr, arr.length + 1])}>
          Push Element
        </button>
      </div>

      <div>
        <h2>Object: {JSON.stringify(object)}</h2>
        <button onClick={() => setObject(obj => ({ ...obj, age: obj.age + 1 }))}>
          Increase Age
        </button>
      </div>

      <div>
        <h2>Null: {nullValue === null ? "null" : "not null"}</h2>
        <button onClick={() => setNull("not null anymore")}>
          Change Null
        </button>
      </div>

      <div>
        <h2>Undefined: {undefinedValue === undefined ? "undefined" : "defined"}</h2>
      </div>
    </div>
  );
}

export default App;
