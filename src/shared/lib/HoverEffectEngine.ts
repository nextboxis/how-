import * as THREE from 'three';
import gsap from 'gsap';

interface HoverEffectOptions {
  parent: HTMLElement;
  image1: string;
  image2: string;
  displacementImage: string;
  imagesRatio?: number;
  intensity?: number;
  speedIn?: number;
  speedOut?: number;
  easing?: string;
}

interface ActiveEntry {
  container: HTMLElement;
  dispose: () => void;
  next: () => void;
  previous: () => void;
}

const VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;

const FRAGMENT_SHADER = `
varying vec2 vUv;

uniform float dispFactor;
uniform float dpr;
uniform sampler2D disp;
uniform sampler2D texture1;
uniform sampler2D texture2;
uniform float angle1;
uniform float angle2;
uniform float intensity1;
uniform float intensity2;
uniform vec4 res;

mat2 getRotM(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat2(c, -s, s, c);
}

void main() {
  vec4 dispTex = texture2D(disp, vUv);
  vec2 dispVec = vec2(dispTex.r, dispTex.g);

  vec2 uv = 0.5 * gl_FragCoord.xy / (res.xy);
  vec2 myUV = (uv - vec2(0.5)) * res.zw + vec2(0.5);

  vec2 distortedPosition1 = myUV + getRotM(angle1) * dispVec * intensity1 * dispFactor;
  vec2 distortedPosition2 = myUV + getRotM(angle2) * dispVec * intensity2 * (1.0 - dispFactor);
  vec4 _texture1 = texture2D(texture1, distortedPosition1);
  vec4 _texture2 = texture2D(texture2, distortedPosition2);
  gl_FragColor = mix(_texture1, _texture2, dispFactor);
}
`;

/**
 * Port of AuraX's hover-effect.umd.js + hover-effect-manager.js using Three.js + GSAP.
 * Caps active WebGL contexts at MAX_CONTEXTS (10) with FIFO WEBGL_lose_context eviction
 * and exposes full teardown for React route unmounts.
 */
export class HoverEffectManager {
  private activeEffects: ActiveEntry[] = [];
  private readonly MAX_CONTEXTS = 10;

  destroyEffect(container: HTMLElement): void {
    const idx = this.activeEffects.findIndex((e) => e.container === container);
    if (idx !== -1) {
      const [entry] = this.activeEffects.splice(idx, 1);
      entry.dispose();
    }
  }

  destroyAll(): void {
    while (this.activeEffects.length > 0) {
      const entry = this.activeEffects.shift();
      entry?.dispose();
    }
  }

  hasEffect(container: HTMLElement): boolean {
    return this.activeEffects.some((e) => e.container === container);
  }

  getEffect(container: HTMLElement): ActiveEntry | undefined {
    return this.activeEffects.find((e) => e.container === container);
  }

  initEffect(opts: HoverEffectOptions): ActiveEntry | null {
    const {
      parent,
      image1,
      image2,
      displacementImage,
      imagesRatio = 1,
      intensity = 0.5,
      speedIn = 0.8,
      speedOut = 0.8,
      easing = 'power3.out',
    } = opts;

    if (!parent || !image1 || !image2 || !displacementImage) return null;

    this.destroyEffect(parent);

    while (this.activeEffects.length >= this.MAX_CONTEXTS) {
      const oldest = this.activeEffects.shift();
      oldest?.dispose();
    }

    const width = parent.offsetWidth || 1;
    const height = parent.offsetHeight || 1;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      width / -2,
      width / 2,
      height / 2,
      height / -2,
      1,
      1000
    );
    camera.position.z = 1;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    } catch {
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0xffffff, 0);
    renderer.setSize(width, height);
    parent.appendChild(renderer.domElement);

    let disposed = false;
    const render = () => {
      if (!disposed) {
        renderer.render(scene, camera);
      }
    };

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    const dispTex = loader.load(displacementImage, render);
    const tex1 = loader.load(image1, render);
    const tex2 = loader.load(image2, render);
    dispTex.magFilter = dispTex.minFilter = THREE.LinearFilter;
    tex1.magFilter = tex1.minFilter = THREE.LinearFilter;
    tex2.magFilter = tex2.minFilter = THREE.LinearFilter;

    const computeResRatio = (w: number, h: number): [number, number] => {
      if (h / w < imagesRatio) {
        return [1, h / w / imagesRatio];
      }
      return [(w / h) * imagesRatio, 1];
    };

    const [a1, a2] = computeResRatio(width, height);
    const baseAngle = Math.PI / 4;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        intensity1: { value: intensity },
        intensity2: { value: intensity },
        dispFactor: { value: 0 },
        angle1: { value: baseAngle },
        angle2: { value: -3 * baseAngle },
        texture1: { value: tex1 },
        texture2: { value: tex2 },
        disp: { value: dispTex },
        res: { value: new THREE.Vector4(width, height, a1, a2) },
        dpr: { value: window.devicePixelRatio || 1 },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      opacity: 1,
    });

    const geometry = new THREE.PlaneGeometry(width, height, 1);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const onResize = () => {
      if (disposed) return;
      const nw = parent.offsetWidth || 1;
      const nh = parent.offsetHeight || 1;
      const [ra1, ra2] = computeResRatio(nw, nh);
      material.uniforms.res.value = new THREE.Vector4(nw, nh, ra1, ra2);
      renderer.setSize(nw, nh);
      render();
    };
    window.addEventListener('resize', onResize);

    const next = () => {
      if (disposed) return;
      gsap.to(material.uniforms.dispFactor, {
        duration: speedIn,
        value: 1,
        ease: easing,
        onUpdate: render,
        onComplete: render,
      });
    };

    const previous = () => {
      if (disposed) return;
      gsap.to(material.uniforms.dispFactor, {
        duration: speedOut,
        value: 0,
        ease: easing,
        onUpdate: render,
        onComplete: render,
      });
    };

    const dispose = () => {
      if (disposed) return;
      disposed = true;
      window.removeEventListener('resize', onResize);
      gsap.killTweensOf(material.uniforms.dispFactor);
      geometry.dispose();
      material.dispose();
      dispTex.dispose();
      tex1.dispose();
      tex2.dispose();
      try {
        const gl = renderer.getContext();
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
      } catch {
        // ignore WebGL teardown errors
      }
      renderer.dispose();
      if (renderer.domElement.parentElement === parent) {
        parent.removeChild(renderer.domElement);
      }
    };

    const entry: ActiveEntry = { container: parent, dispose, next, previous };
    this.activeEffects.push(entry);
    return entry;
  }
}
