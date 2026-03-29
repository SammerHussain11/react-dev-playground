import { getImageUrl } from "../../utils/getImageURL.js";

function Avatar({ person, size }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

export default function DisplayAvatar() {
  return (
    <div>
      <Avatar
        size={100}
        person={{
          name: "Katsuko Saruhashi",
          imageId: "YfeOqp2",
        }}
      />
      <Avatar
        size={80}
        person={{
          name: "Aklilu Lemma",
          imageId: "OKS67lh",
        }}
      />
      <Avatar
        size={50}
        person={{
          name: "Lin Lanying",
          imageId: "1bX5QH6",
        }}
      />
    </div>
  );
}

export function ParentComponent() {
  return <ChildComponent name="samar" age={25} />;
}

export function ChildComponent({ name, age }) {
  return (
    <>
      <h4>Name: {name}</h4>
      <h4>Age: {age} </h4>
    </>
  );
}

export function Demo({
  title, // string
  count, // number
  isActive, // boolean
  colors, // array
  user, // object
  onClick, // function
}) {
  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
      <p>Active: {isActive ? "Yes" : "No"}</p>
      <p>First color: {colors[0]}</p>
      <p>User: {user.name}</p>
      <button onClick={onClick}>Click me</button>
    </div>
  );
}

// Children prop

export function Modal({ title, children }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>{title}</h2>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function DisplayChildrenProp({ children }) {
  return (
    <>
      <div
        style={{
          border: "1px solid red",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        {children}
      </div>
    </>
  );
}
