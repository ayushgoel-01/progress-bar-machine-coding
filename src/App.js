import { useState, useEffect } from 'react';
import './App.css';

const ProgressBar = ({ progress }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() =>{
    setTimeout(() => {
      setAnimatedProgress(progress);
    },100);
  },[progress]);

  return (
    <div className='outer'>
      <div className='inner' 
      style={{
        transform: `translateX(${animatedProgress-100}%)`,
        color: progress >= 5 ? "white" : "black"
        }}
        role='progressbar'
        aria-valuenow={progress}
        aria-valuemin="0"
        aria-valuemax="100"
        >
        {progress}%
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="App">
      <h1>Progress Bar</h1>

      <ProgressBar progress={5} />
      <ProgressBar progress={25} />
      <ProgressBar progress={45} />
      <ProgressBar progress={70} />
      <ProgressBar progress={100} />

    </div>
  );
}

export default App;
