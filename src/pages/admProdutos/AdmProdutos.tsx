import { useEffect, useState, type FormEvent } from 'react'
import './AdmProdutos.css'
import type { Produto, ProdutoRequest } from '../../types/Produto'
import produtoService from '../../services/produtoServices'
import type { Categoria } from '../../types/Categoria';





function AdmProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [formulario, setFormulario] = useState<ProdutoRequest>(formulario)
    const [arquivo, setArquivo] = useState<File | null>(null);
    const [editandoId, setEditandoId] = useState<number | null>(null);
    const [excluindo, setExcluindo] = useState<Produto | null>(null);
    const [alterandoAtivo, setAlterandoAtivo] = useState<Produto | null>(null);
    const [atualizandoAtivo, setAtualizandoAtivo] = useState(false);
    const [erroAtivo, setErroAtivo] = useState("");
    const [mensagemAtivo, setMensagemAtivo] = useState("");
    const [erro, setErro] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [salvando, setSalvando] = useState(false);

    useEffect(() => {
        if (!sessionStorage.getItem('token')) return;
        Promise.all([produtoService.listar(), categoriaService.listar()])
            .then(([lista, categoriasAPI]) => {
                setProdutos(lista);
                setCategorias(categoriasAPI);
            })
            .catch(() => setErro("Não foi possível carregar os dados."))
    }, [])

    function alterarCategoria(id: number) {
        setFormulario((atual: { categoriaIds: number[]; }) => ({
            ...atual,
            categoriaIds: atual.categoriaIds.includes(id)
                ? atual.categoriaIds.filter((valor: number) => valor !== id) 
                : [...atual.categoriaIds, id]
        }))
    }

    function limparFormulario() {
        setFormulario(formulario);
        setArquivo(null);
        setEditandoId(null)
        const campoArquivo = document.getElementById('img') as HTMLInputElement | null
        if (campoArquivo) campoArquivo.value = '';
    }

    async function salvar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();
        setErro('');
        setMensagem('');

        if (formulario.categoriaIds.length === 0) {
            setErro("Selecione ao menos um categoria.")
            return;
        }
        setSalvando(true);

        try {
            const dados = {
                ...formulario, nome: formulario.nome.trim(),
                descricaoCurta: formulario.descricaoCurta.trim(),
                descricaoLonga: formulario.descricaoLonga.trim(),
                imagem: formulario.imagem.trim()
            };

            if (editandoId === null) {
                if (!arquivo) {
                    setErro("Selecione uma imagem para cadastrar o produto");
                    return;
                }
                const novo = await produtoService.cadastrar(dados, arquivo);
                setProdutos(anteriores => [...anteriores, novo]);
                setMensagem('Produto Cadastrado!');
            }
            limparFormulario();
        } catch {
            setErro("Não foi possível salvar o produto!")
        } finally {
            setSalvando(false);
        }
    }

    async function excluir() {
        if (!excluindo) return;
        try {
            await produtoService.excluir(excluindo.id);
            setProdutos(anteriores => anteriores.filter(item => item.id !== excluindo.id))
            if (editandoId === excluindo.id) limparFormulario();
            setMensagem("Produto excluído.");
            setErro('')
        } catch {
            setErro("Não foi possível exluir o produto");
        } finally {
            setExcluindo(null);
        }
    }

    async function confirmarAlteracaoAtivo() {
        if(!alterandoAtivo || atualizandoAtivo) return;
        const {id, ...dados} = alterandoAtivo;
        setAtualizandoAtivo(true);
        setErroAtivo("");
        setMensagemAtivo("");
        try{
            const atualizado = await produtoService.atualizar   (id, {...dados, ativo: !dados.ativo})
            setProdutos(anteriores => anteriores.map(item => item.id === id ? atualizado : item))
            setMensagemAtivo(`Produto ${atualizado.ativo ? 'ativado' : 'inativado'}.`)
        }catch{
            setErroAtivo("Não foi possível alterar o status do produto.")
        }finally{
            setAtualizandoAtivo(false);
            setAlterandoAtivo(null);
        }
    }

    return (
        <main className='main-admProdutos'>
            <h1 className="titulo_oculto">Página de cadastro de produtos</h1>
            <section className="cadastro_container">
                {/* CAMINHO DE NAVEGAÇÃO */}
                <nav className="cadastro_caminho">
                    <a href="">Início</a> /<a href="">Administração</a> /<span>Cadastro</span>
                </nav>
                <div className="cadastro_card">
                    <div className="cadastro_cabecalho">
                        <h2>Cadastrar Novo Produto</h2>
                    </div>
                    <form className="cadastro_form" action="" method="post">
                        {/* COLUNA DA IMAGEM */}
                        <div className="coluna_imagem">
                            <span className="rotulo">Imagem do Produto</span>
                            <label htmlFor="imagem" className="caixa_imagem">
                                <img
                                    id="previa"
                                    src="../img/Main Product Photo.png"
                                    alt="Prévia da imagem do produto"
                                    hidden
                                />
                                <svg
                                    id="icone_camera"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 640 640"
                                >
                                    <path d="M213.1 128.8L202.7 160L128 160C92.7 160 64 188.7 64 224L64 480C64 515.3 92.7 544 128 544L512 544C547.3 544 576 515.3 576 480L576 224C576 188.7 547.3 160 512 160L437.3 160L426.9 128.8C420.4 109.2 402.1 96 381.4 96L258.6 96C237.9 96 219.6 109.2 213.2 128.8zM320 256C373 256 416 299 416 352C416 405 373 448 320 448C267 448 224 405 224 352C224 299 267 256 320 256z" />
                                </svg>
                            </label>
                            <input
                                type="file"
                                id="imagem"
                                name="imagem"
                                accept="image/*"
                                hidden
                            />
                            <label htmlFor="imagem" className="texto_imagem">
                                Adicionar imagem
                            </label>
                        </div>
                        {/* COLUNA DOS CAMPOS */}
                        <div className="coluna_campos">
                            <div className="campo">
                                <label htmlFor="nome">Nome do Produto</label>
                                <input
                                    type="text"
                                    id="nome"
                                    name="nome"
                                    placeholder="Ração Natural..."
                                    required
                                />
                            </div>
                            <div className="campo">
                                <label htmlFor="preco">Preço (R$)</label>
                                <input
                                    type="number"
                                    id="preco"
                                    name="preco"
                                    placeholder="0,00"
                                    step="0.01"
                                    min={0}
                                    required
                                />
                            </div>
                            <div className="campo">
                                <label htmlFor="categoria">Categoria</label>
                                <select id="categoria" name="categoria" size={3}>
                                    <option value="alimentos" selected>
                                        Alimentos
                                    </option>
                                    <option value="brinquedos">Brinquedos</option>
                                    <option value="camas">Camas</option>
                                </select>
                            </div>
                            <div className="campo">
                                <label htmlFor="descricao">Descrição Detalhada</label>
                                <textarea
                                    id="descricao"
                                    name="descricao"
                                    rows={8}
                                    placeholder="Ingredientes selecionados: ...
Alta digestibilidade: ...
Rico em Ômega 3 e 6: ...
Sem corantes: ..."
                                    defaultValue={""}
                                />
                            </div>
                            <div className="avaliacao">
                                <span className="estrelas">★★★★★</span>
                                <div className="avaliacao_linha">
                                    <label htmlFor="avaliacao">
                                        Atribuir Avaliação Média (Opcional)
                                    </label>
                                    <input
                                        type="number"
                                        id="avaliacao"
                                        name="avaliacao"
                                        placeholder='1'
                                        min={1}
                                        max={5}
                                    />
                                </div>
                            </div>
                            <button type="submit" className="botao_salvar">
                                salvar cadastro
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                    <path d="M128 128L128 512L512 512L512 237.3L402.7 128L128 128zM96 128C96 110.3 110.3 96 128 96L402.7 96C411.2 96 419.3 99.4 425.3 105.4L534.6 214.7C540.6 220.7 544 228.8 544 237.3L544 512C544 529.7 529.7 544 512 544L128 544C110.3 544 96 529.7 96 512L96 128zM192 128L192 224L384 224L384 128L192 128zM320 288C364.2 288 400 323.8 400 368C400 412.2 364.2 448 320 448C275.8 448 240 412.2 240 368C240 323.8 275.8 288 320 288zM320 320C293.5 320 272 341.5 272 368C272 394.5 293.5 416 320 416C346.5 416 368 394.5 368 368C368 341.5 346.5 320 320 320z" />
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </main>

    )
}

export default AdmProdutos