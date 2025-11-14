// src/App.jsx
import Login from './components/login';
import PrivateData from './components/PrivateData';

import './App.css'; // Mantenha ou remova, conforme sua necessidade de CSS

function App() {
  return (
    <div className="App">
      <h1>Implementação JWT</h1>
      <Login />
      <PrivateData />
    </div>
  );
}

export default App;