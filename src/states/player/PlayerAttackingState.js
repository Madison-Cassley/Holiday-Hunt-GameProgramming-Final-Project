import Animation from '../../../lib/Animation.js';
import State from '../../../lib/State.js';
import Player from '../../entities/Player.js';
import Direction from '../../enums/Direction.js';
import PlayerStateName from '../../enums/PlayerStateName.js';
import SoundName from '../../enums/SoundName.js';
import {sounds} from '../../globals.js'

export default class PlayerAttackingState extends State {
    /**
	 * In this state, the player swings their weapon of choice out in
	 * front of them. This creates a temporary hitbox that
	 * enemies can potentially collide into.
	 *
	 * @param {Player} player
	 */
    constructor(player) {
		super();

		this.player = player;

		this.animation = {
			[Direction.Up]: new Animation([12,13,14,15,16,17], 0.1, 1),
			[Direction.Down]: new Animation([6,7,8,9,10,11], 0.1, 1),
			[Direction.Left]: new Animation([18,19,20,21,22,23], 0.1, 1),
			[Direction.Right]: new Animation([0,1,2,3,4,5], 0.1, 1),
		};
	}

    enter() {
		sounds.play(SoundName.Weapon);
        if(this.player.weapon === 'Sword'){
            //this.player.positionOffset = { x: 0, y: 0 };
		    this.player.sprites = this.player.swordSwingingSprites;
		    this.player.currentAnimation = this.animation[this.player.direction];
        } else if(this.player.weapon === 'Spear'){
            this.player.sprites = this.player.spearStabbingSprites;
            this.player.currentAnimation = this.animation[this.player.direction];
        } else if(this.player.weapon === 'Bow'){
            this.player.sprites = this.player.bowShootingSprites;
            this.player.currentAnimation = this.animation[this.player.direction];
        } else{
            this.player.sprites = this.player.crossbowShootingSprites;
            this.player.currentAnimation = this.animation[this.player.direction];
        }
	}

    exit() {
		this.player.weaponHitbox.set(0, 0, 0, 0);
	}
    update() {
		// Idle once one sword swing animation cycle has been played.
		if (this.player.currentAnimation.isDone()) {
			this.player.currentAnimation.refresh();
			this.player.changeState(PlayerStateName.Idle);
		}

		/**
		 * Only set the sword's hitbox halfway through the animation.
		 * Otherwise, it will look like the enemy died as soon as the
		 * animation started which visually doesn't really make sense.
		 */
		if (this.player.currentAnimation.isHalfwayDone() && this.player.weapon === 'Sword') {
			this.setSwordHitbox();
        } else if (this.player.currentAnimation.isHalfwayDone() && this.player.weapon === 'Spear'){
            this.setSpearHitbox();
        } else if (this.player.currentAnimation.getCurrentFrame() === 4 
			|| this.player.currentAnimation.getCurrentFrame() === 9
			|| this.player.currentAnimation.getCurrentFrame() === 15
			|| this.player.currentAnimation.getCurrentFrame() === 22
			&& this.player.weapon === 'Bow'){
				this.setBowHitbox();
		} else if(this.player.currentAnimation.getCurrentFrame() === 4 
			|| this.player.currentAnimation.getCurrentFrame() === 9
			|| this.player.currentAnimation.getCurrentFrame() === 15
			|| this.player.currentAnimation.getCurrentFrame() === 22
			&& this.player.weapon === 'Crossbow') {
				this.setCrossbowHitbox();
		}
        
	}

    /**
	 * Creates a hitbox based the player's position and direction.
	 */
	setSwordHitbox() {
		let hitboxX, hitboxY, hitboxWidth, hitboxHeight;

		// The magic numbers here are to adjust the hitbox offsets to make it line up with the sword animation.
		if (this.player.direction === Direction.Left) {
			hitboxWidth = this.player.dimensions.x / 2;
			hitboxHeight = this.player.dimensions.x;
			hitboxX = this.player.position.x - hitboxWidth;
			hitboxY = this.player.position.y + this.player.dimensions.y / 2;
		}
		else if (this.player.direction === Direction.Right) {
			hitboxWidth = this.player.dimensions.x / 2;
			hitboxHeight = this.player.dimensions.x;
			hitboxX = this.player.position.x + this.player.dimensions.x;
			hitboxY = this.player.position.y + this.player.dimensions.y / 2;
		}
		else if (this.player.direction === Direction.Up) {
			hitboxWidth = this.player.dimensions.x;
			hitboxHeight = this.player.dimensions.x / 2;
			hitboxX = this.player.position.x;
			hitboxY = this.player.position.y;
		}
		else {
			hitboxWidth = this.player.dimensions.x;
			hitboxHeight = this.player.dimensions.x / 2;
			hitboxX = this.player.position.x;
			hitboxY = this.player.position.y + this.player.dimensions.y + 4;
		}

		this.player.weaponHitbox.set(hitboxX, hitboxY, hitboxWidth, hitboxHeight);
	}

