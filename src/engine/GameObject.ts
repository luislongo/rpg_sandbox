import * as THREE from "three";
import { Behavior } from "./behaviors/Behavior";
import { Transform3D } from "./behaviors/Transform";
import type { Context3D } from "./Context3D";

export class GameObject {
  name: string;
  transform: Transform3D;
  private behaviors: Record<string, Behavior> = {};
  private children: GameObject[] = [];
  private ctx: Context3D;

  constructor(name: string, ctx: Context3D) {
    this.name = name;
    this.ctx = ctx;

    this.transform = new Transform3D({
      position: new THREE.Vector3(),
      rotation: new THREE.Euler(),
      scale: new THREE.Vector3(1, 1, 1),
    });
    this.addBehavior("transform", this.transform);
  }

  get scene() {
    return this.ctx.scene;
  }

  get camera() {
    return this.ctx.camera;
  }

  get renderer() {
    return this.ctx.renderer;
  }

  addBehavior(name: string, behavior: Behavior) {
    console.log(`Adding behavior '${name}' to GameObject '${this.name}'`);

    this.behaviors[name] = behavior;
    behavior._setGameObject(this);
  }

  removeBehavior(name: string) {
    delete this.behaviors[name];
  }

  getBehavior<T extends Behavior>(name: string): T {
    return this.behaviors[name] as T;
  }

  addChild(child: GameObject) {
    this.children.push(child);
  }

  getTransform(): Transform3D {
    return this.transform;
  }

  start() {
    for (const behavior of Object.values(this.behaviors)) {
      behavior.start();
    }
    for (const child of this.children) {
      child.start();
    }
  }
  update() {
    for (const behavior of Object.values(this.behaviors)) {
      behavior.update();
    }
    for (const child of this.children) {
      child.update();
    }
  }
  destroy() {
    for (const behavior of Object.values(this.behaviors)) {
      behavior.destroy();
    }
    for (const child of this.children) {
      child.destroy();
    }
  }
}
