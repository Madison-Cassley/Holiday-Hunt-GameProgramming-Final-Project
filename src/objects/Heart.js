import GameObject from "./GameObject.js";
import Sprite from "../../lib/Sprite.js";
import ImageName from "../enums/ImageName.js";
import { images } from "../globals.js";
import Player from "../entities/Player.js";
import Vector from "../../lib/Vector.js";

export default class Heart extends GameObject {
    static WIDTH = 16;
    static HEIGHT = 16;
    static FULL_HEART = 4;
    static HEALTH_GAIN = 2;


    /**
     * A heart that the player can pick up to restore health.
     *
     * @param {Vector} dimensions
     * @param {Vector} position
     */
    constructor(dimensions, position) {
        super(dimensions,position);

        this.isConsumable = true;
        this.isCollidable = true;
        this.isSolid = false;

        this.sprites = Sprite.generateSpritesFromSpriteSheet(
            images.get(ImageName.Hearts),
            Heart.WIDTH,
            Heart.HEIGHT
        );
        this.currentFrame = Heart.FULL_HEART;
    }

    onCollision(consumer) {
        if (consumer instanceof Player && !this.wasConsumed) {
            super.onConsume(consumer);
            consumer.heal(Heart.HEALTH_GAIN);  
        }
    }
}