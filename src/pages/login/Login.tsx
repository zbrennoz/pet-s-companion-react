import './Login.css'

export default function Login() {
    return (
        <main className="login_container">
            {/* Lado esquerdo: boas-vindas */}
            <section className="login_boasvindas">
                <a href="index.html" className="voltar" aria-label="Voltar">
                    ←
                </a>
                {/* Pata decorativa (topo direito) */}
                <div className="pata_direita">
                    <img src="../img/t 2.png" alt="" />
                </div>
                <div className="texto_boasvindas">
                    <h1>Seja bem-vindo ao Pet´s Companion!</h1>
                    <p>Crie uma conta para iniciar ou entre com uma conta existente.</p>
                </div>
                {/* Pata decorativa (canto inferior esquerdo) */}
                <div className="pata_esquerda">
                    <img src="../img/t 1.png" alt="" />
                </div>
            </section>
            {/* Lado direito: formulário */}
            <section className="login_formulario">
                <h2>Login</h2>
                <form className='form-login' action="" method="post">
                    <input
                        type="text"
                        name="usuario"
                        placeholder="Nome de usuário ou e-mail"
                        required
                    />
                    <input type="password" name="senha" placeholder="Senha" required />
                    <button type="submit">Entrar</button>
                </form>
            </section>
        </main>

    )
}