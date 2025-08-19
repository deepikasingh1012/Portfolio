import './App.css';
import Portfolio from './Portfolio';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <main className="pt-20"> {/* Prevents content hiding behind navbar */}
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}

export default App;
