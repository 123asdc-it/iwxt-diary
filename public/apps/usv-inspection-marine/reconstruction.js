import * as THREE from "./vendor/reconstruction/three.module.js";
import { OrbitControls } from "./vendor/reconstruction/OrbitControls.js";
import {
  Viewer,
  SceneRevealMode,
  SceneFormat,
} from "./vendor/reconstruction/gaussian-splats-3d.js";

import metadata from "./assets/reconstruction/metadata.json" with { type: "json" };
const ASSETS = "assets/reconstruction/";
const modelCache = new Map();

async function modelAsset(name, signal, onProgress, expectedBytes) {
  if (signal.aborted) throw new DOMException("Aborted", "AbortError");
  if (modelCache.has(name)) return modelCache.get(name);
  const local = ASSETS + name;
  const remote = globalThis.INSPECTION_ASSET_ORIGIN;
  const sources = remote ? [remote + local, local] : [local];
  let lastError;
  for (const url of sources) {
    const controller = new AbortController();
    const cancel = () => controller.abort();
    signal.addEventListener("abort", cancel, { once: true });
    let timer;
    const armTimeout = (ms) => {
      clearTimeout(timer);
      timer = setTimeout(cancel, ms);
    };
    try {
      armTimeout(url === local ? 15000 : 6000);
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw Error(`HTTP ${response.status}`);
      const total = expectedBytes || Number(response.headers.get("content-length"));
      const reader = response.body.getReader();
      const chunks = [];
      let bytes = 0;
      while (true) {
        armTimeout(url === local ? 30000 : 8000);
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        bytes += value.byteLength;
        onProgress(total ? Math.min(100, bytes / total * 100) : 0);
      }
      if (expectedBytes && bytes !== expectedBytes) throw Error("模型数据不完整");
      const blob = new Blob(chunks, { type: "application/octet-stream" });
      modelCache.set(name, blob);
      return blob;
    } catch (error) {
      if (signal.aborted) throw error;
      lastError = error;
    } finally {
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
    }
  }
  throw lastError;
}

