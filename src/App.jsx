import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import BooksUrdu from "./pages/BooksUrdu";
import SocialIcons from "./components/SocialIcons";
import Footer from "./components/Footer";


function App() {
  return (
    <Router>
      <SocialIcons />
      {/* <Header /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books-urdu" element={<BooksUrdu />} />

        {/* <Route path="/about" element={<About />} /> */}
        {/* Aur pages yahan add karo */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;






// import './App.css'
// import Header from './components/Header'

// function App() {

//   return (

//     <>
    
//     <Header />
    
//     </>
//   )
// }

// export default App
