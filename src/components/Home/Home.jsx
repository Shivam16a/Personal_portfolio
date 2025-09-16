import React, { useEffect, useRef } from 'react';
import "./Home.css"
import single from "../../assets/single.png"
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Home = () => {

  useGSAP(()=>{
    let tl1 = gsap.timeline();
    tl1.from(".line1",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line2",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line3",{
      y:80,
      duration:1,
      opacity:0
    })

    gsap.from(".righthome img",{
      x:200,
      duration:1,
      opacity:0
    })
  })

   const typedElement = useRef(null);
  const typedInstance = useRef(null);

  useEffect(() => {
    // eslint-disable-next-line no-undef
    typedInstance.current = new Typed(typedElement.current, {
      strings: [
        "WEB DEVELOPER",
        "SOFTWARE DEVELOPER",
        "FRONTEND DEVELOPER",
        "BACKEND DEVELOPER",
        "FULLSTACK DEVELOPER",
        "MERN STACK DEVELOPER"
      ],
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 1000,
      loop: true,
      cursorChar: '_',
      showCursor: true,
    });

    return () => {
      typedInstance.current.destroy();
    };
  }, []);


  return <>
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">SHIVAM KUMAR</div>
          <div className="line3">
            <span ref={typedElement}></span>
          </div>
          <button>HIRE ME</button>
        </div>
      </div>
      <div className="righthome">
        <img src={single} alt="" />
      </div>
    </div>
  </>
}

export default Home