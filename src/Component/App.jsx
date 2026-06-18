import React from 'react';
import HeroSection from './HeroSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <HeroSection 
        title={<>Coffee is <br /> a language <br /> in itself</>}
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus imperdiet sed id elementum."
        mainImg="/cup.png"
        
        card1Num="128"
        card1Img="/coffee1.jpg"
        card1Text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."

        card2Num="47K"
        card2Img="/coffee2.jpg"
        card2Text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        
      />
    
    </div>
  );
}

export default App;