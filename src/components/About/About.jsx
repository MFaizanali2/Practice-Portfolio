import React from "react";
import "./About.css";
import Card from "../Card/Card";
import mern from '../../assets/mern.png'
import Java from '../../assets/java.png'
import Dsa from '../../assets/dsa.png'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger)

const About = () => {
  useGSAP(()=>{
    gsap.from('.circle',{
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger:{
        trigger: ".circle",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
    gsap.from('.line',{
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger:{
        trigger: ".line",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
    gsap.from('.about-detail h1',{
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger:{
        trigger: ".about-detail h1",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
    gsap.from('.about-detail li',{
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger:{
        trigger: ".about-detail li",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
    gsap.from('.right-about',{
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger:{
        trigger: ".right-about",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
  })
  return (
    <div id="about">
      <div className="left-about">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>

        <div className="about-detail">
          <div className="Personal-info">
            <h1>PERSONAL INFO</h1>
            <ul>
              <li>
                <span>NAME</span> : MR FAIZI
              </li>

              <li>
                <span>AGE</span> : 21
              </li>

              <li>
                <span>GENDER</span> : MALE
              </li>
              <li>
                <span>LANGUAGE KNOWN</span> : URDU, ENGLISH
              </li>
            </ul>
          </div>
          <div className="education">
            <h1>EDUCATION</h1>
            <ul>
              <li>
                <span>DEGREE</span> : BACHELORS
              </li>

              <li>
                <span>BRANCH</span> : COMPUTER SCIENCE
              </li>

              <li>
                <span>CGPA</span> : 8.9
              </li>
            </ul>
          </div>
          <div className="skills">
            <h1>SKILLS</h1>
            <ul>
              <li>
                MERN STACK DEVELOPER
              </li>

              <li>
                DSA
              </li>

              <li>
                JAVA
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="right-about">
        <Card title="MERN STACK WEB DEVELOPER" image={mern}/>
        <Card title="JAVA" image={Java}/>
        <Card title="DSA" image={Dsa}/>
      </div>
    </div>
  );
};

export default About;
