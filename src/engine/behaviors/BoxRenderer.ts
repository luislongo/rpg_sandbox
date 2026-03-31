import { Behavior } from "./Behavior";
import * as THREE from "three";

export class BoxRenderer extends Behavior {
  width: number;
  height: number;
  depth: number;
  cube!: THREE.Mesh;

  constructor(params: { width: number; height: number; depth: number }) {
    super();
    this.width = params.width;
    this.height = params.height;
    this.depth = params.depth;
  }

  start() {
    const geometry = new THREE.BoxGeometry(this.width, this.height, this.depth);
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    this.cube = new THREE.Mesh(geometry, material);

    this.gameObject.transform.position.set(0, 0, 0);
    this.gameObject.transform.rotation.set(0, 0, 0);
    this.gameObject.transform.scale.set(1, 1, 1);

    this.gameObject.scene.add(this.cube);
  }

  update() {
    this.cube.rotation.copy(this.gameObject.transform.rotation);
    this.cube.position.copy(this.gameObject.transform.position);
    this.cube.scale.copy(this.gameObject.transform.scale);
  }

  destroy(): void {
    this.gameObject.scene.remove(this.cube);
    this.cube.geometry.dispose();
    (this.cube.material as THREE.Material).dispose();
  }
}
