'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import './Boomparis.css';

gsap.registerPlugin(CustomEase);

export default function Boomparis() {
  const counterRef = useRef<HTMLSpanElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const animOutRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animInRef = useRef<HTMLDivElement>(null);
  const headerSpansRef = useRef<(HTMLSpanElement | null)[]>([]);
  const coordinateSpansRef = useRef<(HTMLSpanElement | null)[]>([]);
  const headerHighlightRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const customEase = CustomEase.create('custom', '.87,0,.13,1');

    gsap.set(videoContainerRef.current, {
      scale: 0,
      rotation: -20,
      filter: 'blur(40px)',
    });
    // Coordinate spans: override CSS translateY(100%) → slide from X sides
    gsap.set(coordinateSpansRef.current[0], { y: '0%', x: '-80px', opacity: 0 });
    gsap.set(coordinateSpansRef.current[1], { y: '0%', x: '80px', opacity: 0 });
    // Header spans: start skewed for kinetic typography entry
    gsap.set(headerSpansRef.current.filter(Boolean), { skewX: 15 });
    gsap.set(headerHighlightRef.current, { opacity: 0 });
    const tl = gsap.timeline();

    // Stage 1: thin bar appears on left
    tl.to(heroRef.current, {
      clipPath: 'polygon(0% 45%, 25% 45%, 25% 55%, 0% 55%)',
      duration: 1.5,
      ease: customEase,
      delay: 1,
    });

    // Stage 2: bar extends across + counter/bar animate
    tl.to(
      heroRef.current,
      {
        clipPath: 'polygon(0% 45%, 100% 45%, 100% 55%, 0% 55%)',
        duration: 2,
        ease: customEase,
        onStart: () => {
          gsap.to(progressBarRef.current, {
            width: '100vw',
            duration: 2,
            ease: customEase,
          });
          gsap.to(counterRef.current, {
            innerHTML: 200,
            duration: 2,
            ease: customEase,
            snap: { innerHTML: 1 },
          });
        },
      },
      '+=0.5'
    );

    // Stage 3: full screen reveal — trigger post-reveal on start
    tl.to(heroRef.current, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 1,
      ease: customEase,
      onStart: () => {
        // Video: blur clears as it scales in — materializing effect
        gsap.to(videoContainerRef.current, {
          scale: 1,
          rotation: 0,
          filter: 'blur(0px)',
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 1.6,
          ease: customEase,
        });

        gsap.to(progressBarRef.current, {
          opacity: 0,
          duration: 0.3,
        });

        // Logo: overshoot ease when landing; chars exit with rotation + back.in
        gsap.to(logoRef.current, {
          left: '0%',
          transform: 'translateX(0%)',
          duration: 1.25,
          ease: 'back.out(1.4)',
          onStart: () => {
            gsap.to(animOutRefs.current, {
              y: '200%',
              rotation: -12,
              duration: 0.7,
              stagger: -0.05,
              ease: 'back.in(1.5)',
            });
            // "." bounces when it lands
            gsap.to(animInRef.current, {
              x: '-1000%',
              duration: 1.1,
              ease: 'elastic.out(1, 0.65)',
              delay: 0.15,
            });
          },
        });
      },
    });

    // Header text: slide up + de-skew (kinetic typography)
    tl.to(
      headerSpansRef.current.filter(Boolean),
      {
        y: '0%',
        skewX: 0,
        duration: 1,
        stagger: 0.1,
        ease: customEase,
      },
      '-=0.25'
    );
    tl.to(headerHighlightRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' }, '-=0.4');

    // Coordinates: drift in from opposite sides + fade
    tl.to(
      coordinateSpansRef.current[0],
      { x: 0, opacity: 1, duration: 0.9, ease: customEase },
      '-=0.6'
    );
    tl.to(
      coordinateSpansRef.current[1],
      { x: 0, opacity: 1, duration: 0.9, ease: customEase },
      '<0.15'
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="app">
      <div className="hero" ref={heroRef}>
        <div className="progress-bar" ref={progressBarRef}>
          <p>accelerating</p>
          <p>
            <span ref={counterRef}>0</span> km/h
          </p>
        </div>

        <div className="video-container" ref={videoContainerRef}>
          <video autoPlay loop muted playsInline>
            <source src="/new.mp4" type="video/mp4" />
          </video>
        </div>

        <nav>
          <p>&#9679;</p>
          <p>&#9679;</p>
        </nav>

        <footer>
          <p>models</p>
          <p>racing</p>
          <p>heritage</p>
          <p>contact</p>
        </footer>

        <div className="header">
          <h1>
            <span ref={(el) => { headerSpansRef.current[0] = el; }}>
              DRIVEN BY
            </span>
          </h1>
          <h1>
            <span ref={(el) => { headerSpansRef.current[1] = el; }}>
              PURE PASSION
            </span>
          </h1>
          <h1 className="header-highlight" ref={headerHighlightRef}>
            <span ref={(el) => { headerSpansRef.current[2] = el; }}>
              SINCE 1947
            </span>
          </h1>

          <div className="text-container">
            <div className="sliding-text">
              HEAR THE PRANCING HORSE
            </div>
          </div>
        </div>

        <div className="coordinates">
          <p>
            <span ref={(el) => { coordinateSpansRef.current[0] = el; }}>
              44.5228° N
            </span>
          </p>
          <p>
            <span ref={(el) => { coordinateSpansRef.current[1] = el; }}>
              10.8660° E
            </span>
          </p>
        </div>
      </div>

      <div className="logo" ref={logoRef}>
        <div className="char">
          <h1>F</h1>
        </div>
        <div
          className="char anim-out"
          ref={(el) => { animOutRefs.current[0] = el; }}
        >
          <h1>e</h1>
        </div>
        <div
          className="char anim-out"
          ref={(el) => { animOutRefs.current[1] = el; }}
        >
          <h1>r</h1>
        </div>
        <div
          className="char anim-out"
          ref={(el) => { animOutRefs.current[2] = el; }}
        >
          <h1>r</h1>
        </div>
        <div
          className="char anim-out"
          ref={(el) => { animOutRefs.current[3] = el; }}
        >
          <h1>a</h1>
        </div>
        <div
          className="char anim-out"
          ref={(el) => { animOutRefs.current[4] = el; }}
        >
          <h1>r</h1>
        </div>
        <div
          className="char anim-out"
          ref={(el) => { animOutRefs.current[5] = el; }}
        >
          <h1>i</h1>
        </div>
        <div className="char anim-in" ref={animInRef}>
          <h1>.</h1>
        </div>
      </div>
    </div>
  );
}
