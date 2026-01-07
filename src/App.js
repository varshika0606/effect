// import logo from './logo.svg';
import { useState } from 'react';
import './App.css';
import News from './components/News'
// import TimerApp from './components/TimerApp';

function App() {
      const [category,setCategory] = useState("general");

  return (
    <div className="App">
      {/* <TimerApp/> */}
      <h1>News Application</h1>
      <button onClick={() => setCategory("general")}>General</button>
      <button onClick={() => setCategory("technology")}>Technology</button>
      <button onClick={() => setCategory("sports")}>Sports</button>
       
       {/* Passing the category to news */}
       <News category={category} />
       
    </div>
  );
}

export default App;
