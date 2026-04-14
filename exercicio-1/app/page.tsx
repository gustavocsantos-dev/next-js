"use client"

import Image from "next/image";


export default function Home() {
  return (
    <main className="main">
      <h1 className="title">Conheça a família Macbook.</h1>
      <p className="subtitle">Agora com novos modelos M3</p>
      <div className="products">
        <article className="product">
          <Image 
            src={"https://www.apple.com/v/mac/home/ca/images/overview/select/product_tile_mba_13_15__fx2g3qlubdym_large.png"} 
            width={354} 
            height={176} 
            alt="Macbook Air"
          />
          <h2 className="product-name">Macbook Air de 13 e 15 pol.</h2>
          <p className="product-cpu">Chip M2 ou M3</p>
          <p className="product-description">Superfinos e rápidos para trabalhar, jogar ou criar aonde quer que você vá.</p>
          <p className="product-price">A partir de R$ 916,58/mês ou  R$ 10.999*</p>
          <div className="btn-group">
            <a className="btn primary" href="#">Saiba Mais</a>
            <a className="btn outline" href="#">Comprar</a>
          </div>
        </article>
      </div>
      <div className="products">
        <article className="product">
          <Image 
            src={"https://www.apple.com/v/mac/home/ca/images/overview/select/product_tile_mbp_14_16__bkl8zusnkpw2_large.png"} 
            width={354} 
            height={176} 
            alt="Macbook Pro"
          />
          <h2 className="product-name">Macbook Pro de 14 e 16 pol.</h2>
          <p className="product-cpu">Chip M3, M3 Pro ou M3 Max</p>
          <p className="product-description">Os notebooks Mac mais avançados para fluxos de trabalho pesados.</p>
          <p className="product-price">A partir de R$ 1.541,58/mês ou  R$ 18.499*</p>
          <div className="btn-group">
            <a className="btn primary" href="#">Saiba Mais</a>
            <a className="btn outline" href="#">Comprar</a>
          </div>
        </article>
      </div>
    </main>
  );
}
