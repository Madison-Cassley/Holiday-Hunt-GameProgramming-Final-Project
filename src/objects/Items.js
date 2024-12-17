import GameObject from "./GameObject.js";
import Sprite from "../../lib/Sprite.js";
import ImageName from "../enums/ImageName.js";
import { images, sounds } from "../globals.js";
import SoundName from "../enums/SoundName.js";
import Vector from "../../lib/Vector.js";
import Player from "../entities/Player.js";
import { getRandomNumber, getRandomPositiveInteger} from "../../lib/Random.js";

export default class Items extends GameObject {
	static WIDTH = 16;
	static HEIGHT = 16;
    static STARTFRAME = 0;
    static ENDFRAME = 79;
    static POINTS = 1;

	/**
	 * A toggle that the player can hit to open the dungeon doors.
	 *
	 * @param {Vector} dimensions
	 * @param {Vector} position
	 */
	constructor(dimensions, position, room) {
		super(dimensions, position);

        this.isConsumable = true;
		this.isCollidable = true;

		this.sprites = Sprite.generateSpritesFromSpriteSheet(
			images.get(ImageName.Items),
			Items.WIDTH,
			Items.HEIGHT
		);
		this.currentFrame = getRandomPositiveInteger(Items.STARTFRAME, Items.ENDFRAME)
		this.room = room;
	}
    

	onCollision(consumer) {
        if (consumer instanceof Player && !this.wasConsumed) {
            sounds.play(SoundName.Item);
            this.room.openDoors();
            super.onConsume(consumer);
            consumer.addPoints(Items.POINTS);
        }
    }
}
