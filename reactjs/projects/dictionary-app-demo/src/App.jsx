import React,{useState} from "react";
import axios from "axios";
import { FaAudioDescription } from "react-icons/fa";
function App() {
  // create state variable for word and meanings
  const[data,setData]=useState("");
  const [word, setWord] = useState("");
  const [meanings, setMeanings] = useState([]);

  // create a function for get meaning
  const getMeaning = (data) => {
    setMeanings(data.meanings);
    
  }
  // create a function to fetch data from api
  const fetchData = async () => {
    const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    const response = await axios.get(apiUrl);
    setMeanings(response.data[0].meanings);
    getMeaning(response.data[0]);
    setData(response.data[0]);
  };

  // create a function to play audio
  function playAudio()
  {
   
    let audio = new Audio(data.phonetics[0].audio);
    audio.play();

  }

  return (
    <div className="App p-5 mt-15 bg-gray-300 mx-auto rounded-lg shadow-lg max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">Live dictionary App</h1>
      <div className="search-engine">
      <p>Type a word and press enter to search</p>
      <input type="text" placeholder="Search for a word..." className="border border-white p-2 rounded-lg w-100 bg-white mt-2" onChange={(e) => setWord(e.target.value)} />
      <button type="button" onClick={fetchData} className="bg-blue-500 text-white p-2 rounded-lg ml-2">Search</button>
      </div>
      {/* audio display here */}
     
        <div className="audio mb-4 mt-4">
          <button type="button" onClick={() => {playAudio()}} className="bg-green-500 text-white p-2 rounded-lg flex items-center">
            <FaAudioDescription className="mr-2 inline-flex" /> Play Pronunciation
          </button>
        </div>
    
      <div className="meanings mt-5">
        <h2>Meanings will appear here</h2>
        {meanings.map((meaning, index) => (
          <div key={index} className="mb-4">
            <h3 className="text-xl font-semibold">{meaning.partOfSpeech}</h3>
            <ul className="list-disc list-inside">
              {meaning.definitions.map((definition, defIndex) => (
                <li key={defIndex}>{definition.definition}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
     
    </div>
  );
}

export default App;