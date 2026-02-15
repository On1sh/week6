
import "./HomeComponent.css";

const fruits = [
  {
    name: "Apple",
    price: "300",
    quantity: 10,
    image:
      "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  },
  {
    name: "Banana",
    price: "400",
    quantity: 15,
    image:
      "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFuYW5hfGVufDB8fDB8fHwwb",
  },
  {
    name: "Orange",
    price: "500",
    quantity: 8,
    image:
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8b3JhbmdlfGVufDB8fDB8fHww",
  },
  {
    name: "Strawberry",
    price: "370",
    quantity: 20,
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6",
  },
  {
    name: "Mango",
    price: "706",
    quantity: 5,
    image:
      "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuZ298ZW58MHx8MHx8fDA%3D",
  },
];

function HomeComponent() {
  return (
    <div className="container">
      {fruits.map((fruit, index) => (
        <div className="card" key={index}>
          <img src={fruit.image} alt={fruit.name} />
          <h2>{fruit.name}</h2>
          <p><strong>Price:</strong> {fruit.price}</p>
          <p><strong>Quantity:</strong> {fruit.quantity}</p>
        </div>
      ))}
    </div>
  );
}

export default HomeComponent;
