import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './component/Home';
import About from './component/About';
// import 'bootstrap/dist/css/bootstrap.min.css';

import Gallary from './component/Gallary';
import './login-reg/Candidate.css'

// import './AboutUs.css';
// import './home.css'
import './gallary.css'
import Corporate from './component/Corporate.jsx';

import All from './component/All.jsx';
import RegisterPage from './login-reg/RegisterPage.jsx';
// import './Register.css'
import './corpo.css'
// import './Login.css'
import Wedding from './component/Wedding.jsx'
import LoginForm from './login-reg/LoginForm.jsx';

// import Dashboard from './component/Dashboard.jsx';
import Dashboard12 from './component/Dashboard12.jsx';

import { Server } from 'lucide-react';
import AdminLogin from './login-reg/Admin.jsx';
import RegisterAdmin from './login-reg/RegisterAdmin.jsx';
import Dashboard from './Dashboard.jsx';
import ResetPassword from './login-reg/ResetPassword.jsx';
import ForgotPassword from './login-reg/ForgotPassword.jsx';
import PrivateRoute from './component/PrivateRoute.jsx';



function App() {



  return (
    <div className='first'>


      <Routes>
        <Route path='/EventCandidate' element={<RegisterPage />} />
        <Route path='/' element={<LoginForm />} />
        <Route path='/admin' element={<AdminLogin />}></Route>
        <Route path='/dashboard1' element={<Dashboard12 />}></Route>
        <Route element={<PrivateRoute />}>
          <Route path='/Home' element={<Home />} />
          <Route path='/About' element={<About />} />
          <Route path='/gallary' element={<Gallary />} />
          <Route path='/Corporate' element={<Corporate />} />
          <Route path='/all' element={<All />} />
          <Route path='/wedding' element={<Wedding />} />
          <Route path='/server' element={<Server />} />

          <Route path='/registerad' element={<RegisterAdmin />}></Route>
          <Route path='/db' element={<Dashboard />}></Route>
          <Route path='/res' element={<ResetPassword />}></Route>
          <Route path='/for' element={<ForgotPassword />}></Route>
          
            
        


        </Route>
      </Routes>


      {/* <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/About' element={<About/>}></Route>
        <Route path='/Gallary' element={<Gallary/>}></Route>

      </Routes>

      <Routes>
            <Route path='/Corporate' element={<Corporate />}>
            </Route>
            
            <Route path='/wedding' element={<Wedding />}>
            </Route>
            
            <Route path='/All' element={<All />}>
            </Route>
            
            
            <Route path='/login' element={<LoginForm />}>
            </Route>

            
            <Route path='/EventCandidate' element={<EventCandidate />}>
            </Route>
            
            <Route path='/registerPage' element={<RegisterPage />}>
            </Route>
      </Routes> */}
    </div>
  );
}

export default App;
