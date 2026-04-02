import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './features/auth/Login'
import Register from './features/auth/Register'
import RegularEmployee from './features/regular_employee/RegularEmployee';
import { PageNavigation } from './common/utils/PageNavigation';
import ManagerDash from './features/manager_employee/ManagerDash';
import SeniorManagerDash from './features/senior_manager_employee/SeniorManagerDash';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path={PageNavigation.LOGIN} element={<Login />} />
        <Route path={PageNavigation.REGISTER} element={<Register />} />
        <Route path={PageNavigation.REGULAR_EMPLOYEE} element={<RegularEmployee />} />
        <Route path={PageNavigation.MANAGER} element={<ManagerDash />} />
        <Route path={PageNavigation.SENIOR_MANAGER} element={<SeniorManagerDash />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
