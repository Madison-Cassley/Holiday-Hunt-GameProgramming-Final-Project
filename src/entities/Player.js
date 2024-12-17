import GameEntity from './GameEntity.js';
import { context, DEBUG, images, sounds, timer } from '../globals.js';
import StateMachine from '../../lib/StateMachine.js';
import PlayerWalkingState from '../states/player/PlayerWalkingState.js';
import PlayerIdlingState from '../states/player/PlayerIdlingState.js';
import PlayerStateName from '../enums/PlayerStateName.js';
import Hitbox from '../../lib/Hitbox.js';
import ImageName from '../enums/ImageName.js';
import Sprite from '../../lib/Sprite.js';
import Room from '../objects/Room.js';
import Direction from '../enums/Direction.js';
import SoundName from '../enums/SoundName.js';
import WeaponSelectState from '../states/game/WeaponSelectState.js';
import PlayerAttackingState from '../states/player/PlayerAttackingState.js';

export default class Player extends GameEntity {
	static WIDTH = 16; //32 by 32, HitBox
	static HEIGHT = 16;
	static WEAPON = null;
	static WALKING_SPRITE_WIDTH = 80; 
	static WALKING_SPRITE_HEIGHT = 80; 
	static SWORD_SWINGING_SPRITE_WIDTH = 80; 
	static SWORD_SWINGING_SPRITE_HEIGHT = 80; 
	static SPEAR_STAB_SPRITE_WIDTH = 80;
	static SPEAR_STAB_SPRITE_HEIGHT = 80;
	static BOW_SHOOT_SPRITE_WIDTH = 80;
	static BOW_SHOOT_SPRITE_HEIGHT = 80;
	static CRBOW_SHOOT_SPRITE_WIDTH = 80;
	static CRBOW_SHOOT_SPRITE_HEIGHT = 80;
	static INVULNERABLE_DURATION = 1.5; 
	static INVULNERABLE_FLASH_INTERVAL = 0.1;
	static MAX_SPEED = 200;
    static NORMAL_SPEED = 80;
	static MAX_HEALTH = 6;  
	


	/**
	 * The hero character the player controls in the map.
	 * Has the ability to swing a sword to kill enemies
	 * and will collide into objects that are collidable.
	 */
	constructor() {
		super();

		this.walkingSprites = Sprite.generateSpritesFromSpriteSheet(
			images.get(ImageName.PlayerWalk),
			Player.WALKING_SPRITE_WIDTH,
			Player.WALKING_SPRITE_HEIGHT
		);
		this.swordSwingingSprites = Sprite.generateSpritesFromSpriteSheet(
			images.get(ImageName.PlayerSword),
			Player.SWORD_SWINGING_SPRITE_WIDTH,
			Player.SWORD_SWINGING_SPRITE_HEIGHT
		);
		this.spearStabbingSprites = Sprite.generateSpritesFromSpriteSheet(
			images.get(ImageName.PlayerSpear),
			Player.SPEAR_STAB_SPRITE_WIDTH,
			Player.SPEAR_STAB_SPRITE_HEIGHT
		);
		this.bowShootingSprites = Sprite.generateSpritesFromSpriteSheet(
			images.get(ImageName.PlayerBow),
			Player.BOW_SHOOT_SPRITE_WIDTH,
			Player.BOW_SHOOT_SPRITE_HEIGHT
		);
		this.crossbowShootingSprites = Sprite.generateSpritesFromSpriteSheet(
			images.get(ImageName.PlayerCrossBow),
			Player.CRBOW_SHOOT_SPRITE_WIDTH,
			Player.CRBOW_SHOOT_SPRITE_HEIGHT
		)
		this.sprites = this.walkingSprites;

		/**
		 * Since the regular sprite and sword-swinging sprite are different dimensions,
		 * we need a position offset to make it look like one smooth animation when rendering.
		 */
		this.positionOffset = { x: -32, y: -26 };

		/**
		 * Start the sword's hitbox as nothing for now. Later, in the
		 * PlayerSwordSwingingState, we'll define the actual dimensions.
		 */
		this.weaponHitbox = new Hitbox(0, 0, 0, 0, 'blue');

		/**
		 * We don't want the hitbox for the player to be the size of the
		 * whole sprite. Instead, we want a much smaller area relative to
		 * the player's dimensions and position to be used to detect collisions.
		 */
		this.hitboxOffsets = new Hitbox(
			3,
			Player.HEIGHT,
			-6,
			-Player.HEIGHT + 6
		);
		this.position.x = Room.CENTER_X - Player.WIDTH / 2;
		this.position.y = Room.CENTER_Y - Player.HEIGHT / 2;
		this.dimensions.x = Player.WIDTH;
		this.dimensions.y = Player.HEIGHT;
		this.speed = Player.NORMAL_SPEED;
		this.totalHealth = Player.MAX_HEALTH;
		this.health = Player.MAX_HEALTH;
		this.isInvulnerable = false;
		this.alpha = 1;
		this.invulnerabilityTimer = null;
		this.stateMachine = this.initializeStateMachine();
		this.weapon = null;
		this.score = 0;
	}

	render() {
		context.save();

		context.globalAlpha = this.alpha;

		super.render(this.positionOffset);

		context.restore();

		if (DEBUG) {
			this.weaponHitbox.render(context);
		}
	}




	reset() {
		this.position.x = Room.CENTER_X - Player.WIDTH / 2;
		this.position.y = Room.CENTER_Y - Player.HEIGHT / 2;
		this.health = Player.MAX_HEALTH;
		this.isDead = false;
		this.speed = Player.NORMAL_SPEED;
		this.score = 0;
		this.isInvulnerable = false;
		this.alpha = 1;
		this.invulnerabilityTimer?.clear();
		this.direction = Direction.Down;
		this.stateMachine.change(PlayerStateName.Idle);
	}

	initializeStateMachine() {
		const stateMachine = new StateMachine();

		stateMachine.add(PlayerStateName.Walking, new PlayerWalkingState(this));
		stateMachine.add(PlayerStateName.Idle, new PlayerIdlingState(this));
		stateMachine.add(PlayerStateName.WeaponSwinging ,new PlayerAttackingState(this))
		stateMachine.change(PlayerStateName.Idle);

		return stateMachine;
	}

	heal(healthGain){
		this.health += healthGain;

		//If health is now over max health, bring it back to max health (can't heal more than max)
		if(this.health > Player.MAX_HEALTH){
			this.health = Player.MAX_HEALTH;
		}
	}

	speedUp(speedGain){
		this.speed += speedGain;

		//If speed is now over max speed, bring it back to max speed
		if(this.speed > Player.MAX_SPEED){
			this.speed = Player.MAX_SPEED;
		}
	}

	addPoints(points){
		this.score +=points;
	}

	receiveDamage(damage) {
		sounds.play(SoundName.Pain);
		this.health -= damage;
		if(this.score > 0){
			this.score -= 1;
		}
	}

	becomeInvulnerable() {
		this.isInvulnerable = true;
		this.invulnerabilityTimer = this.startInvulnerabilityTimer();
	}

	startInvulnerabilityTimer() {
		const action = () => {
			this.alpha = this.alpha === 1 ? 0.5 : 1;
		};
		const interval = Player.INVULNERABLE_FLASH_INTERVAL;
		const duration = Player.INVULNERABLE_DURATION;
		const callback = () => {
			this.alpha = 1;
			this.isInvulnerable = false;
		};

		return timer.addTask(action, interval, duration, callback);
	}
}