export class ReconstructionView {
  constructor(canvas, mode, onProject, onStatus, onReady, quality = "quick") {
    this.quality = quality;
    this.alive = true;
    this.mode = mode;
    this.onProject = onProject;
    this.onStatus = onStatus;
    this.abort = new AbortController();
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    this.renderer.setClearColor(0x0c1c26, 0);
    this.scene = new THREE.Scene();
    this.markerScene = new THREE.Scene();
    this.markerSprites = [];
    this.activeMarker = 0;
    this.camera = new THREE.PerspectiveCamera(50, 1, 0.01, 1000);
    this.camera.up.set(0, 0, 1);
    // 普通滚轮用于滚动页面，只有 Ctrl / Cmd + 滚轮才缩放模型；
    // capture 阶段拦截，避免 OrbitControls 把页面滚动一并吃掉。
    canvas.addEventListener(
      "wheel",
      (event) => {
        if (!event.ctrlKey && !event.metaKey) {
          event.stopImmediatePropagation();
          return;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        this.zoom(event.deltaY > 0 ? 1.12 : 1 / 1.12);
      },
      { passive: false, capture: true, signal: this.abort.signal },
    );
    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.screenSpacePanning = true;
    this.controls.enableZoom = true;
    // On touch screens one finger must scroll the page (and carry the three
    // defect markers with it); two fingers pan/rotate/zoom the model.
    this.coarsePointer =
      typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
    canvas.style.touchAction = this.coarsePointer ? "pan-y" : "none";
    this.panMode = true;
    // Arrow keys: pan by default, Shift/Ctrl/Cmd + arrow rotates. The canvas is
    // focusable; focusing on pointerdown makes the keys work right after a click.
    this.controls.listenToKeyEvents(canvas);
    this.controls.keys = { LEFT: "KeyA", UP: "KeyW", RIGHT: "KeyD", BOTTOM: "KeyS" };
    this.controls.enablePan = false;
    this.panOffset = { x: 0, y: 0 };
    this._panPointer = null;
    const panStart = (event) => {
      if (!this._panMode) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      this._panPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
      canvas.focus({ preventScroll: true });
    };
    const panMove = (event) => {
      if (!this._panPointer || this._panPointer.id !== event.pointerId) return;
      this.panOffset.x += event.clientX - this._panPointer.x;
      this.panOffset.y += event.clientY - this._panPointer.y;
      this._panPointer.x = event.clientX;
      this._panPointer.y = event.clientY;
      canvas.style.transform = `translate3d(${this.panOffset.x}px, ${this.panOffset.y}px, 0)`;
    };
    const panEnd = (event) => {
      if (this._panPointer?.id === event.pointerId) this._panPointer = null;
    };
    canvas.addEventListener("pointerdown", panStart, { signal: this.abort.signal });
    canvas.addEventListener("pointermove", panMove, { signal: this.abort.signal });
    canvas.addEventListener("pointerup", panEnd, { signal: this.abort.signal });
    canvas.addEventListener("pointercancel", panEnd, { signal: this.abort.signal });
    canvas.addEventListener(
      "keydown",
      (event) => {
        const step = 40;
        let dx = 0,
          dy = 0;
        if (event.key === "ArrowLeft") dx = step;
        else if (event.key === "ArrowRight") dx = -step;
        else if (event.key === "ArrowUp") dy = step;
        else if (event.key === "ArrowDown") dy = -step;
        else return;
        event.preventDefault();
        this.panBy(dx, dy);
      },
      { signal: this.abort.signal },
    );
    this.resizeObserver = new ResizeObserver(() => {
      if (!this.alive) return;
      const { width, height } = canvas.parentElement.getBoundingClientRect();
      this.renderer.setSize(width, height, false);
      this.camera.aspect = width / Math.max(1, height);
      this.camera.updateProjectionMatrix();
      this.projectMarkers();
    });
    this.resizeObserver.observe(canvas.parentElement);
    canvas.addEventListener(
      "keydown",
      (event) => {
        if (event.key.toLowerCase() === "r") this.reset();
        if (event.key === "+" || event.key === "=") this.zoom(1 / 1.15);
        if (event.key === "-") this.zoom(1.15);
      },
      { signal: this.abort.signal },
    );
    this.load(onReady);
    this.draw();
  }

  set panMode(value) {
    this._panMode = value;
    this.controls.mouseButtons.LEFT = value
      ? THREE.MOUSE.PAN
      : THREE.MOUSE.ROTATE;
    this.controls.mouseButtons.RIGHT = value
      ? THREE.MOUSE.ROTATE
      : THREE.MOUSE.PAN;
    this.controls.touches.ONE = this.coarsePointer
      ? null
      : value
        ? THREE.TOUCH.PAN
        : THREE.TOUCH.ROTATE;
    this.controls.touches.TWO = value
      ? THREE.TOUCH.DOLLY_PAN
      : THREE.TOUCH.DOLLY_ROTATE;
  }

  async load(onReady) {
    try {
      this.onStatus(
        this.mode === "gaussian" ? "正在加载实景重建…" : "正在读取稀疏点云…",
      );
      this.metadata = metadata[this.mode === "gaussian" && this.quality === "quick" ? "quick" : this.mode];
      if (!this.alive) return;
      this.reset();
      this.buildMarkers();
      if (this.mode === "gaussian") {
        this.viewer = new Viewer({
          renderer: this.renderer,
          camera: this.camera,
          threeScene: this.scene,
          rootElement: this.renderer.domElement.parentElement,
          selfDrivenMode: false,
          useBuiltInControls: false,
          sharedMemoryForWorkers: false,
          gpuAcceleratedSort: false,
          integerBasedSort: false,
          sphericalHarmonicsDegree: 0,
          sceneRevealMode: SceneRevealMode.Instant,
        });
        const quick = this.quality === "quick";
        const kind = quick ? "轻量模型" : "完整模型";
        const blob = await modelAsset(quick ? "scene-quick.spz" : "scene.splat",
          this.abort.signal,
          (percent) => { if (this.alive) this.onStatus(`正在下载${kind}… ${Math.round(percent)}%`); },
          quick ? metadata.quick.bytes : metadata.gaussian.count * 32);
        if (!this.alive) return;
        this.onStatus(`正在渲染${kind}…`);
        const blobURL = URL.createObjectURL(blob);
        try {
          const loading = this.viewer.addSplatScene(blobURL, {
            format: quick ? SceneFormat.Spz : SceneFormat.Splat,
            showLoadingUI: false,
            splatAlphaRemovalThreshold: 0,
          });
          // Await the native promise to catch route-change cancellation.
          await loading.promise;
        } finally {
          URL.revokeObjectURL(blobURL);
        }
      } else {
        const blob = await modelAsset("sparse_pc.ply", this.abort.signal, () => {}, metadata.sources["sparse_pc.ply"].bytes);
        const text = await blob.text();
        if (!this.alive) return;
        const rows = text
          .slice(text.indexOf("end_header") + 10)
          .trim()
          .split(/\r?\n/);
        const positions = [],
          colors = [];
        for (const line of rows) {
          const values = line.trim().split(/\s+/).map(Number);
          if (values.length < 6 || !values.slice(0, 6).every(Number.isFinite))
            continue;
          positions.push(...values.slice(0, 3));
          const color = new THREE.Color().setRGB(
            values[3] / 255,
            values[4] / 255,
            values[5] / 255,
            THREE.SRGBColorSpace,
          );
          colors.push(color.r, color.g, color.b);
        }
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(positions, 3),
        );
        geometry.setAttribute(
          "color",
          new THREE.Float32BufferAttribute(colors, 3),
        );
        const material = new THREE.PointsMaterial({
          vertexColors: true,
          size: 2.5,
          sizeAttenuation: false,
        });
        this.pointMesh = new THREE.Points(geometry, material);
        this.scene.add(this.pointMesh);
      }
      if (!this.alive) return;
      this.ready = true;
      this.onStatus("");
      onReady(this.metadata.count);
    } catch (error) {
      if (this.alive)
        this.onStatus("模型加载失败，请切换视图重试。" + (error.message || ""));
    }
  }