    setSpearHitbox() {
		let hitboxX, hitboxY, hitboxWidth, hitboxHeight;

		// The magic numbers here are to adjust the hitbox offsets to make it line up with the spear length
		if (this.player.direction === Direction.Left) {
			hitboxWidth = 8;
			hitboxHeight = 8;
			hitboxX = this.player.position.x - 15;
			hitboxY = this.player.position.y + 13;
		}
		else if (this.player.direction === Direction.Right) {
			hitboxWidth = this.player.dimensions.x / 2;
			hitboxHeight = this.player.dimensions.x / 2;
			hitboxX = this.player.position.x + 22;
			hitboxY = this.player.position.y + 13;
		}
		else if (this.player.direction === Direction.Up) {
			hitboxWidth = this.player.dimensions.x /2;
			hitboxHeight = this.player.dimensions.x / 2;
			hitboxX = this.player.position.x + 3;
			hitboxY = this.player.position.y - 5;
		}
		else {
			hitboxWidth = this.player.dimensions.x / 2;
			hitboxHeight = this.player.dimensions.x / 2;
			hitboxX = this.player.position.x + 3;
			hitboxY = this.player.position.y + this.player.dimensions.y + 13;
		}

		this.player.weaponHitbox.set(hitboxX, hitboxY, hitboxWidth, hitboxHeight);
	}

	setBowHitbox() {
		let hitboxX, hitboxY, hitboxWidth, hitboxHeight;

		// The magic numbers here are to adjust the hitbox offsets to make it line up the arrow in the sprite
		if (this.player.direction === Direction.Left) {
			hitboxWidth = 25;
			hitboxHeight = this.player.dimensions.x /2;
			hitboxX = this.player.position.x - 30;
			hitboxY = this.player.position.y + 10;
		}
		else if (this.player.direction === Direction.Right) {
			hitboxWidth = 25;
			hitboxHeight = this.player.dimensions.x / 2;
			hitboxX = this.player.position.x + 20;
			hitboxY = this.player.position.y + 10;
		}
		else if (this.player.direction === Direction.Up) {
			hitboxWidth = this.player.dimensions.x / 2;
			hitboxHeight = this.player.dimensions.x + 2;
			hitboxX = this.player.position.x + 3;
			hitboxY = this.player.position.y - 15;
		}
		else{
			hitboxWidth = this.player.dimensions.x / 2;
			hitboxHeight = this.player.dimensions.x + 2;
			hitboxX = this.player.position.x + 5;
			hitboxY = this.player.position.y + this.player.dimensions.y + 8;
		}

		this.player.weaponHitbox.set(hitboxX, hitboxY, hitboxWidth, hitboxHeight);
	}

	setCrossbowHitbox() {
		let hitboxX, hitboxY, hitboxWidth, hitboxHeight;

		// The magic numbers here are to adjust the hitbox offsets to make it line up the arrow in the sprite
		if (this.player.direction === Direction.Left) {
			hitboxWidth = 16;
			hitboxHeight = 10;
			hitboxX = this.player.position.x - 20;
			hitboxY = this.player.position.y + 10;
		}
		else if (this.player.direction === Direction.Right) {
			hitboxWidth = 0;
			hitboxHeight = 0;
			hitboxX = this.player.position.x + 20;
			hitboxY = this.player.position.y + 10;
		}
		else if (this.player.direction === Direction.Up) {
			hitboxWidth = this.player.dimensions.x;
			hitboxHeight = 0;
			hitboxX = this.player.position.x + 3;
			hitboxY = this.player.position.y - 3;
		}
		else{
			hitboxWidth = this.player.dimensions.x;
			hitboxHeight = 10;
			hitboxX = this.player.position.x + 5;
			hitboxY = this.player.position.y + this.player.dimensions.y + 15;
		}

		this.player.weaponHitbox.set(hitboxX, hitboxY, hitboxWidth, hitboxHeight);
	}
}