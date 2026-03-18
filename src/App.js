import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import AddProducts from './components/AddProducts';
import GetProductDetails from './components/GetProductDetails';
import Mpesa from './components/Mpesa';


function App() {
  
  return (
    <Router>
    <div className="App">
      <header className="App-header">
        <h1 className='text-primary'>Sokogarden Buy and Sell goods online</h1>
      </header>

      <nav>

        <Link to="/signup" className="btn btn-dark text-white m-3 btn-outline-info">Sign up</Link>
        <Link to="/signin" className="btn btn-dark text-white m-3 btn-outline-info">Sign in</Link>
        <Link to="/addproducts" className="btn btn-dark text-white m-3 btn-outline-info">Add Products</Link>
        <Link to="/" className="btn btn-dark text-white m-3 btn-outline-info">Get Product Details</Link>
        
        
      </nav>
      <Routes>
        
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/signin' element={<SignIn/>}/>
        <Route path='/addproducts' element={<AddProducts/>}/>
        <Route path='/' element={<GetProductDetails/>}/>
        <Route path='/mpesa' element={<Mpesa/>}/>

      </Routes>
    </div>
    </Router>
  );
}

export default App;
