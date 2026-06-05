"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Stars, Grid } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { useScroll } from "framer-motion";

function Scene() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const materialRef = useRef<any>(null);
  const groupRef = useRef<THREE.Group>(null);
  const directionalLightRef = useRef<THREE.DirectionalLight>(null);
  const pointLightRef = useRef<THREE.PointLight>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gridRef = useRef<any>(null);

  const { scrollYProgress } = useScroll();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setScrollProgress(latest);
    });
  }, [scrollYProgress]);

  useFrame(({ clock, camera, pointer }) => {
    const time = clock.elapsedTime;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 2, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 2, 0.05);
    camera.lookAt(0, 0, 0);

    if (groupRef.current) {
      // Rotation based on scroll
      groupRef.current.rotation.y = scrollProgress * Math.PI;
      groupRef.current.rotation.z = Math.sin(scrollProgress * Math.PI) * 0.2;
      
      // Subtle float/parallax that stays "in position"
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.5 + (scrollProgress * 2);
      groupRef.current.position.z = Math.cos(time * 0.3) * 0.2;
    }

    if (directionalLightRef.current && pointLightRef.current) {
      const color1 = new THREE.Color("#00f0ff").lerp(new THREE.Color("#ff007f"), scrollProgress);
      const color2 = new THREE.Color("#8a2be2").lerp(new THREE.Color("#00f0ff"), scrollProgress);
      directionalLightRef.current.color = color1;
      pointLightRef.current.color = color2;

      // Nebula movement
      directionalLightRef.current.position.x = Math.sin(time * 0.5) * 10;
      directionalLightRef.current.position.z = Math.cos(time * 0.3) * 10;
      
      pointLightRef.current.position.y = Math.cos(time * 0.4) * 10;
      pointLightRef.current.position.x = Math.sin(time * 0.6) * 10;
    }

    if (materialRef.current) {
      // @ts-ignore - Distort material properties
      materialRef.current.distort = 0.4 + Math.sin(time) * 0.2 + scrollProgress * 0.5;
      // @ts-ignore
      materialRef.current.speed = 2 + scrollProgress * 5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight ref={directionalLightRef} position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
      <pointLight ref={pointLightRef} position={[-10, -10, -10]} intensity={1} color="#8a2be2" />

      <Grid
        ref={gridRef}
        position={[0, -4, 0]}
        args={[100, 100]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#8a2be2"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#00f0ff"
        fadeDistance={50}
        fadeStrength={2}
        infiniteGrid
      />

      <group ref={groupRef}>
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1, 64, 64]} scale={1.5}>
            <MeshDistortMaterial
              ref={materialRef}
              color="#020202"
              emissive="#00f0ff"
              emissiveIntensity={0.15}
              roughness={0.05}
              metalness={0.9}
              distort={0.4}
              speed={2}
              wireframe={false}
              clearcoat={1}
              clearcoatRoughness={0.1}
              reflectivity={1}
            />
          </Sphere>
        </Float>
      </group>

      <Stars 
        radius={100} 
        depth={50} 
        count={5000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={1} 
      />
      
      <fog attach="fog" args={["#000000", 5, 20]} />
    </>
  );
}

export default function GlobalCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none">
      {/* Deep Black Background with Glows */}
      <div className="absolute inset-0 bg-[#000000] mix-blend-normal">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#00f0ff] opacity-[0.08] blur-[150px] animate-pulse" />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#8a2be2] opacity-[0.08] blur-[150px] animate-pulse"
          style={{ animationDelay: "3s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-80" />
      </div>

      {/* 3D Canvas — desktop only for performance */}
      {!isMobile && (
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 45 }}>
          <Scene />
        </Canvas>
      )}
    </div>
  );
}
