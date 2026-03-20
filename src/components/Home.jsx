import { Link } from "react-router";

function Home() {
  const products = [
    { id: 1, name: "Laptoop", price: 10000000 },
    { id: 2, name: "Smartphone", price: 5000000 },
    { id: 3, name: "Tablet", price: 3000000 },
  ];
  return (
    <div>
      <h1>Katalog Produk</h1>
      {products.map((product, index) => (
        <div key={index}>
            <Link to={`/products/${product.id}`}>- {product.name}</Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
