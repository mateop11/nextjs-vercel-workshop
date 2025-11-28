import { ProductTable } from "./ProductTable";
import { Product } from "../types/product";

async function getProducts(): Promise<Product[]> {
  const res = await fetch("http://localhost:3000/api/products");
  return res.json();
}

export default async function Home() {
  const products = await getProducts();
  return (
    <main>
      <h1>Lista de productos</h1>
      <ProductTable products={products} />
    </main>
  );
}
