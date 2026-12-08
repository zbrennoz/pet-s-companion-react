import Card from '../../components/card/Card';
import './ListaProdutos.css';

export default function ListaProdutos() {
    return (
        <main>
            <section className="prod_banner" aria-label="Bolo de chocolate" />
            <section className="container prod_container">
                <div className="box_h2">
                    <h1>Nossos Bolos</h1>
                    <span>Nos Gâteaux</span>
                    <hr />
                </div><div className="prod_cards">
                    <Card
                        imagem="http://localhost:3000/images/products/le_grand_chocolat.png"
                        nome="Le Grand Chocolat"
                        descricao="Mousse de chocolate belga 70%, praliné de avelãs e biscuit de cacau."
                        precoPorKg={185}
                    />
                </div>
            </section>
        </main>
    );
}