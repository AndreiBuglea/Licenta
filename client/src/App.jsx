import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import Signup from './Signup'
import Login from './Login'
import Home from './Home'
import Doctor from './Doctor'
import Intro from './Intro'
import Creare_form from './Creare_form'
import {BrowserRouter, Routes, Route, useParams} from 'react-router-dom'
import See_questions from './See_questions'
import See_results from './See_results'
import UserDetails from './UserDetails'
import See_questions_full from './See_questions_full'
import Alegere_form from './Alegere_form'
import Complete_forms from './Complete_forms'
import Graphic from './Graphic'
import Home_doctors from './Home_doctors'
import EditQuestion from './Modificare_intrebare'
import Edit_Verificare from './Edit_Verificare'
import Utilizator from './Utilizator'
import User_forms from './User_forms'
import Rezultat from './Rezultat'
import Adaugare_intrebare from './Adaugare_intrebare'
import Average_Graph from './Average_Graph'
import CarpalTunnelSyndrome from './Informatii'
import Mesaj from './Mesaj'


function App() {
  const [loggedInEmail, setLoggedInEmail] = useState('');
  const { title } = useParams(); 

  const handleLogin = (email) => {
    setLoggedInEmail(email);
  };

  return (
   <BrowserRouter>
     <Routes>
        <Route path='/' element={<Intro />}></Route>

        <Route path='/homedoc/form/:email' element={<Creare_form />}></Route>

        <Route path='/homedoc/questions/:email' element={<See_questions />}></Route>

        <Route path="/homedoc/questions/:email/:title"  element={<See_questions_full title={title} />}></Route>

        <Route path='/homedoc/results/:mail' element={<See_results loggedInEmail={loggedInEmail} />}></Route>

        <Route path='/homedoc/complete/:email/:demail' element={<Complete_forms />}></Route>

        <Route path='/homedoc/user-details/:email/:title' element={<UserDetails />} />

        <Route path='/homedoc/user-details/:email/:title/graphics' element={<Graphic />} />


        <Route path='/register' element={<Signup />}></Route>

        <Route path='/login' element={<Login onLogin={handleLogin} />} ></Route>

        <Route path='/home/:title/:email' 
         element={<Home  />}
        ></Route>
        <Route path='/home/alegere/:email' 
         element={<Alegere_form />}
        ></Route>
        <Route path='/home/employees/:email' element={<Home_doctors />}></Route>

        <Route path='/homedoc/:email' element={<Doctor  />}></Route>

        <Route path='/homedoc/modificare/intrebare/:ID/:email' element={<EditQuestion  />}></Route>

        <Route path='/homedoc/modificare/verificare/:ID/:email' element={<Edit_Verificare   />}></Route>

        <Route path='/home/:email' element={<Utilizator   />}></Route>

        <Route path='/home/complete/:email' element={<User_forms />}></Route>

        <Route path='/home/rezultat/:email/:title' element={<Rezultat />} />

        <Route path='/homedoc/form/adaugare/:title/:email' element={<Adaugare_intrebare />}></Route>

        <Route path='/homedoc/average/:email/:title/graphics' element={<Average_Graph />} />

        <Route path='/home/informatii/:email' element={<CarpalTunnelSyndrome />}></Route>

        <Route path='/home/mesaj/:email' element={<Mesaj />}></Route>










     </Routes>
   </BrowserRouter>
  )
}

export default App
