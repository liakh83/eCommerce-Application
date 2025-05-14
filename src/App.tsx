import './App.scss';
import LoginPage from '@pages/LoginPage';

const App = () => {
  return (
    <div className="app">
      <header className="header"></header>
      <nav className="nav"></nav>
      <div className="content">
        <LoginPage />
      </div>
      <footer className="footer"></footer>
    </div>
  );
};

export default App;
