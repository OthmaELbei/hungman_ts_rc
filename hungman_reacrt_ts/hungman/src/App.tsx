
import { useState } from "react"
import words from "./wordList.json"

function App() {
  const [wordToguess,setWordToguess] = useState(
    ()=>
      {
        return words[Math.floor(Math.random() * words.length)];
      }
  );
  const [gussedLetters,setGuessdLetter]=useState<string[]>([]);
  console.log(wordToguess);
  return (
    <>
    <h1>H1</h1>
    </>
  )
}

export default App
