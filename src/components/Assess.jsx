import { useState } from "react";
import Parent from "./Parent";

export default function Assess() {
  const steps = [
    "buy the ingredient",
    "pour water",
    "still well",
    "put in oven",
  ];

  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [createdPassword, setCreatedPassword] = useState("");

  function increment() {
    setCount(count + 1);
  }
  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function out(e) {
    e.preventDefault();
    console.log(message);
  }

  function togglePassword() {
    setShowPassword((prev) => !prev);
  }

  const isLong = () => password.length >= 8;

  const hasUppercase = () =>
    password.split("").some((char) => char >= "A" && char <= "Z");

  const hasLowercase = () =>
    password.split("").some((char) => char >= "a" && char <= "z");

  const hasDigit = () =>
    password.split("").some((char) => char >= "0" && char <= "9");

  const hasSpecialChar = password.split("").some((char) => {
    const isLetter =
      (char >= "A" && char <= "Z") || (char >= "a" && char <= "z");

    const isNumber = char >= "0" && char <= "9";

    return !isLetter && !isNumber;
  });

  function handleSubmit(e) {
    e.preventDefault();

    // Save the password
    setCreatedPassword(password);

    // Clear input
    setPassword("");
  }

  return (
    <>
      <h1>This is assess</h1>
      <div>
        <p>count {count}</p>
        <button onClick={decrement}>decrement</button>
        <button onClick={increment}>Increment</button>
      </div>

      <div>
        <ul>
          {steps.map((step, index) => (
            <li key={step.id}>
              step {index + 1} {step}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <form>
          <input
            style={{
              fontSize: "16px",
              padding: "10px",
              border: "1px solid black",
            }}
            value={message}
            placeholder="type here..."
            type="text"
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            style={{
              background: "blue",
              fontSize: "16px",
              padding: "10px",
              border: "1px solid black",
            }}
            onClick={(e) => out(e)}
          >
            click
          </button>
        </form>
      </div>

      <div>
        <Parent name="john doe" age={32} />
      </div>

      <div className="mt-10 max-w-4xl flex justify-center">
        <div className="flex flex-col items-center border border-gray-600 rounded-xl p-7">
          <h2 className="font-bold">Create password</h2>
          <h4 className="text-gray-600 p-3"> Enter a secure password</h4>
          <form onSubmit={handleSubmit}>
            <div className="relative">
              <input
                className="w-full text-sm border border-gray-500 rounded-lg p-3"
                value={password}
                type={showPassword ? "text" : "password"}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter the password here"
              />
              <span
                className="absolute right-4 top-3 cursor-pointer"
                onClick={togglePassword}
              >
                {showPassword ? (
                  <i className="fa-regular fa-eye px-2"></i>
                ) : (
                  <i className="fa-regular fa-eye-slash"></i>
                )}
              </span>
            </div>
            <div className="m-5 space-y-3 space-x-3 text-sm">
              <p className="font-semibold">Password requirements</p>
              <input
                type="checkbox"
                id="opt1"
                name="choice"
                value="1"
                checked={isLong()}
                readOnly
              />
              <label htmlFor="opt1"> All at least 8 characters</label>
              <br />
              <input
                type="checkbox"
                id="opt2"
                name="choice"
                value="2"
                checked={hasUppercase()}
                readOnly
              />
              <label htmlFor="opt2"> Contains uppercase character</label>
              <br />
              <input
                type="checkbox"
                id="opt3"
                name="choice"
                value="2"
                checked={hasLowercase()}
                readOnly
              />
              <label htmlFor="opt3"> Contain lowercase character</label>
              <br />
              <input
                type="checkbox"
                id="opt4"
                name="choice"
                value="2"
                checked={hasDigit()}
                readOnly
              />
              <label htmlFor="opt4"> Contains a digit</label>
              <br />
              <input
                type="checkbox"
                id="opt5"
                name="choice"
                value="2"
                checked={hasSpecialChar}
                readOnly
              />
              <label htmlFor="opt5"> Contain a special character</label>
              <br />
            </div>
            <button
            type="submit"
            className="w-full bg-gray-400 rounded-xl py-2 font-semibold"
          >
            Submit
          </button>
          {createdPassword && (
            <p className="mt-4 text-green-600">
              Created Password: {createdPassword}
            </p>
          )}
          </form>
        </div>
      </div>
    </>
  );
}
