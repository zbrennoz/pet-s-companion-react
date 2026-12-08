import './Produtos.css'

export default function Produtos() {
    return (
        <main>
            <section className="home_container pagina_produtos">
                <h1>Produtos e alimentos de alta qualidade.</h1>
                <div className="lista_produtos">
                    <div className="card_produto">
                        <img src="../img/ração.png" alt="ração natural super premium" />
                        <span className="estrelas">★★★★★</span>
                        <h3>Ração Natural Super Premium Chocolate 2,5kg</h3>
                        <p>Nutrição completa e balanceada para o seu melhor amigo.</p>
                        <small className="preco_antigo">R$ 169,90</small>
                        <span className="preco">R$ 149,90</span>
                        <a href="">Comprar</a>
                    </div>
                    <div className="card_produto">
                        <img src="../img/shampoo.png" alt="shampoo e condicionador" />
                        <span className="estrelas">★★★★★</span>
                        <h3>Kit Spa Duo: Shampoo &amp; Condicionador Hortelã</h3>
                        <p>Fórmula suave que limpa e deixa o pelo macio e brilhante.</p>
                        <small className="preco_antigo">R$ 99,90</small>
                        <span className="preco">R$ 89,90</span>
                        <a href="">Comprar</a>
                    </div>
                    <div className="card_produto">
                        <img src="../img/brinquedos.png" alt="brinquedos para pets" />
                        <span className="estrelas">★★★★★</span>
                        <h3>Combo Divertido: Conto Tranquilo &amp; Brilho</h3>
                        <p>Brinquedos resistentes para diversão todos os dias.</p>
                        <small className="preco_antigo">R$ 79,90</small>
                        <span className="preco">R$ 64,90</span>
                        <a href="">Comprar</a>
                    </div>
                    <div className="card_produto">
                        <img
                            src="../img/Biscoitos Petparadise na Cozinha.png"
                            alt="petiscos artesanais"
                        />
                        <span className="estrelas">★★★★★</span>
                        <h3>Petiscos Artesanais 500g</h3>
                        <p>Feitos com ingredientes naturais, sem corantes.</p>
                        <small className="preco_antigo">R$ 55,90</small>
                        <span className="preco">R$ 45,90</span>
                        <a href="">Comprar</a>
                    </div>
                    <div className="card_produto">
                        <img
                            src="../img/Gemini_Generated_Image_y659yby659yby659 1 (1).png"
                            alt="cama para pets"
                        />
                        <span className="estrelas">★★★★★</span>
                        <h3>Cama Pet Confort Premium para Cães e Gatos</h3>
                        <p>Tecido macio e fácil de limpar.</p>
                        <small className="preco_antigo">R$ 219,90</small>
                        <span className="preco">R$ 190,50</span>
                        <a href="">Comprar</a>
                    </div>
                    <div className="card_produto">
                        <img
                            src="../img/Gemini_Generated_Image_7btvkg7btvkg7btv 1 (1).png"
                            alt="comedouro duplo"
                        />
                        <span className="estrelas">★★★★★</span>
                        <h3>Comedouro Duplo com Suporte de Madeira</h3>
                        <p>Base firme e elegante, ideal para água e ração.</p>
                        <small className="preco_antigo">R$ 79,90</small>
                        <span className="preco">R$ 68,90</span>
                        <a href="">Comprar</a>
                    </div>
                </div>
            </section>
        </main>

    )
}