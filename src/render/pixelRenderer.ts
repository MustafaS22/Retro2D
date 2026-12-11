import * as THREE from 'three';
import { CAM_PITCH, CAM_YAW, NOMINAL_PX, TARGET_SHORT } from '../config';
import { BLIT_FS, BLIT_VS, U } from './materials';

/**
 * Renders the 3D scene into a low-res offscreen target (with depth texture) and
 * upscales it with nearest filtering in a blit pass that also draws depth-edge
 * outlines, ordered dithering and palette posterisation.
 * The orthographic camera is snapped to whole render pixels to avoid shimmer.
 */
export class PixelRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 5, 420);
  private rt: THREE.WebGLRenderTarget | null = null;
  private blitScene = new THREE.Scene();
  private blitCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private blitMat: THREE.ShaderMaterial;

  targetShort = TARGET_SHORT;
  zoomF = 1;
  scale = 3;
  rtW = 2;
  rtH = 2;
  /** world units per render pixel */
  pw = NOMINAL_PX;
  /** snapped camera focus (world) */
  readonly snapped = new THREE.Vector3();

  private readonly right = new THREE.Vector3(Math.cos(CAM_YAW), 0, -Math.sin(CAM_YAW));
  private readonly up = new THREE.Vector3(-Math.sin(CAM_YAW) * Math.sin(CAM_PITCH), Math.cos(CAM_PITCH), -Math.cos(CAM_YAW) * Math.sin(CAM_PITCH));
  private readonly offset = new THREE.Vector3(Math.sin(CAM_YAW) * Math.cos(CAM_PITCH), Math.sin(CAM_PITCH), Math.cos(CAM_YAW) * Math.cos(CAM_PITCH));
  private readonly tmp = new THREE.Vector3();

  constructor(host: HTMLElement) {
    THREE.ColorManagement.enabled = false;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.setClearColor(0x2d2548, 1);
    this.renderer.info.autoReset = false;
    this.renderer.domElement.style.imageRendering = 'pixelated';
    host.appendChild(this.renderer.domElement);

    this.blitMat = new THREE.ShaderMaterial({
      vertexShader: BLIT_VS,
      fragmentShader: BLIT_FS,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tColor: { value: null },
        tDepth: { value: null },
        uRes: { value: new THREE.Vector2(2, 2) },
        uScale: { value: 3 },
        uEdge: { value: 0.002 },
        uEdgeSoft: { value: 0.001 },
        uLevels: { value: 22 },
      },
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.blitMat);
    quad.frustumCulled = false;
    this.blitScene.add(quad);

    // camera orientation is constant: set once
    this.camera.position.copy(this.offset).multiplyScalar(150);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateMatrixWorld(true);

    U.uCamRight.value.copy(this.right);
    U.uCamUp.value.copy(this.up);
    U.uCamFwd.value.copy(this.offset).multiplyScalar(-1);
  }

  get canvas(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  resize(cssW: number, cssH: number): void {
    // 1 canvas pixel == 1 device pixel: any browser-side resample would blur the pixel art
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(cssW, cssH, false);
    const bw = this.renderer.domElement.width;
    const bh = this.renderer.domElement.height;
    const shortPx = Math.min(bw, bh);
    this.scale = Math.max(1, Math.round(shortPx / this.targetShort));
    this.rtW = Math.max(2, Math.ceil(bw / this.scale));
    this.rtH = Math.max(2, Math.ceil(bh / this.scale));
    if (this.rt) {
      this.rt.depthTexture?.dispose();
      this.rt.dispose();
    }
    const depth = new THREE.DepthTexture(this.rtW, this.rtH);
    depth.minFilter = THREE.NearestFilter;
    depth.magFilter = THREE.NearestFilter;
    this.rt = new THREE.WebGLRenderTarget(this.rtW, this.rtH, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: true,
      depthTexture: depth,
      generateMipmaps: false,
    });
    this.rt.texture.colorSpace = THREE.NoColorSpace;
    const u = this.blitMat.uniforms;
    u.tColor.value = this.rt.texture;
    u.tDepth.value = depth;
    (u.uRes.value as THREE.Vector2).set(this.rtW, this.rtH);
    u.uScale.value = this.scale;
    this.updateProjection();
  }

  setZoom(f: number): void {
    this.zoomF = f;
    this.updateProjection();
  }

  private updateProjection(): void {
    this.pw = NOMINAL_PX * this.zoomF;
    const hw = (this.rtW * this.pw) / 2;
    const hh = (this.rtH * this.pw) / 2;
    const c = this.camera;
    c.left = -hw;
    c.right = hw;
    c.top = hh;
    c.bottom = -hh;
    c.updateProjectionMatrix();
    // thresholds in world depth units: ground slope grows with pixel size, so scale the soft one with it
    const range = c.far - c.near;
    const u = this.blitMat.uniforms;
    u.uEdge.value = 0.6 / range;
    u.uEdgeSoft.value = (0.12 + this.pw * 1.0) / range;
  }

  /** Place the camera at `focus` (+ optional pixel-quantised shake) snapped to the pixel grid. */
  updateCamera(fx: number, fy: number, fz: number, shakeX: number, shakeY: number): void {
    const pw = this.pw;
    const t = this.tmp.set(fx, fy, fz);
    let a = t.dot(this.right) + Math.round(shakeX) * pw;
    let b = t.dot(this.up) + Math.round(shakeY) * pw;
    const a0 = t.dot(this.right);
    const b0 = t.dot(this.up);
    a = Math.round(a / pw) * pw;
    b = Math.round(b / pw) * pw;
    this.snapped.set(fx, fy, fz).addScaledVector(this.right, a - a0).addScaledVector(this.up, b - b0);
    this.camera.position.copy(this.snapped).addScaledVector(this.offset, 150);
    this.camera.updateMatrixWorld(true);
  }

  render(): void {
    if (!this.rt) return;
    const r = this.renderer;
    r.info.reset();
    r.setRenderTarget(this.rt);
    r.clear();
    r.render(this.scene, this.camera);
    r.setRenderTarget(null);
    r.render(this.blitScene, this.blitCam);
  }
}
