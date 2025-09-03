import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import Payments from './components/Payments';
import Register from './components/Register';
import Accounts from './components/Accounts';
import Dashboard from './components/Dashboard';
import Search from './components/Search';
import Product from './components/Product';
import Login from './components/Login';
import Logout from './components/Logout';
import Feedback from './components/Feedback';
import SearchProducts from './components/SearchProducts';
import ResponsiveAppBar from './components/ResponsiveAppBar';
function App() {
  return (
    <div className="App">
        <h1>Welcome to Door Steps</h1>
      <ResponsiveAppBar/>
      <Home />
      <Payments />
      <Register />
      <Accounts />
      <Dashboard />
      <Search />
      <Product />
      <Login/>
      <Logout/>
      <Feedback/>
      <SearchProducts/>
      </div>
  );
}

export default App;
 