  createMarkerTexture(number, active) {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, size, size);
    ctx.beginPath();
    ctx.arc(64, 64, 53, 0, Math.PI * 2);
    ctx.fillStyle = active ? "#77e5c8" : "#245e51";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = active ? "#b6ffe9" : "#83d8c2";
    ctx.stroke();
    ctx.fillStyle = active ? "#12362b" : "#edfff9";
    ctx.font = "bold 62px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(number), 64, 67);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  buildMarkers() {
    for (const sprite of this.markerSprites) {
      this.markerScene.remove(sprite);
      sprite.material.map?.dispose();
      sprite.material.dispose();
    }
    this.markerSprites = [];
    const anchors = this.metadata.surfaceAnchors || this.metadata.anchors;
    const worldSize = (this.metadata.size || 6) * 0.055;
    this.markerSprites = anchors.map((p, i) => {
      const material = new THREE.SpriteMaterial({
        map: this.createMarkerTexture(i + 1, false),
        transparent: true,
        depthTest: false,
        depthWrite: false,
        sizeAttenuation: true,
      });
      const sprite = new THREE.Sprite(material);
      sprite.position.set(...p);
      sprite.scale.set(worldSize, worldSize, 1);
      sprite.renderOrder = 999;
      this.markerScene.add(sprite);
      return sprite;
    });
    this.setActiveMarker(this.activeMarker);
  }

  setActiveMarker(index) {
    if (!this.markerSprites.length) return;
    this.activeMarker = index;
    this.markerSprites.forEach((sprite, i) => {
      const old = sprite.material.map;
      sprite.material.map = this.createMarkerTexture(i + 1, i === index);
      sprite.material.needsUpdate = true;
      old?.dispose();
    });
  }

  panBy(dx, dy) {
    this.panOffset.x += dx;
    this.panOffset.y += dy;
    this.renderer.domElement.style.transform = `translate3d(${this.panOffset.x}px, ${this.panOffset.y}px, 0)`;
  }

  reset() {
    if (!this.metadata) return;
    this.panOffset = { x: 0, y: 0 };
    this._panPointer = null;
    this.renderer.domElement.style.transform = "";
    const center = new THREE.Vector3(...this.metadata.center);
    const size = this.metadata.size;
    const aspect = this.camera.aspect || 1;
    const distance = size * Math.max(1.15, 1.15 / aspect);
    this.camera.position
      .copy(center)
      .add(
        new THREE.Vector3(0.12, -1, 0.5).normalize().multiplyScalar(distance),
      );
    this.camera.near = size / 1000;
    this.camera.far = size * 100;
    this.camera.updateProjectionMatrix();
    this.controls.target.copy(center);
    // This capture is best viewed near its acquisition position. An exterior
    // bounding-box view exposes the unobserved backs of the learned splats.
    if (this.mode === "gaussian") {
      this.camera.position.set(0, 0, 0);
      this.controls.target.set(0, 5, 0);
    }
    this.controls.minDistance = size * 0.025;
    this.controls.maxDistance = size * 15;
    this.controls.update();
  }

  zoom(factor) {
    const offset = this.camera.position
      .clone()
      .sub(this.controls.target)
      .multiplyScalar(factor);
    offset.clampLength(this.controls.minDistance, this.controls.maxDistance);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  draw() {
    if (!this.alive) return;
    this.frame = requestAnimationFrame(() => this.draw());
    this.controls.update();
    // 先写标记位置，再提交本帧画布，减少 DOM 与 WebGL 错一帧的感觉。
    if (this.ready) this.projectMarkers();
    if (this.viewer && this.ready) {
      this.viewer.update();
      this.viewer.render();
    } else this.renderer.render(this.scene, this.camera);
    if (this.ready && this.markerSprites.length) {
      this.renderer.autoClear = false;
      this.renderer.clearDepth();
      this.renderer.render(this.markerScene, this.camera);
      this.renderer.autoClear = true;
    }
  }

  // Project the three anchors into canvas coordinates. Called every frame and
  // again on page scroll / viewport resize so the DOM markers scroll with the
  // model instead of staying at stale positions.
  projectMarkers() {
    if (!this.alive || !this.ready || !this.metadata) return;
    const { clientWidth: w, clientHeight: h } = this.renderer.domElement;
    if (!w || !h) return;
    // The three anchors are splat centers on the far bank; use the front bank
    // surface anchors when present so markers follow the visible surface.
    const anchors = this.metadata.surfaceAnchors || this.metadata.anchors;
    const positions = anchors.map((p) => {
      const v = new THREE.Vector3(...p).project(this.camera);
      return [
        ((v.x + 1) * w) / 2,
        ((1 - v.y) * h) / 2,
        v.z > -1 && v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1,
      ];
    });
    this.onProject(positions);
  }

  dispose() {
    if (!this.alive) return;
    this.alive = false;
    cancelAnimationFrame(this.frame);
    this.abort.abort();
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.pointMesh?.geometry.dispose();
    this.pointMesh?.material.dispose();
    for (const sprite of this.markerSprites) {
      sprite.material.map?.dispose();
      sprite.material.dispose();
    }
    const finish = () => {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
    };
    if (this.viewer)
      Promise.resolve(this.viewer.dispose())
        .catch(() => {})
        .finally(finish);
    else finish();
  }
}
