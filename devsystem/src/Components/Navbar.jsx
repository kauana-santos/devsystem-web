import { Link } from "react-router-dom";
import "../Styles/Navbar.scss"
import { useAuth } from "../Context/AuthContext";

export default function Navbar() {
 const {logado, setLogado} = useAuth()

  function sair(){
    //removce a autentivcacao
    sessionStorage.removeItem("logado")

    console.log("Status de autenticação:", logado)

    //Atualiza o estado de autenticação
    setLogado(false)

    //redireciona para o login
    window.location.replace('/')
  }
  
  return (
    <nav>
        <section className="container">
            {!logado && (
              <>
                <Link to="/">Login</Link>
              </>
            )}
            
            <Link to="/sobre">Sobre</Link>
            {logado &&(
              <>
                <button className="btn-sair" onClick={sair}>Sair</button>
              </>
            )}

        </section>
    </nav>
  )
}
