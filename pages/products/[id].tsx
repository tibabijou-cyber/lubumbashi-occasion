import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProductPage() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState<any>(null);
  useEffect(() => {
    if (id) {
      axios.get(`/api/products?id=${id}`).then((r) => setProduct(r.data));
    }
  }, [id]);
  if (!product) return <Layout><p>Chargement...</p></Layout>;
  return (
    <Layout>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p><strong>Prix:</strong> ${product.price}</p>
      <p><strong>Lieu:</strong> {product.location}</p>
      <Link href={`/checkout?productId=${product.id}`}>Commander ce produit</Link>
    </Layout>
  );
}
