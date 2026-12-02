
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Scene from "../three/Scene";

function PersistentReactor() {
  const explosionRef = useRef({ value: 0.04 });

  useEffect(() => {
    // Gentle continuous breathing animation
    const animation = gsap.to(explosionRef.current, {
      value: 0.12,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      animation.kill();
    };
  }, []);

  return (
    <div className="persistent-reactor">
      <Scene
        explosionRef={explosionRef}
        interactive={false}
      />
    </div>
  );
}

export default PersistentReactor;
