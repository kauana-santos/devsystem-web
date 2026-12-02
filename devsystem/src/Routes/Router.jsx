
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Login from "../Pages/Login";
import Sobre from "../Pages/Sobre";
import Navbar from "../Components/Navbar";
import HomeLogada from "../Pages/HomeLogada";
import Pessoas from "../Pages/Pessoas";
import { useAuth } from "../Context/AuthContext";
import RouterLogic from "../Components/RouterLogic";

export default function Router() {
  const {logado} = useAuth

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
        path="/"
        element={
          logado
          ? <Navigate to="/homeLogado" />
          : <Login/> 
        } 
        
      />

        <Route path="/sobre" element={<Sobre />} />

        <Route
          path="/homeLogado"
          element={ 
            <RouterLogic>
              <HomeLogada/>
            </RouterLogic>
          }
        />

        <Route path="pessoas" element={
            <RouterLogic>
              <Pessoas/>
            </RouterLogic>
          }/>

        {/* Redireciona rotas inexistentes para pagina inicial */}
        <Route path="*" element={<Navigate to="/homeLogado" replace/>}/>
      </Routes>
    </BrowserRouter>
  );
}
