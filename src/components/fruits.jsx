import Fruit from './fruit'

export default function Fruits() {
  // const fruits = ['mango', 'banana','pineapple','orange']
  const fruits = [
    { name: "apple", price: 10, emojie: "🍏", soldout: false},
    { name: "banana", price: 3, emojie: "🍌", soldout: true },
    { name: "mango", price: 13, emojie: "🥭", soldout: false },
    { name: "pineapple", price: 7, emojie: "🍍", soldout: false }
  ];
  return (
    <div>
      <ul className="p-5 list-disc marker:text-black-400">
        {/* {fruits.map(fr => <li key={fr}>{fr}</li>)} */}
        {/* {fruits.map((fr) => <li key={fr}>{fr.emojie}  {fr.name} ${fr.price}</li>)} */}

        {fruits.map((fr) => (
            <Fruit
            key = {fr.name}
            name = {fr.name}
            price = {fr.price}
            emojie = {fr.emojie}
            soldout = {fr.soldout}
            />
        ))}
      </ul>
    </div>
  );
}
