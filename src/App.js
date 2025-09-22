
import imagen1 from '../src/Img/rick-morty.png'
import { useState } from 'react';
import Characters from './components/Characters';
import './App.css';
 
function App() {
  const [characters, setCharacters] = useState(null);
  const reqApi =async () => {
    const api = await fetch("https://rickandmortyapi.com/api/character")
    console.log(api)
    const characterApi = await api.json();
    console.log(characterApi);
    console.log(characters);
    setCharacters(characterApi.results);
    console.log(characters);
    // console.log("Clicking");
  }
  return (
    <div className="App">
     <header className='App-header'>
      <h1 className='title'>Rick and Morty</h1>

      { characters ? (
      <Characters characters={characters}/>
      ):(
      <>
      <img src={imagen1} alt='no image' className='img-home'/>
<button onClick={reqApi} className='btn-search'>
  Buscar personajes 
</button>
</>)
}
     </header>
    </div>
  );
}

export default App;