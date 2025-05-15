import '@/App.scss';
import Footer from '@/components/Footer/Footer.tsx';
import Header from '@/components/Header/Header.tsx';

const App = () => {
  return (
    <div className="app">
      <header className="header">
        <Header />
      </header>
      <nav className="nav"></nav>
      <div className="content"></div>
      <footer className="footer">
        <Footer />
      </footer>
    </div>
  );
};

export default App;

