import DemoComponent, {
  Counter,
  NameInput,
} from "./components/01-describing-the-ui/DemoComponent";
import { Products, ThemeToggle } from "./components/01-describing-the-ui/Hooks";
import DisplayAvatar, {
  ChildComponent,
  DisplayChildrenProp,
  ParentComponent,
} from "./components/01-describing-the-ui/PassingProps";
import Profile from "./components/01-describing-the-ui/YourFirstComonent";
import { Demo } from "./components/01-describing-the-ui/PassingProps";
import { Modal } from "./components/01-describing-the-ui/PassingProps";

function App() {
  return (
    <>
      <h1>Hello</h1>
      <Profile />
      <DemoComponent user="Samar Hussain" age={25} />
      <Counter />
      <NameInput />
      <ThemeToggle />
      <Products />
      <DisplayAvatar />
      <ParentComponent />
      <ChildComponent name="Zara" age={22} />
      // Usage:
      <Demo
        title="Hello"
        count={10}
        isActive={true}
        colors={["red", "blue", "green"]}
        user={{ name: "Ali", city: "Karachi" }}
        onClick={() => alert("Clicked!")}
      />
      // Usage 1 — Login modal
      <Modal title="Login">
        <input placeholder="Email" />
        <input placeholder="Password" type="password" />
        <button>Sign In</button>
      </Modal>
      // Usage 2 — Confirmation modal
      <Modal title="Are you sure?">
        <p>This action cannot be undone.</p>
        <button>Yes, delete</button>
        <button>Cancel</button>
      </Modal>
      <DisplayChildrenProp>
        <p>this is children prop</p>
      </DisplayChildrenProp>
      <DisplayChildrenProp>
        <input type="text" placeholder="Enter your name" />
        <input type="number" placeholder="Enter your age" />
        <button onClick={() => alert("information successfuly submited")}>
          submit
        </button>
      </DisplayChildrenProp>
    </>
  );
}

export default App;
