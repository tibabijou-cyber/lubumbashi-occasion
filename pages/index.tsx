import Link from "next/link";
import Layout from "../components/Layout";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => {
    axios.get("/api/products").then((r) => setProducts(r.data));
  }, []);
  return (
    <Layout>
      <h2>Bienvenue à Occasions Lubumbashi</h2>
      <p>Achète et vends des articles d'occasion localement — paiements par Airtel, Orange ou Vodacom (mock).</p>
      <h3>Quelques produits</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: 12 }}>
            <h4>{p.title}</h4>
            <p>{p.location} — ${p.price}</p>
            <Link href={`/products/${p.id}`}>Voir</Link>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 20 }}>
        <Link href="/products">Voir tout le catalogue</Link>
      </p>
    </Layout>
  );
}
