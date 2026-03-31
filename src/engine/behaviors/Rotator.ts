import { Behavior } from "./Behavior";

export class Rotator extends Behavior {
  speed: number;

  constructor(params: { speed: number }) {
    super();
    this.speed = params.speed;
  }

  update() {
    this.gameObject.transform.rotation.y += this.speed;
  }
}
