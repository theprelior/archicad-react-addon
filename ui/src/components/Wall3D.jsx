// src/components/Wall3D.jsx
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function Wall3D({ width = 4000, height = 3000, thickness = 200 }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);

    const camera = new THREE.PerspectiveCamera(
      75,
      mount.clientWidth / mount.clientHeight,
      0.1,
      10000
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    mount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 0.8);
    pointLight.position.set(2000, 2000, 2000);
    scene.add(pointLight);

    const geometry = new THREE.BoxGeometry(width, height, thickness);
    const texture = new THREE.TextureLoader().load(
      'https://threejsfundamentals.org/threejs/resources/images/wall.jpg'
    );
    const material = new THREE.MeshLambertMaterial({ map: texture });
    const wall = new THREE.Mesh(geometry, material);
    scene.add(wall);

    camera.position.z = 5000;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 2000;
    controls.maxDistance = 10000;

    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      mount.removeChild(renderer.domElement);
    };
  }, [width, height, thickness]);

  return <div ref={mountRef} style={{ width: '100%', height: '400px', marginTop: '15px' }} />;
}
