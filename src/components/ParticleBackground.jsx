import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticleBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    // Initialize the tsparticles engine
    initParticlesEngine(async (engine) => {
      // using the slim version keeps your website fast and lightweight
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const options = {
    // This makes the canvas sit fixed behind your entire website
    fullScreen: {
      enable: true,
      zIndex: -1,
    },
    background: {
      color: {
        value: "#0B0914", // Your website's dark background color
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: "push", // Adds more particles when you click
        },
        onHover: {
          enable: true,
          mode: "grab", // Lines will connect to your mouse when hovering
        },
        resize: true,
      },
      modes: {
        push: {
          quantity: 3,
        },
        grab: {
          distance: 150,
          links: {
            opacity: 0.5,
          },
        },
      },
    },
    particles: {
      color: {
        value: "#ec4899", // Pink dots
      },
      links: {
        color: "#a855f7", // Purple connecting lines
        distance: 150,
        enable: true,
        opacity: 0.3,
        width: 1,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce", // Particles bounce off the edges of the screen
        },
        random: true,
        speed: 1.2, // Nice and slow floating effect
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 70, // Number of particles on screen
      },
      opacity: {
        value: 0.6,
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  };

  if (init) {
    return <Particles id="tsparticles" options={options} />;
  }

  return null;
}
