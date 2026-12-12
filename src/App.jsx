import "./App.css";
import { Routes, Route } from "react-router";
import Header from "./shared/Header";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {

  return (
    <>
      <Header />
      <Routes>
        {/* <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/todos" element={<TodosPage />} />
        <Route path="/about" element={<AboutPage />} /> */}
        <Route path="*" element={<NotFoundPage />} /> 
        
      </Routes>
    </>
  );
}

export default App;
