import './App.css';
import Counter from './components/Counter';
import Header from './components/Header';
import Input from './components/Input';
import Login from './components/Login';
import Timer from './components/Timer';
import Listener from './components/Listener';
import Split from './components/Split';
import LayoutComponent from './components/LayoutComponent';
import AbortController from './components/AbortController'; // importa il componente

import React, { useState } from 'react';

export default function App() {
  const [productId, setProductId] = useState<number>(1); // stato per productId

  return (
    <>
      <Header />
      <Counter />
      <Timer />
      <Input />
      <Login />
      <Split />
      <LayoutComponent />
      <Listener />
      
      <main>
        <p>Benvenuti! Qui costruiremo la nostra app.</p>

        {/* Input per modificare dinamicamente il productId */}
        <label>
          Seleziona ID prodotto: 
          <input
            type="number"
            min={1}
            value={productId}
            onChange={(e) => setProductId(Number(e.target.value))}
          />
        </label>

        {/* Richiama il componente AbortController passando productId */}
        <AbortController productId={productId.toString()} />

      </main>
    </>
  );
}
