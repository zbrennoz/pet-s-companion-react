import './Home.css'

export default function Home() {
    return (
        <main>
            <h1>Página inicial Pet's Companion</h1>
            <section className="home_banner">
                <div className="home_container banner_container">
                    <div className="box_texto_banner">
                        <h2>
                            Cuidado premium, carinho infinito e tudo o que seu pet ama em um só
                            lugar.
                        </h2>
                        <div className="box_beneficios">
                            <div>
                                <h3>Entrega rápida</h3>
                                <p>Receba em casa com agilidade.</p>
                            </div>
                            <div>
                                <h3>Qualidade premium</h3>
                                <p>Produtos selecionados.</p>
                            </div>
                            <div>
                                <h3>Cosméticos orgânicos</h3>
                                <p>Fórmulas suaves para o pet.</p>
                            </div>
                            <div>
                                <h3>4,9 / 5,0</h3>
                                <p>Avaliação dos clientes.</p>
                            </div>
                        </div>
                    </div>
                    <div className="box_img_banner">
                        <img src="../img/banho2.0.png" alt="atendentes com cachorro" />
                        <img src="../img/screen 67.png" alt="gato no banho e tosa" />
                    </div>
                </div>
            </section>
            <section className="home_container home_produtos">
                <h2>Produtos Selecionados para o Bem-Estar do Seu Pet</h2>
                <div className="container_produtos">
                    <div className="card_produto">
                        <img src="../img/ração.png" alt="ração premium" />
                        <span className="estrelas">★★★★★</span>
                        <h3>Combo Divertido: Conto Tranquilo &amp; Brilho</h3>
                        <p>Brinquedos e cuidados para deixar o seu pet feliz.</p>
                        <small className="preco_antigo">R$ 79,90</small>
                        <span className="preco">R$ 64,50</span>
                        <a href="">Comprar</a>
                    </div>
                    <div className="card_produto">
                        <img src="../img/shampoo.png" alt="shampoo e condicionador" />
                        <span className="estrelas">★★★★★</span>
                        <h3>Combo Divertido: Conto Tranquilo &amp; Brilho</h3>
                        <p>Brinquedos e cuidados para deixar o seu pet feliz.</p>
                        <small className="preco_antigo">R$ 79,90</small>
                        <span className="preco">R$ 64,50</span>
                        <a href="">Comprar</a>
                    </div>
                    <div className="card_produto">
                        <img src="../img/brinquedos.png" alt="brinquedos para pets" />
                        <span className="estrelas">★★★★★</span>
                        <h3>Combo Divertido: Conto Tranquilo &amp; Brilho</h3>
                        <p>Brinquedos e cuidados para deixar o seu pet feliz.</p>
                        <small className="preco_antigo">R$ 79,90</small>
                        <span className="preco">R$ 64,50</span>
                        <a href="">Comprar</a>
                    </div>
                </div>
                <a href="produtos.html" className="link_todos">
                    Ver todos os produtos
                </a>
            </section>
        </main>

    )
}