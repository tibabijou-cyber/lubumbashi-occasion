import Layout from "../../components/Layout";
import Link from "next/link";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => {
    axios.get("/api/products").then((r) => setProducts(r.data));
  }, []);
  return (
    <Layout>
      <h2>Produits</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 12 }}>
            <h3>{p.title}</h3>
            <p>{p.description.slice(0, 100)}...</p>
            <p><strong>{p.price}$</strong> — {p.location}</p>
            <Link href={`/products/${p.id}`}>Détails / Commander</Link>
          </div>
        ))}
      </div>
    </Layout>
  );
}
