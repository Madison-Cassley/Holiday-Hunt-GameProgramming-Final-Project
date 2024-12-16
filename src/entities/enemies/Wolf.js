import EnemyStateName from "../../enums/EnemyStateName.js";
import Enemy from "./Enemy.js";
import Direction from "../../enums/Direction.js";
import Animation from "../../../lib/Animation.js";
import Sprite from "../../../lib/Sprite.js";
import {images} from "../../globals.js";
import ImageName from "../../enums/ImageName.js";

export default class Wolf extends Enemy {
	static SPEED = 30;
    static WOLF_SPRITE_WIDTH = 48;
    static WOLF_SPRITE_HEIGHT = 48;

	constructor(sprites) {
        // this.sprites = Sprite.generateSpritesFromSpriteSheet(
        //     images.get(ImageName.WolfWalk),
        //     Wolf.WOLF_SPRITE_WIDTH,
        //     Wolf.WOLF_SPRITE_WIDTH
        // )
		super(sprites);

		this.hitboxOffsets.set(0, 45, 35, -40);
		this.speed = Wolf.SPEED;
        

		const animations = {
			[EnemyStateName.Idle]: {
				[Direction.Up]: new Animation([0], 1),
				[Direction.Down]: new Animation([7], 1),
				[Direction.Left]: new Animation([0], 1),
				[Direction.Right]: new Animation([7], 1),
			},
			[EnemyStateName.Walking]: {
				[Direction.Up]: new Animation([0,1,2,3,4,5,6], 0.1),
				[Direction.Down]: new Animation([7,8,9,10,11,12,13], 0.1),
				[Direction.Left]: new Animation([0,1,2,3,4,5,6], 0.1),
				[Direction.Right]: new Animation([7,8,9,10,11,12,13], 0.1),
			}
		};

		this.stateMachine = this.initializeStateMachine(animations);
	}
}
