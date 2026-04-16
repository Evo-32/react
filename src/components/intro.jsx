import Arr from "./arr";
import Conditional from "./conditional";
import Fruits from './fruits'
import Message from "./message";
import Header from './Header'
import Prop from './prop'
import Counter from "./counter";
import Form from "./form";
import In from "./input";

function Intro() {
  const person = {
    name: "Emily",
    address: "Paris",
    seatNums: [1, 3, 7, 9],
  };
  return (
    <>
      <header className="mt-3 flex justify-between px-10 ">
        <h1 className="text-3xl">Zie</h1>
        <nav>
          <ul className="flex gap-5 text-xl">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>
      </header>

      <Header/>

      <div className="p-10">
        <p>Hobbies</p>
        <ul className="list-disc marker:text-orange-500">
          <li>dancing</li>
          <li>reading</li>
          <li>playing</li>
        </ul>
      </div>

      <div className="w-56">
        <img src="./donut.jpg" />
      </div>

      <Prop/>

      {/* <Arr seatNums={seatNums} /> */}
      <Arr person={person} />
      {/* <Fruits/> */}
      <Conditional/>
      <Fruits/>

      <Message />

      <Counter/>
      <Form/>

      <In/>

    </>
  );
}

export default Intro;
