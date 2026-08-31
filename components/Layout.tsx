import React from "react";
import Link from "next/link";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container">
      <header style={{ padding: 20, borderBottom: "1px solid #ddd" }}>
        <h1>Occasions Lubumbashi</h1>
        <nav>
          <Link href="/">Accueil</Link>{" | "}
          <Link href="/products">Produits</Link>{" | "}
          <Link href="/checkout">Commander</Link>{" | "}
          <Link href="/orders">Commandes</Link>
        </nav>
      </header>
      <main style={{ padding: 20 }}>{children}</main>
      <footer style={{ padding: 20, borderTop: "1px solid #ddd", marginTop: 20 }}>
        © Occasions Lubumbashi
      </footer>
    </div>
  );
}
