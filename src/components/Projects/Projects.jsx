import React, { useEffect, useRef } from 'react';
import Card from '../Card/Card';
import './Projects.css';
import ai from '../../assets/ai_assistent.png'
import calc from '../../assets/calculator.png'
import chat from '../../assets/chatbot.png'
import shoes from '../../assets/shoes.png'
import demo from '../../assets/demo.png'
import port from '../../assets/sprofile.png'
import ride from '../../assets/rideintellix.png'
import spro from '../../assets/portfolio.png'
import jzar from '../../assets/jobzaar.png'
import ecom from '../../assets/e-comerce.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function Projects() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;

    const handleWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        slider.scrollLeft += e.deltaY;
      }
    };
    slider.addEventListener('wheel', handleWheel);
    return () => slider.removeEventListener('wheel', handleWheel);
  }, []);




  useGSAP(()=>{
    gsap.from("#para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#para",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
      })

      gsap.from(".slider",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".slider",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
      })

    })

  return (
    <div id="projects">
      <h1 id="para"> 2+ YEARS EXPERIENCED IN PROJECTS</h1>
      <div className="slider" ref={sliderRef}>
        <Card title="VIRTUAL AI ASSISTANT" image={ai}/>
        <Card title="FUNCTIONAL CALCULATOR" image={calc}/>
        <Card title="AI CHATBOT" image={chat}/>
        <Card title="SHOSE SHOP WEBSITE" image={shoes}/>
        <Card title="VIDEO BOOK APK+WEB APP" image={demo}/>
        <Card title="PERSONAL PORTFOLIO" image={port}/>
        <Card title="VEHICLE RENTAL PALTFORM" image={ride}/>
        <Card title="PAROT OS INTERFACE PORTFOLIO" image={spro}/>
        <Card title="JOB PORTEL WEBSITE" image={jzar}/>
        <Card title="E-COMMERCE WEBSITE" image={ecom}/>
      </div>
    </div>
  );
}

export default Projects;
