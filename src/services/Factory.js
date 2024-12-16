import EnemyType from "../enums/EnemyType.js";
import Snowman from "../entities/enemies/Snowman.js";
import MintBlob from "../entities/enemies/MintBlob.js";
import Wolf from "../entities/enemies/Wolf.js";
import Sprite from "../../lib/Sprite.js";
import ImageName from "../enums/ImageName.js";
import {images} from "../globals.js"

/**
 * Encapsulates all definitions for instantiating new enemies.
 */
export default class Factory {
	/**
	 * @param {string} type A string using the EnemyType enum.
	 * @param {array} sprites The sprites to be used for the enemy.
	 * @returns An instance of an enemy specified by EnemyType.
	 */
	static createInstance(type, sprites) {
		switch (type) {
			case EnemyType.Snowman:
				return new Snowman(sprites);
			case EnemyType.MintBlob:
				return new MintBlob(sprites);
			// case EnemyType.Wolf:
			// 	sprites = Sprite.generateSpritesFromSpriteSheet(
			// 		images.get(ImageName.WolfWalk),
			// 		Wolf.WOLF_SPRITE_WIDTH,
			// 		Wolf.WOLF_SPRITE_WIDTH
			// 	)
			// 	return new Wolf(sprites);
		}
	}
}
