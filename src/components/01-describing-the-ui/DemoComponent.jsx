import { useState } from "react";

function DemoComponent(props) {
  return (
    <>
      <h1>Hello, This is {props.user}</h1>
      <h1>My age is {props.age}</h1>
    </>
  );
}

export default DemoComponent;

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Hello This is counter</h1>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>increases</button>
    </>
  );
}

export function NameInput() {
  const [name, setName] = useState("");
  const [user, setUser] = useState({
    name: "naveed",
    age: 22,
  });
  return (
    <>
      <input
        type="text"
        value={name}
        placeholder="Enter your name"
        onChange={(Event) => setName(Event.target.value)}
      />
      <h2>Helo, {name} how are you?</h2>

      <br />

      <h2> hello, i am {user.name}</h2>
      <h2>my age is {user.age} </h2>
      <br />
      <ul>
        <li>name: samar</li>
        <li>age: 22</li>
      </ul>
    </>
  );
}

export function ToggleButton() {
  const [login, setLogin] = useState("login");
  return (
    <>
      <button>{login}</button>
    </>
  );
}
