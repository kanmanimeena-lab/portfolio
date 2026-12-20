import './App.css';
import Navbar from "./components/navbar";
import Topics from "./components/topics";
import Techstack from './components/techstack';
import { BrowserRouter, Routes, Route, } from "react-router-dom";
import Login from "./components/login";
import Blog from "./components/blog";
import Signup from "./components/signup"
import {Provider} from "react-redux"
import {store} from "./components/store" 

function Home() {
  return (
    <>
    
      <Topics />
      <Techstack />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        
       
    <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        
        <Route path="/blog" element={
          <Provider store = {store} >
          <Blog />
        </Provider>
        }/>
        <Route path = "/signup" element ={<Signup />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;