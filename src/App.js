import React from 'react';
import Navbar from './components/Navbar';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import './App.css';
import Home from './components/pages/Home';
import Discussions from './components/pages/Discussions';
import TakeAction from './components/pages/TakeAction';
import Events from './components/pages/Events';
import JoinUs from './components/pages/JoinUs';

function App() {
  return (
    <>
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/discussions' element={<Discussions />} />
        <Route path='/take-action' element={<TakeAction />} />
        <Route path='/events' element={<Events />} />
        <Route path='/join-us' element={<JoinUs />} /> 
      </Routes>
    </Router>
    </>
  );
}

export default App;
