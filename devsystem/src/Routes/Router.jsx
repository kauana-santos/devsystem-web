
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import {Login, Sobre, HomeLogada, Pessoas} from "../Pages"
import { useAuth } from "../Context/AuthContext";
import {Navbar, RouterLogic} from "../Components"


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

        <Route element={<RouterLogic/>}>
          <Route path="/homeLogado" element={<HomeLogada/>} />
          <Route path="/pessoas" element={<Pessoas/>} />
        </Route>

        {/* Redireciona rotas inexistentes para pagina inicial */}
        <Route path="*" element={<Navigate to="/homeLogado" replace/>}/>
      </Routes>
    </BrowserRouter>
  );
}
