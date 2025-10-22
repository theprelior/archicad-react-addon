// src/components/Wall3D.jsx
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three'; // Three.js core library for 3D rendering
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'; // Enables mouse-controlled orbit navigation

/**
 * Wall3D Component
 * ----------------
 * Renders a 3D wall preview using Three.js based on provided dimensions.
 *
 * Props:
 *  - width:     wall length in millimeters (default: 4000)
 *  - height:    wall height in millimeters (default: 3000)
 *  - thickness: wall depth in millimeters (default: 200)
 */
export default function Wall3D({ width = 4000, height = 3000, thickness = 200 }) {
  // Reference to the DOM element where the 3D renderer will be mounted
  const mountRef = useRef(null);

  useEffect(() => {
    // -------------------- SCENE INITIALIZATION --------------------
    const mount = mountRef.current; // Container div reference
    const scene = new THREE.Scene(); // Create a new 3D scene
    scene.background = new THREE.Color(0xf0f0f0); // Set neutral light-gray background color

    // -------------------- CAMERA SETUP --------------------
    // PerspectiveCamera(fov, aspectRatio, nearClipping, farClipping)
    const camera = new THREE.PerspectiveCamera(
      75,                                   // Field of view (in degrees)
      mount.clientWidth / mount.clientHeight, // Aspect ratio based on container
      0.1,                                  // Near clipping plane
      10000                                 // Far clipping plane
    );

    // -------------------- RENDERER CONFIGURATION --------------------
    const renderer = new THREE.WebGLRenderer({ antialias: true }); // Smooth edges enabled
    renderer.setSize(mount.clientWidth, mount.clientHeight);       // Match renderer size to container
    renderer.setPixelRatio(window.devicePixelRatio);               // Optimize for high-DPI displays
    renderer.shadowMap.enabled = true;                             // Enable soft shadows
    mount.appendChild(renderer.domElement);                        // Append renderer canvas to DOM

    // -------------------- LIGHTING --------------------
    // AmbientLight: provides base illumination without shadows
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // PointLight: adds direct light with falloff; simulates sunlight
    const pointLight = new THREE.PointLight(0xffffff, 0.8);
    pointLight.position.set(2000, 2000, 2000);
    scene.add(pointLight);

    // -------------------- WALL GEOMETRY AND MATERIAL --------------------
    // BoxGeometry: creates a cuboid representing the wall
    const geometry = new THREE.BoxGeometry(width, height, thickness);

    // TextureLoader: loads a sample wall texture (image hosted online)
    const texture = new THREE.TextureLoader().load(
      'https://threejsfundamentals.org/threejs/resources/images/wall.jpg'
    );

    // MeshLambertMaterial: reacts to lighting; ideal for matte surfaces
    const material = new THREE.MeshLambertMaterial({ map: texture });

    // Combine geometry and material into a mesh (the visible wall object)
    const wall = new THREE.Mesh(geometry, material);
    scene.add(wall);

    // -------------------- CAMERA POSITION & CONTROLS --------------------
    camera.position.z = 5000; // Move camera away from object to view it fully

    // OrbitControls: allows camera rotation, zooming, and panning with mouse
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;  // Smooth movement animation
    controls.minDistance = 2000;    // Prevent zooming in too close
    controls.maxDistance = 10000;   // Prevent zooming out too far

    // -------------------- ANIMATION LOOP --------------------
    const animate = () => {
      requestAnimationFrame(animate); // Schedule next frame render
      controls.update();              // Update camera controls smoothly
      renderer.render(scene, camera); // Render scene with current camera view
    };
    animate(); // Start animation loop

    // -------------------- CLEANUP --------------------
    // Remove renderer when component unmounts or dependencies change
    return () => {
      mount.removeChild(renderer.domElement);
    };

  // Re-run setup when any wall dimension changes
  }, [width, height, thickness]);

  // -------------------- COMPONENT RENDER --------------------
  // The div container where Three.js will mount the WebGL canvas
  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '400px', marginTop: '15px' }}
    />
  );
}
