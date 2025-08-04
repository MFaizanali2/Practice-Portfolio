import React from 'react'
import './Project.css'
import Card from '../Card/Card'
import VA from '../../assets/va.png'
import FW from '../../assets/fw.png'
import CB from '../../assets/cb.png'
import TTI from '../../assets/tti.png'
import BR from '../../assets/br.png'
import ISE from '../../assets/ise.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger)

const Project = () => {
  useGSAP(()=>{
    gsap.from('.h1',{
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger:{
        trigger: ".h1",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"
      }
    })
    gsap.from('.slider',{
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger:{
        trigger: ".h1",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"
      }
    })
  })
  return (
    <div id='project'>
        <h1 className='h1'>2+ YEARS EXPERIENCED IN PROJECTS</h1>
        <div className="slider">
          <Card title="VIRTUAL ASSISTANT" image={VA}/>
          <Card title="AI POWERED FITNESS WEBSITE" image={FW}/>
          <Card title="AI CHATBOT" image={CB}/>
          <Card title="AI TEXT TO IMAGE" image={TTI}/>
          <Card title="AI BACKGROUND REMOVER" image={BR}/>
          <Card title="IMAGE SEARCH ENGINE" image={ISE}/>
        </div>
    </div>
  )
}

export default Project