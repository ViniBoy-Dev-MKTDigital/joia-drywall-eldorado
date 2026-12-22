import { MessageCircle } from "lucide-react";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { products, productsIntro } from "@/content/drywall";

const DIR = "/images/produtos";

// Largura do bloco na tela, para o navegador escolher a foto certa
const SIZES = {
  grande: "(max-width: 900px) 100vw, 560px",
  larga: "(max-width: 900px) 100vw, 560px",
  pequena: "(max-width: 900px) 50vw, 280px",
};

/** Mosaico de produtos da loja. Cada bloco abre o WhatsApp perguntando pelo produto. */
export function Products() {
  return (
    <section className="section" id="produtos">
      <div className="container">
        <SectionTitle title={productsIntro.title} subtitle={productsIntro.subtitle} />
        <ul className="products">
          {products.map((product) => {
            const largest = product.widths[product.widths.length - 1];
            return (
              <li key={product.name} className={`product product--${product.tile}`}>
                <WhatsAppButton
                  location="produtos"
                  message={product.whatsappMessage}
                  variant="link"
                  className="product-link"
                >
                  <img
                    src={`${DIR}/${product.name}-${largest}.webp`}
                    srcSet={product.widths.map((w) => `${DIR}/${product.name}-${w}.webp ${w}w`).join(", ")}
                    sizes={SIZES[product.tile]}
                    alt={product.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="product-caption">
                    <strong>{product.title}</strong>
                    <span>
                      <MessageCircle size={16} aria-hidden /> {productsIntro.cta}
                    </span>
                  </span>
                </WhatsAppButton>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
