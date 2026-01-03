import { useEffect, useRef } from "react";
import "./VecnaHero.css";
import normalBg from "../assets/normal.jpg";
import vecnaBg from "../assets/vecna.jpg";

const VecnaHero = () => {
  const heroRef = useRef(null);
  const maskRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const mask = maskRef.current;

    const move = (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      mask.style.setProperty("--x", `${x}px`);
      mask.style.setProperty("--y", `${y}px`);
      mask.style.opacity = 1;
    };

    const leave = () => {
      mask.style.opacity = 0;
    };

    hero.addEventListener("mousemove", move);
    hero.addEventListener("mouseleave", leave);

    return () => {
      hero.removeEventListener("mousemove", move);
      hero.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="vecna-hero"
      style={{ backgroundImage: `url(${normalBg})` }}
    >
      {/* Vecna Reveal Layer */}
      <div
        ref={maskRef}
        className="vecna-mask"
        style={{ backgroundImage: `url(${vecnaBg})` }}
      ></div>

      {/* Text */}
      <div className="content">
        <h1>STRANGER THINGS</h1>
        <p>The darkness is watching you…</p>
      </div>
    </section>
  );
};

export default VecnaHero;
