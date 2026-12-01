"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export default function Residential3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf7f4ec);
    scene.fog = new THREE.Fog(0xf7f4ec, 32, 85);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(18, 14, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.5, 0);
    controls.enableDamping = true;
    controls.minDistance = 12;
    controls.maxDistance = 45;
    controls.maxPolarAngle = Math.PI / 2.05;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb7c7aa, 0.9));

    const sun = new THREE.DirectionalLight(0xffffff, 1.1);
    sun.position.set(15, 20, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    scene.add(sun);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 120),
      new THREE.MeshStandardMaterial({ color: 0xdce8d3 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const drive = new THREE.Mesh(
      new THREE.PlaneGeometry(4, 18),
      new THREE.MeshStandardMaterial({ color: 0xc9c2b6 })
    );
    drive.rotation.x = -Math.PI / 2;
    drive.position.set(0, 0.01, 10.5);
    scene.add(drive);

    function box(
      width: number,
      height: number,
      depth: number,
      material: THREE.Material,
      x: number,
      y: number,
      z: number
    ) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        material
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      return mesh;
    }

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf7f4ec });
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x1b4d3e });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x444851 });
    const doorMat = new THREE.MeshStandardMaterial({ color: 0xb87333 });
    const winMat = new THREE.MeshStandardMaterial({
      color: 0xc8a951,
      transparent: true,
      opacity: 0.75,
    });
    const slabMat = new THREE.MeshStandardMaterial({ color: 0xe7e0d2 });

    box(12.6, 0.3, 10.2, plinthMat, 0, 0.15, 0);
    box(12.2, 0.15, 9.8, slabMat, 0, 0.375, 0);

    const wallHeight = 3;
    const wallThickness = 0.2;
    const wallY = 0.45 + wallHeight / 2;

    box(12.2, wallHeight, wallThickness, wallMat, 0, wallY, -4.8);
    box(12.2, wallHeight, wallThickness, wallMat, 0, wallY, 4.8);
    box(wallThickness, wallHeight, 9.8, wallMat, -6, wallY, 0);
    box(wallThickness, wallHeight, 9.8, wallMat, 6, wallY, 0);

    box(12.6, 0.2, 1.8, slabMat, 0, 0.35, 5.8);
    [-3.5, 3.5].forEach((x) => box(0.25, 2.8, 0.25, wallMat, x, 1.75, 5.8));
    box(12.8, 0.2, 2, roofMat, 0, 3.2, 5.8);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-6.6, 0);
    roofShape.lineTo(0, 2.2);
    roofShape.lineTo(6.6, 0);
    roofShape.closePath();

    const roof = new THREE.Mesh(
      new THREE.ExtrudeGeometry(roofShape, {
        depth: 11.8,
        bevelEnabled: false,
      }),
      roofMat
    );
    roof.rotation.x = Math.PI / 2;
    roof.position.set(0, 3.45, 5.9);
    roof.castShadow = true;
    roof.receiveShadow = true;
    scene.add(roof);

    box(1.1, 2.2, 0.1, doorMat, 0, 1.55, 4.85);

    function windowPane(
      width: number,
      height: number,
      x: number,
      y: number,
      z: number,
      rotationY = 0
    ) {
      const pane = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, 0.08),
        winMat
      );
      pane.position.set(x, y, z);
      pane.rotation.y = rotationY;
      scene.add(pane);
    }

    windowPane(1.2, 1, -4.2, 2, 4.85);
    windowPane(1.2, 1, 4.2, 2, 4.85);
    windowPane(1, 1, -6.05, 2, -2, Math.PI / 2);
    windowPane(1, 1, -6.05, 2, 1.8, Math.PI / 2);
    windowPane(1, 1, 6.05, 2, -2, Math.PI / 2);
    windowPane(1, 1, 6.05, 2, 1.8, Math.PI / 2);
    windowPane(1, 0.8, -3.5, 2, -4.85);
    windowPane(1, 0.8, 0, 2, -4.85);
    windowPane(1, 0.8, 3.5, 2, -4.85);

    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.9, 0.9, 2.2, 24),
      new THREE.MeshStandardMaterial({ color: 0x1b4d3e })
    );
    tank.position.set(8, 1.1, -2.5);
    tank.castShadow = true;
    scene.add(tank);

    function tree(x: number, z: number, scale = 1) {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15 * scale, 0.2 * scale, 1.4 * scale, 8),
        new THREE.MeshStandardMaterial({ color: 0x7a4b2a })
      );
      trunk.position.set(x, 0.7 * scale, z);
      trunk.castShadow = true;
      scene.add(trunk);

      const crown = new THREE.Mesh(
        new THREE.SphereGeometry(0.9 * scale, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x3f7d3a })
      );
      crown.position.set(x, 1.8 * scale, z);
      crown.castShadow = true;
      scene.add(crown);
    }

    tree(-9, -4, 1.1);
    tree(9, 5, 0.9);
    tree(-8, 6, 0.8);

    const bushMat = new THREE.MeshStandardMaterial({ color: 0x4f8a3f });
    [
      [-7, 2],
      [7, 3],
      [-6, -6],
      [6, -6],
    ].forEach(([x, z]) => {
      const bush = new THREE.Mesh(
        new THREE.SphereGeometry(0.6, 10, 10),
        bushMat
      );
      bush.position.set(x, 0.45, z);
      scene.add(bush);
    });

    const labelTextures: THREE.Texture[] = [];

    function addLabel(text: string, x: number, y: number, z: number) {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "rgba(247,244,236,0.92)";
      ctx.fillRect(0, 0, 512, 128);
      ctx.strokeStyle = "#C8A951";
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 0, 512, 128);
      ctx.fillStyle = "#1B4D3E";
      ctx.font = "bold 42px Arial";
      ctx.textAlign = "center";
      ctx.fillText(text, 256, 78);

      const texture = new THREE.CanvasTexture(canvas);
      labelTextures.push(texture);

      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: texture, transparent: true })
      );
      sprite.position.set(x, y, z);
      sprite.scale.set(4, 1, 1);
      scene.add(sprite);
    }

    addLabel("Front Verandah", 0, 4.5, 6.2);
    addLabel("Water Tank", 8, 2.8, -2.5);

    const resize = () => {
      const width = mount.clientWidth || 800;
      const height = mount.clientHeight || 520;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    resize();

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(resize)
        : null;
    observer?.observe(mount);

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      controls.dispose();

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
        if (object instanceof THREE.Sprite) {
          object.material.dispose();
        }
      });

      labelTextures.forEach((texture) => texture.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#F7F4EC] sm:h-[520px]">
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-xs rounded-xl bg-ink-950/85 p-4 text-xs leading-relaxed text-slate-200 backdrop-blur">
        <p className="font-bold text-white">
          4-Bedroom Bungalow — Conceptual 3D
        </p>
        <p className="mt-1 text-slate-400">
          Drag to rotate · Scroll to zoom · Right-drag to pan
        </p>
        <p className="mt-1 font-semibold text-accent-400">
          Concept only · not for construction or approval.
        </p>
      </div>
      <div
        ref={mountRef}
        className="h-full w-full"
        role="img"
        aria-label="Interactive 3D massing model of a conceptual four-bedroom bungalow"
      />
      <p className="pointer-events-none absolute bottom-3 right-4 z-10 text-[11px] text-slate-500">
        Conceptual massing study · final drawings by registered professionals
        required.
      </p>
    </div>
  );
}
