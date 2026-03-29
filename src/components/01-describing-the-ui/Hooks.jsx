import { useEffect, useState } from "react";
import axios from "axios";

export const ThemeToggle = () => {
  const [dark, setDark] = useState(false);
  return (
    <>
      <button onClick={() => setDark(!dark)}>
        {dark ? "dark mode" : "light mode"}
      </button>
    </>
  );
};

export const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const URL = "https://dummyjson.com/products";
        response = await axios.get(URL);
        setProducts(response.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      {products.map((p) => (
        <p key={p.id}>{p.name}</p>
      ))}
    </>
  );
};
