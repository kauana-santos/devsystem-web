import { useAuth } from '../Context/AuthContext'
import { Navigate } from 'react-router-dom';

export default function RouterLogic({children}) {

    const {logado} = useAuth();

    if(!logado){
        return <Navigate to ="/" replace/> 
    }

   return children
}
