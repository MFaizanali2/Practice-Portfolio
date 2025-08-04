import React from "react";
import "./Home.css";
import Man from "../../assets/man.png";
import { Typewriter } from "react-simple-typewriter";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";


const Home = () => {
   useGSAP(()=>{
    let tl1 = gsap.timeline()
    tl1.from(".line-01", {
      y: 80,
      duration: 0.7,
      opacity: 0
    })
     tl1.from(".line-02", {
      y: 80,
      duration: 0.7,
      opacity: 0
    })
     tl1.from(".line-03", {
      y: 80,
      duration: 0.7,
      opacity: 0
    })
    tl1.from(".right-home img", {
      x: 200,
      duration: 0.5,
      opacity: 0
    })
  })
  return (
    <div id="home">
      <div className="left-home">
        <div className="homedetail">
          <div className="line-01">I'M</div>
          <div className="line-02">MR FAIZI</div>
          <div className="line-03">
            <span>
              <Typewriter
                words={["WEB DEVELOPER", "SOFTWARE DEVELOPER", "GRAPHIC DESIGNER"]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </div>
          <button>HIRE ME</button>
        </div>
      </div>
      <div className="right-home">
        <img src={Man} alt="Mr Faizi" />
      </div>
    </div>
  );
};

export default Home;
