import { Link } from "react-router-dom";
import logo from "../../assets/img/Background+Shadow (1) copy.svg";
import './Header.css';

export default function Header() {
    return (
        <header className="home_cabecalho">
            <div className="home_container cabecalho_container">
                <img src={logo} alt="logo Pet's Companion" />
                <input type="search" className="busca" placeholder="Buscar produtos..." />
                <nav className="nav_cabecalho">
                    <a href="index.html">Início</a>
                    <a href="produtos.html">Produtos</a>
                    <a href="">Contato</a>
                </nav>
                <a href="" className="carrinho">
                    🛒
                </a>
            </div>
        </header>

    );
}