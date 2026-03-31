import * as THREE from "three";
import { GameObject } from "./GameObject";
import { BoxRenderer } from "./behaviors/BoxRenderer";
import { Rotator } from "./behaviors/Rotator";

export class Orchestrator {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private gameObjects: GameObject[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      75,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      1000
    );
    this.camera.position.z = 5;
    this.camera.lookAt(0, 0, 0);
    this.renderer = new THREE.WebGLRenderer({ canvas });

    this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    document.body.appendChild(this.renderer.domElement);

    const ctx = {
      scene: this.scene,
      camera: this.camera,
      renderer: this.renderer,
    };

    const cubeObject = new GameObject("Cube", ctx);
    const boxRenderer = new BoxRenderer({ width: 1, height: 1, depth: 1 });
    const rotator = new Rotator({ speed: 0.01 });
    cubeObject.addBehavior("rotator", rotator);
    cubeObject.addBehavior("boxRenderer", boxRenderer);
    this.gameObjects.push(cubeObject);

    this.start();
  }

  dispose() {
    this.scene.clear();
    this.renderer.dispose();
  }

  start() {
    for (const gameObject of this.gameObjects) {
      console.log(`Starting GameObject: ${gameObject.name}`);
      gameObject.start();
    }
    this.update();
  }

  update() {
    requestAnimationFrame(() => this.update());
    this.renderer.render(this.scene, this.camera);

    for (const gameObject of this.gameObjects) {
      gameObject.update();
    }
  }
}
