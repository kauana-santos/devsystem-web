import { useAuth } from '../Context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';

export default function RouterLogic() {

    const {logado} = useAuth();

    if(!logado){
        return <Navigate to ="/" replace/> 
    }

    //exibe as rotas filhas dentro da rta pai
   return <Outlet/>
}
