import Header from "../../components/Header/Header";
import Banner from "../../components/Banner/Banner.jsx";
import Cards from "../../components/Cards/Cards.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import Titulo from "../../components/Titulo/Titulo.jsx";
import Button from "../../components/Button/Button.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import {useEffect, useState} from "react";

export default function Home() {
    const [livros, setLivros] = useState([]);
    const [busca, setBusca] = useState("");

    async function buscarLivros() {
        let resposta = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livro");
        resposta = await resposta.json();

        setLivros(resposta.livros);
    }

    useEffect(() => {
        buscarLivros();
    }, []);


    const livrosFiltrados = livros.filter((livro) =>
        livro.titulo.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <>
            <Header titulo="BOOKPLUS" />
            <Banner />

            <div className="container mt-5">


                <div className="d-flex justify-content-between align-items-center">


                    <input
                        type="text"
                        placeholder="Buscar livros..."
                        className="form-control w-25"
                        onChange={(e) => setBusca(e.target.value)}
                    />


                    <Titulo
                        subtitulo="NOVIDADES"
                        titulo="Destaques da Semana"
                    />
                </div>

                <div className="row mt-4">

                    {busca !== "" &&
                        livrosFiltrados.map((livro) => (
                            <div className="col-6 col-md-4 col-lg-3 mb-4" key={livro.id}>
                                <Cards
                                    titulo={livro.titulo}
                                    descricao={livro.autor}
                                    imagem={livro.imagem}
                                />
                            </div>
                        ))
                    }

                </div>

                <Button texto="Ver catálogo completo" tipo="completo"/>
            </div>

            <Footer />
        </>
    );
}