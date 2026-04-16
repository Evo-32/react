function Fruit({ name, price, emojie, soldout}) {
  return (
    // <>
    //   {price > 5 ? (
    //     <li>
    //       {emojie} {name} {price}
    //     </li>
    //   ) : (
    //     ""
    //   )}
    // </>
     <>
        <li>
          {emojie} {name} {price} {soldout? "soldout" : ''}
        </li>
    </>
  );
}

export default Fruit;
