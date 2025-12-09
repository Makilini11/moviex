import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
// import MoviesGrid from "./components/MoviesGrid"; // make sure spelling is correct
import { lazy, Suspense } from "react";

const MoviesGrid = lazy(() =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(import("./components/MovieGrid")); // make sure filename is exactly MoviesGrid.js
    }, 2000); // 2 seconds delay
  })
);

function App() {
  return (
    <div className="App">
      <div className="container">
        <Header />
        <Suspense fallback={<div className="loader">Loading movies...</div>}>
          <MoviesGrid />
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}

export default App;