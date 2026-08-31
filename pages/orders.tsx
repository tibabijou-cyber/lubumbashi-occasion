import Layout from "../components/Layout";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    axios.get("/api/orders").then((r) => setOrders(r.data));
  }, []);
  return (
    <Layout>
      <h2>Commandes</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th><th>Produit</th><th>Nom</th><th>Téléphone</th><th>Opérateur</th><th>Montant</th><th>Statut</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.productId}</td>
              <td>{o.buyerName}</td>
              <td>{o.phone}</td>
              <td>{o.provider}</td>
              <td>{o.amount}$</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}
