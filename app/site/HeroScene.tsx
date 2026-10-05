"use client";

import { useEffect, useRef } from "react";
import colors from "../content/colors.json";

const { light: LIGHT, dark: DARK } = colors.scene;
const MAX_RIPPLES = 6;
const RIPPLE_LIFE = 8;

const RippleShader = {
  uniforms: {
    tDiffuse: { value: null },
    centers: { value: [] as unknown[] },
    times: { value: Array(MAX_RIPPLES).fill(0) },
    rippleOn: { value: Array(MAX_RIPPLES).fill(0) },
    aspect: { value: 1 },
  },
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    #define PI 3.14159265359
    #define MAX_RIPPLES ${MAX_RIPPLES}
    uniform sampler2D tDiffuse;
    uniform vec2 centers[MAX_RIPPLES];
    uniform float times[MAX_RIPPLES];
    uniform float rippleOn[MAX_RIPPLES];
    uniform float aspect;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv;
      vec2 wave = vec2(0.0);
      for (int i = 0; i < MAX_RIPPLES; i++) {
        if (rippleOn[i] > 0.0) {
          vec2 d = vec2((uv.x - centers[i].x) * aspect, uv.y - centers[i].y);
          float dist = length(d);
          float t = times[i] * 0.3;
          if (dist < t && dist > 0.0001) {
            float decay = 1.0 / (1.0 + 0.6 * dist * dist);
            float fade = pow(smoothstep(6.0, 4.0, times[i]), 2.0);
            float edge = 1.0 - smoothstep(0.05, 1.0, dist);
            float amp = 0.03 * sin(10.0 * (t - dist)) + 0.01 * sin(5.0 * (t - dist) + PI);
            wave += normalize(d) * amp * decay * edge * fade;
          }
        }
      }
      gl_FragColor = texture2D(tDiffuse, clamp(uv + wave, 0.0, 1.0));
    }
  `,
};

export function HeroScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    const section = el?.parentElement;
    if (!el || !section) return;
    let disposed = false;
    let cleanup = () => {};

    Promise.all([
      import("three"),
      import("three/addons/postprocessing/EffectComposer.js"),
      import("three/addons/postprocessing/RenderPass.js"),
      import("three/addons/postprocessing/UnrealBloomPass.js"),
      import("three/addons/postprocessing/ShaderPass.js"),
    ]).then(([THREE, { EffectComposer }, { RenderPass }, { UnrealBloomPass }, { ShaderPass }]) => {
      if (disposed) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
      camera.position.z = 5;

      const ambient = new THREE.AmbientLight(0xffffff, 0.25);
      scene.add(ambient);
      const key = new THREE.PointLight(0xffffff, 60, 0, 2);
      key.position.set(5, 5, 5);
      const warm = new THREE.PointLight(DARK.warmLight, 30, 0, 2);
      warm.position.set(-4, -3, 3);
      scene.add(key, warm);

      const sphere = new THREE.Group();
      scene.add(sphere);

      const coreGeo = new THREE.SphereGeometry(0.3, 32, 24);
      const coreMat = new THREE.MeshBasicMaterial({
        color: DARK.wireSoft,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      sphere.add(core);

      const scanGeo = new THREE.TorusGeometry(0.48, 0.009, 8, 96);
      const scanMat = new THREE.MeshBasicMaterial({
        color: DARK.nodes,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const scanRing = new THREE.Mesh(scanGeo, scanMat);
      scanRing.rotation.set(Math.PI / 2.8, Math.PI / 5, 0);
      sphere.add(scanRing);

      // A single geodesic shell with three clean orbital paths reads as an AI system,
      // without the visual noise of several overlapping wire spheres.
      const outerGeo = new THREE.IcosahedronGeometry(1.08, 2);
      const outerEdgesGeo = new THREE.EdgesGeometry(outerGeo, 1);
      const wireMat = new THREE.LineBasicMaterial({ color: DARK.wire, transparent: true, opacity: 0.46 });
      const primaryShell = new THREE.LineSegments(outerEdgesGeo, wireMat);
      primaryShell.rotation.set(0.08, -0.12, 0);
      sphere.add(primaryShell);

      const shieldGeo = new THREE.IcosahedronGeometry(1.14, 1);
      const shieldMat = new THREE.MeshBasicMaterial({
        color: DARK.wireSoft,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const shield = new THREE.Mesh(shieldGeo, shieldMat);
      shield.rotation.set(-0.16, 0.24, 0.1);
      sphere.add(shield);

      const orbitMat = new THREE.MeshBasicMaterial({ color: DARK.wireSoft, transparent: true, opacity: 0.2 });
      const orbitGeometry = new THREE.TorusGeometry(1.23, 0.004, 5, 128);
      const orbits = new THREE.Group();
      const orbitAngles = [
        [Math.PI / 2.45, 0.12, 0.2],
        [Math.PI / 2, Math.PI / 3.1, -0.32],
        [Math.PI / 3.2, -Math.PI / 3.5, 0.08],
      ];
      orbitAngles.forEach(([x, y, z]) => {
        const orbit = new THREE.Mesh(orbitGeometry, orbitMat);
        orbit.rotation.set(x, y, z);
        orbits.add(orbit);
      });
      sphere.add(orbits);

      const dotsGeo = new THREE.BufferGeometry();
      dotsGeo.setAttribute("position", outerGeo.getAttribute("position").clone());
      const dotsMat = new THREE.PointsMaterial({ color: DARK.nodes, size: 0.032, sizeAttenuation: true });
      sphere.add(new THREE.Points(dotsGeo, dotsMat));

      const STARS = 150;
      const starPos = new Float32Array(STARS * 3);
      const darkStars = new Float32Array(STARS * 3);
      const lightStars = new Float32Array(STARS * 3);
      const darkPalette = DARK.stars.map((hex) => new THREE.Color(hex));
      const lightPalette = LIGHT.stars.map((hex) => new THREE.Color(hex));
      // First palette entry is the accent (20% of stars), the rest share the remainder.
      const pick = (palette: InstanceType<typeof THREE.Color>[], r: number) => palette[r < 0.2 ? 0 : Math.min(palette.length - 1, 1 + Math.floor(((r - 0.2) / 0.8) * (palette.length - 1)))];
      for (let i = 0; i < STARS; i++) {
        starPos.set([(Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200], i * 3);
        const r = Math.random();
        const d = pick(darkPalette, r);
        const l = pick(lightPalette, r);
        darkStars.set([d.r, d.g, d.b], i * 3);
        lightStars.set([l.r, l.g, l.b], i * 3);
      }
      const starCol = darkStars.slice();
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
      starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
      const starMat = new THREE.PointsMaterial({ size: 0.075, vertexColors: true, sizeAttenuation: true, transparent: true, opacity: 0.7 });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      sphere.visible = false;

      const columns = 21;
      const rows = 13;
      const nodeCount = columns * rows;
      const basePositions = new Float32Array(nodeCount * 3);
      const nodePositions = new Float32Array(nodeCount * 3);
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const index = row * columns + column;
          basePositions.set([
            (column / (columns - 1) - 0.5) * 1.9,
            (row / (rows - 1) - 0.5) * 1.72,
            (Math.random() - 0.5) * 0.5,
          ], index * 3);
        }
      }

      const edges: [number, number][] = [];
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const index = row * columns + column;
          if (column < columns - 1) edges.push([index, index + 1]);
          if (row < rows - 1 && Math.random() > 0.12) edges.push([index, index + columns]);
          if (row < rows - 1 && column < columns - 1 && Math.random() > 0.48) edges.push([index, index + columns + 1]);
          if (row < rows - 1 && column > 0 && Math.random() > 0.58) edges.push([index, index + columns - 1]);
          if (row < rows - 2 && column < columns - 3 && Math.random() > 0.8) edges.push([index, index + columns * 2 + 3]);
          if (row < rows - 2 && column > 2 && Math.random() > 0.84) edges.push([index, index + columns * 2 - 3]);
        }
      }

      const networkGeometry = new THREE.BufferGeometry();
      networkGeometry.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3).setUsage(THREE.DynamicDrawUsage));
      const networkColors = new Float32Array(nodeCount * 3);
      const darkNetworkColors = new Float32Array(nodeCount * 3);
      const lightNetworkColors = new Float32Array(nodeCount * 3);
      for (let i = 0; i < nodeCount; i++) {
        const accentNode = i % 13 === 0;
        const darkColor = new THREE.Color(accentNode ? DARK.nodes : DARK.wireSoft);
        const lightColor = new THREE.Color(accentNode ? LIGHT.nodes : LIGHT.wire);
        darkNetworkColors.set([darkColor.r, darkColor.g, darkColor.b], i * 3);
        lightNetworkColors.set([lightColor.r, lightColor.g, lightColor.b], i * 3);
      }
      networkColors.set(darkNetworkColors);
      networkGeometry.setAttribute("color", new THREE.BufferAttribute(networkColors, 3));
      const networkMat = new THREE.PointsMaterial({ size: 0.07, vertexColors: true, sizeAttenuation: true, transparent: true, opacity: 0.88 });
      scene.add(new THREE.Points(networkGeometry, networkMat));

      const edgePositions = new Float32Array(edges.length * 6);
      const edgeGeometry = new THREE.BufferGeometry();
      edgeGeometry.setAttribute("position", new THREE.BufferAttribute(edgePositions, 3).setUsage(THREE.DynamicDrawUsage));
      const edgeMat = new THREE.LineBasicMaterial({ color: DARK.wireSoft, transparent: true, opacity: 0.27, depthWrite: false });
      scene.add(new THREE.LineSegments(edgeGeometry, edgeMat));

      const packetEdges = edges.filter((_, index) => index % 7 === 0);
      const packetPositions = new Float32Array(packetEdges.length * 3);
      const packetGeometry = new THREE.BufferGeometry();
      packetGeometry.setAttribute("position", new THREE.BufferAttribute(packetPositions, 3).setUsage(THREE.DynamicDrawUsage));
      const packetMat = new THREE.PointsMaterial({ color: DARK.nodes, size: 0.11, sizeAttenuation: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
      scene.add(new THREE.Points(packetGeometry, packetMat));

      let aspect = 1;
      const updateNetwork = (time: number) => {
        for (let i = 0; i < nodeCount; i++) {
          const offset = i * 3;
          nodePositions[offset] = basePositions[offset] * aspect * 4.65 + Math.sin(time * 0.42 + i * 0.7) * 0.055;
          nodePositions[offset + 1] = basePositions[offset + 1] * 5.15 + Math.cos(time * 0.36 + i * 0.53) * 0.06;
          nodePositions[offset + 2] = basePositions[offset + 2] + Math.sin(time * 0.28 + i * 0.31) * 0.06;
        }
        const nodeAttribute = networkGeometry.getAttribute("position") as InstanceType<typeof THREE.BufferAttribute>;
        nodeAttribute.needsUpdate = true;

        for (let i = 0; i < edges.length; i++) {
          const [from, to] = edges[i];
          for (let axis = 0; axis < 3; axis++) {
            edgePositions[i * 6 + axis] = nodePositions[from * 3 + axis];
            edgePositions[i * 6 + axis + 3] = nodePositions[to * 3 + axis];
          }
        }
        (edgeGeometry.getAttribute("position") as InstanceType<typeof THREE.BufferAttribute>).needsUpdate = true;

        for (let i = 0; i < packetEdges.length; i++) {
          const [from, to] = packetEdges[i];
          let progress = (time * 0.16 + i * 0.618) % 1;
          if (i % 2) progress = 1 - progress;
          for (let axis = 0; axis < 3; axis++) {
            const start = nodePositions[from * 3 + axis];
            const end = nodePositions[to * 3 + axis];
            packetPositions[i * 3 + axis] = start + (end - start) * progress;
          }
        }
        (packetGeometry.getAttribute("position") as InstanceType<typeof THREE.BufferAttribute>).needsUpdate = true;
      };

      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.72, 0.55, 0.12);
      composer.addPass(bloom);
      RippleShader.uniforms.centers.value = Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector2(0.5, 0.5));
      const ripple = new ShaderPass(RippleShader);
      composer.addPass(ripple);

      const applyTheme = () => {
        const dark = document.documentElement.getAttribute("data-theme") === "dark";
        renderer.setClearColor(dark ? DARK.background : "#ffffff", dark ? 1 : 0);
        bloom.enabled = dark;
        ambient.intensity = dark ? 0.48 : 1.35;
        key.intensity = dark ? 34 : 28;
        warm.intensity = dark ? 9 : 3;
        const palette = dark ? DARK : LIGHT;
        warm.color.set(palette.warmLight);
        wireMat.color.set(palette.wire);
        orbitMat.color.set(palette.wireSoft);
        shieldMat.color.set(palette.wireSoft);
        coreMat.color.set(palette.wireSoft);
        scanMat.color.set(palette.nodes);
        edgeMat.color.set(palette.wireSoft);
        packetMat.color.set(palette.nodes);
        dotsMat.color.set(palette.nodes);
        wireMat.opacity = dark ? 0.34 : 0.42;
        orbitMat.opacity = dark ? 0.24 : 0.34;
        shieldMat.opacity = dark ? 0.075 : 0.11;
        coreMat.opacity = dark ? 0.22 : 0.14;
        scanMat.opacity = dark ? 0.82 : 0.64;
        dotsMat.size = dark ? 0.032 : 0.028;
        starMat.size = dark ? 0.08 : 0.065;
        const colors = starGeo.getAttribute("color") as InstanceType<typeof THREE.BufferAttribute>;
        colors.copyArray(dark ? darkStars : lightStars);
        colors.needsUpdate = true;
        const nodes = networkGeometry.getAttribute("color") as InstanceType<typeof THREE.BufferAttribute>;
        nodes.copyArray(dark ? darkNetworkColors : lightNetworkColors);
        nodes.needsUpdate = true;
      };
      applyTheme();

      const ripples: { x: number; y: number; start: number }[] = [];
      const addRipple = (x: number, y: number) => {
        ripples.push({ x, y, start: performance.now() / 1000 });
        if (ripples.length > MAX_RIPPLES) ripples.shift();
      };
      const syncRipples = () => {
        const now = performance.now() / 1000;
        for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].start > RIPPLE_LIFE) ripples.splice(i, 1);
        const { centers, times, rippleOn } = ripple.uniforms;
        for (let i = 0; i < MAX_RIPPLES; i++) {
          const r = ripples[i];
          rippleOn.value[i] = r ? 1 : 0;
          if (r) { centers.value[i].set(r.x, r.y); times.value[i] = now - r.start; }
        }
      };

      const center = { x: 0.5, y: 0.5 };
      const layout = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        composer.setSize(w, h);
        camera.aspect = w / h;
        camera.position.z = 13;
        aspect = w / h;
        camera.updateProjectionMatrix();
        ripple.uniforms.aspect.value = w / h;
        updateNetwork(0);
      };
      layout();
      updateNetwork(0);
      const ro = new ResizeObserver(layout);
      ro.observe(el);

      const pointer = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      const onDbl = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest("a, button, h1, p")) return;
        const rect = el.getBoundingClientRect();
        addRipple((e.clientX - rect.left) / rect.width, 1 - (e.clientY - rect.top) / rect.height);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      const themeObserver = new MutationObserver(() => {
        applyTheme();
        if (reduced) composer.render();
      });
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      section.addEventListener("dblclick", onDbl);

      let raf = 0;
      let visible = true;
      const frame = () => {
        const time = performance.now() / 1000;
        updateNetwork(time);
        stars.rotation.y += 0.00015;
        syncRipples();
        composer.render();
        if (visible) raf = requestAnimationFrame(frame);
      };

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible && !reduced) raf = requestAnimationFrame(frame);
      });
      if (reduced) composer.render();
      else {
        addRipple(center.x, 1 - center.y);
        io.observe(el);
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        themeObserver.disconnect();
        window.removeEventListener("pointermove", onMove);
        section.removeEventListener("dblclick", onDbl);
        [coreGeo, scanGeo, outerGeo, outerEdgesGeo, shieldGeo, orbitGeometry, dotsGeo, starGeo, networkGeometry, edgeGeometry, packetGeometry].forEach((g) => g.dispose());
        [coreMat, scanMat, wireMat, shieldMat, orbitMat, dotsMat, starMat, networkMat, edgeMat, packetMat].forEach((m) => m.dispose());
        composer.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => { disposed = true; cleanup(); };
  }, []);

  return <div ref={host} className="pi-hero-scene" aria-hidden="true" />;
}
