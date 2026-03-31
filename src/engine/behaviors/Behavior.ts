import type { GameObject } from "../GameObject";

export class Behavior {
  private _gameObject!: GameObject;

  constructor() {}

  get gameObject(): GameObject {
    return this._gameObject;
  }

  _setGameObject(gameObject: GameObject) {
    this._gameObject = gameObject;
  }

  get scene() {
    return this.gameObject.scene;
  }

  get camera() {
    return this.gameObject.camera;
  }

  get renderer() {
    return this.gameObject.renderer;
  }

  start(): void {}
  update(): void {}
  destroy(): void {}
}
