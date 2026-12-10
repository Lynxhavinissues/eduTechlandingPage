import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function EngineeringScene() {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = container.current;
    if (!host) return;
    const tokens = getComputedStyle(document.documentElement);
    const color = (name: string) => {
      const probe = document.createElement("span");
      probe.style.color = tokens.getPropertyValue(name);
      document.body.append(probe);
      const resolved = getComputedStyle(probe).color;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const ctx = canvas.getContext("2d");
      probe.remove();
      if (!ctx) return new THREE.Color();
      ctx.fillStyle = resolved;
      ctx.fillRect(0, 0, 1, 1);
      const [r = 255, g = 255, b = 255] = ctx.getImageData(0, 0, 1, 1).data;
      return new THREE.Color(r / 255, g / 255, b / 255).convertSRGBToLinear();
    };
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      host.setAttribute("data-webgl", "unavailable");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute(
      "aria-label",
      "Rotating precision-engineered metallic lattice sculpture",
    );
    renderer.domElement.setAttribute("role", "img");
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.4, 10);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.AmbientLight(color("--scene-ambient"), 1.3));
    const key = new THREE.DirectionalLight(color("--scene-key"), 5);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(color("--scene-highlight"), 3);
    rim.position.set(-4, 2, -3);
    scene.add(rim);
    const bottom = new THREE.PointLight(color("--scene-key"), 20);
    bottom.position.set(3, -3, 2);
    scene.add(bottom);
    const sculpture = new THREE.Group();
    const metal = new THREE.MeshStandardMaterial({
      color: color("--scene-metal"),
      metalness: 0.84,
      roughness: 0.25,
    });
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: color("--scene-highlight"),
      transparent: true,
      opacity: 0.28,
    });
    const ringShape = new THREE.Shape();
    const outer = 1.12,
      inner = 0.91;
    ringShape.moveTo(-outer, -outer);
    ringShape.lineTo(outer, -outer);
    ringShape.lineTo(outer, outer);
    ringShape.lineTo(-outer, outer);
    ringShape.closePath();
    const hole = new THREE.Path();
    hole.moveTo(-inner, -inner);
    hole.lineTo(-inner, inner);
    hole.lineTo(inner, inner);
    hole.lineTo(inner, -inner);
    hole.closePath();
    ringShape.holes.push(hole);
    const geometry = new THREE.ExtrudeGeometry(ringShape, {
      depth: 0.085,
      bevelEnabled: true,
      bevelThickness: 0.024,
      bevelSize: 0.023,
      bevelSegments: 2,
      steps: 1,
    });
    geometry.center();
    const edges = new THREE.EdgesGeometry(geometry, 28);
    for (let i = 0; i < 25; i++) {
      const layer = new THREE.Group();
      layer.add(new THREE.Mesh(geometry, metal));
      layer.add(new THREE.LineSegments(edges, edgeMaterial));
      layer.rotation.x = Math.PI / 2;
      layer.rotation.z = (i - 12) * 0.049;
      layer.position.y = (i - 12) * 0.13;
      sculpture.add(layer);
    }
    sculpture.rotation.set(0.22, -0.48, -0.24);
    scene.add(sculpture);
    const orbitMaterial = new THREE.LineBasicMaterial({
      color: color("--scene-grid"),
      transparent: true,
      opacity: 0.28,
    });
    const orbitPoints = Array.from({ length: 129 }, (_, i) => {
      const angle = (i / 128) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(angle) * 2.5, -2.1, Math.sin(angle) * 2.5);
    });
    const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbit = new THREE.LineLoop(orbitGeometry, orbitMaterial);
    sculpture.add(orbit);
    const grid = new THREE.GridHelper(6, 12, color("--scene-grid"), color("--scene-grid"));
    grid.position.y = -2.15;
    grid.material.transparent = true;
    grid.material.opacity = 0.13;
    sculpture.add(grid);
    const resize = () => {
      const width = host.clientWidth,
        height = host.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      const mobile = width < 715;
      sculpture.position.set(mobile ? 0 : 2.95, mobile ? -2.25 : 0.05, 0);
      sculpture.scale.setScalar(mobile ? 0.4 : 0.87);
      camera.position.z = mobile ? 10.9 : 10;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointerX = 0,
      pointerY = 0,
      frame = 0;
    const move = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
    };
    host.addEventListener("pointermove", move);
    const start = performance.now();
    const animate = () => {
      if (!reduced) {
        const t = (performance.now() - start) / 1000;
        sculpture.rotation.y = -0.48 + t * 0.055 + pointerX * 0.12;
        sculpture.rotation.x = 0.22 + pointerY * 0.08;
      }
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", move);
      geometry.dispose();
      edges.dispose();
      metal.dispose();
      edgeMaterial.dispose();
      orbitGeometry.dispose();
      orbitMaterial.dispose();
      grid.geometry.dispose();
      grid.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div className="engineering-scene" ref={container} />;
}
