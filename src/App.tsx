import { Entete } from "./components/Entete.tsx";
// import { CarteProduit } from "./components/CarteProduit.tsx";
import { catalogue } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue.tsx";
import { useState } from "react";
import type { LignePanier, Produit } from "./types.ts";
import { ajouterAuPanier, nombreArticles } from "./panier.ts";

function App() {
    const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}
export default App;

