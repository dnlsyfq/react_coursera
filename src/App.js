// import logo from './logo.svg';
import './App.css';
import React from 'react';
import BannerImage from './components/BannerImage';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* <img src={logo} className="App-logo" alt="logo" /> */}
       <BannerImage /> 
        <div>
          <h1>Welcome to My PhotoJournal</h1>
        </div>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
