import Layout from "../components/Layout";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Checkout() {
  const router = useRouter();
  const { productId } = router.query;
  const [product, setProduct] = useState<any>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [provider, setProvider] = useState<"airtel" | "orange" | "vodacom">("airtel");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (productId) axios.get(`/api/products?id=${productId}`).then((r) => setProduct(r.data));
  }, [productId]);

  async function submit() {
    if (!product) return;
    try {
      // create order
      const orderRes = await axios.post("/api/orders", {
        productId: product.id,
        buyerName: name,
        phone,
        provider,
        amount: product.price
      });
      const order = orderRes.data;
      // initiate payment
      const pay = await axios.post("/api/payments/initiate", {
        orderId: order.id,
        provider,
        amount: product.price,
        phone
      });
      setMessage(`Paiement initié: ${JSON.stringify(pay.data)}. Nous attendons la confirmation (webhook).`);
    } catch (e: any) {
      setMessage("Erreur: " + (e.message || "unknown"));
    }
  }

  return (
    <Layout>
      <h2>Checkout</h2>
      {!product ? <p>Sélectionnez un produit depuis la page produit.</p> : (
        <div>
          <p><strong>{product.title}</strong> — ${product.price}</p>
          <div style={{ maxWidth: 420 }}>
            <label>Nom</label><br />
            <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%" }} />
            <label>Téléphone (format local, ex: 0970123456)</label><br />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%" }} />
            <label>Opérateur</label><br />
            <select value={provider} onChange={(e) => setProvider(e.target.value as any)}>
              <option value="airtel">Airtel</option>
              <option value="orange">Orange</option>
              <option value="vodacom">Vodacom</option>
            </select>
            <div style={{ marginTop: 12 }}>
              <button onClick={submit}>Payer {product.price}$</button>
            </div>
            {message && <p style={{ marginTop: 12 }}>{message}</p>}
          </div>
        </div>
      )}
    </Layout>
  );
}
