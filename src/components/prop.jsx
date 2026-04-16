import Dog from "./Dog";

function Prop() {
  const name = "Doe";
  const hours = new Date().getHours() % 12;
  let timeOfDay = "";

  if (hours < 12) {
    timeOfDay = "morning";
  } else if (hours >= 12 && hours <= 17) {
    timeOfDay = "afternoon";
  } else if (hours < 21) {
    timeOfDay = "evening";
  } else {
    timeOfDay = "night";
  }

  return (
    <div>
      <h1>
        {" "}
        Good {timeOfDay} {name}
      </h1>
      <div className="grid grid-cols-2 gap-5">
        <Dog
          image="./puppy.jpg"
          name="Mr.Whiskerson"
          tel="(244) 555-1234"
          email="whisk@gmail.com"
        />
        <Dog
          image="./puppy.jpg"
          name="Lady Barkington"
          tel="+1 555-123-4567"
          email="barkington@gmail.com"
        />
        <Dog
          image="./puppy.jpg"
          name="Captain Sniffles"
          tel="(244) 555-1234"
          email="sniffles@gmail.com"
        />
        <Dog
          image="./puppy.jpg"
          name="Count Droolius"
          tel="(244) 555-1234"
          email="count@gmail.com"
        />
      </div>
    </div>
  );
}
export default Prop;
