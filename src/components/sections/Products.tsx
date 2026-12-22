import { SectionTitle } from "@/components/ui/SectionTitle";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { installCta, products, productsIntro } from "@/content/drywall";

/** Produtos da loja lado a lado + chamada para orçamento de instalação. */
export function Products() {
  return (
    <section className="section" id="produtos">
      <div className="container">
        <SectionTitle title={productsIntro.title} subtitle={productsIntro.subtitle} />
        <ul className="products">
          {products.map((product) => (
            <li key={product.name}>
              <WhatsAppButton
                location="produtos"
                message={product.whatsappMessage}
                variant="link"
                className="product-link"
              >
                <img
                  src={`/images/produtos/${product.name}.webp`}
                  alt={product.alt}
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                />
                <strong>{product.title}</strong>
              </WhatsAppButton>
            </li>
          ))}
        </ul>

        <div className="install-cta">
          <div>
            <h3>{installCta.title}</h3>
            <p className="muted">{installCta.text}</p>
          </div>
          <WhatsAppButton location="instalacao" message={installCta.whatsappMessage}>
            {installCta.button}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
