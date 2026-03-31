import * as THREE from "three";
import { Behavior } from "./Behavior";

export type Transform3DParams = {
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: THREE.Vector3;
};

export class Transform3D extends Behavior {
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: THREE.Vector3;

  constructor(params: Transform3DParams) {
    super();
    this.position = params.position;
    this.rotation = params.rotation;
    this.scale = params.scale;
  }
}
