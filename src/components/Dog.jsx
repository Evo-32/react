function Dog(prop) {
  return (
      <article className="p-5 space-y-1 shadow-2xl shadow-gray-500 rounded-lg max-w-sm flex flex-col items-center">
        <img className="w-full h-76" src={prop.image} />
        <p>{prop.name}</p>
        <div>
          <p>
            <span className="px-2">
              <i class="fa-solid fa-phone"></i>
            </span>
            {prop.tel}
          </p>
        </div>
        <div>
          <p>
            <span className="px-2">
              <i class="fa-regular fa-envelope"></i>
            </span>
            {prop.email}
          </p>
        </div>
      </article>
  );
}
export default Dog;
