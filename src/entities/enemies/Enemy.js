import { getRandomPositiveInteger } from '../../../lib/Random.js';
import StateMachine from '../../../lib/StateMachine.js';
import EnemyStateName from '../../enums/EnemyStateName.js';
import SoundName from '../../enums/SoundName.js';
import { sounds } from '../../globals.js';
import Room from '../../objects/Room.js';
import Tile from '../../objects/Tile.js';
import EnemyIdlingState from '../../states/enemy/EnemyIdlingState.js';
import EnemyWalkingState from '../../states/enemy/EnemyWalkingState.js';
import GameEntity from '../GameEntity.js';
import Heart from '../../objects/Heart.js';
import Dungeon from '../../objects/Dungeon.js';
import Vector from '../../../lib/Vector.js';
import Speed from '../../objects/Speed.js';
import Player from '../../entities/Player.js';

export default class Enemy extends GameEntity {
	static WIDTH = 16;
	static HEIGHT = 16;
	static POINTS = 1;
	

	/**
	 * The enemy characters in the game that randomly
	 * walk around the room and can damage the player.
	 */
	constructor(sprites) {
		super();

		this.sprites = sprites;
		this.position.x = getRandomPositiveInteger(
			Room.LEFT_EDGE,
			Room.RIGHT_EDGE - Tile.TILE_SIZE
		);
		this.position.y = getRandomPositiveInteger(
			Room.TOP_EDGE,
			Room.BOTTOM_EDGE - Tile.TILE_SIZE
		);
		this.dimensions.x = Enemy.WIDTH;
		this.dimensions.y = Enemy.HEIGHT;
	}

	receiveDamage(damage) {
		this.health -= damage;
		sounds.play(SoundName.EnemyDeath);
		const heartDropChance = 0.2;
		const speedDropChance = 0.1;
		const rooms = Dungeon.currentRoom
		rooms.player.addPoints(Enemy.POINTS);

		if(Math.random() < speedDropChance && !this.isDead){
			//DROP SPEED POWER UP HERE
			const currentXplus = this.position.x + 2;
			const currentYplus = this.position.y + 10;

			const speed = new Speed(
				new Vector(Speed.WIDTH, Speed.HEIGHT),
				new Vector(currentXplus,currentYplus)
			);

			const room = Dungeon.currentRoom;
			room.objects.push(speed);
		}

		if(Math.random() < heartDropChance && !this.isDead){
			//DROP HEART HERE
			const currentX = this.position.x;
			const currentY = this.position.y;
			
			const heart = new Heart(
			new Vector(Heart.WIDTH, Heart.HEIGHT),
			new Vector(currentX,currentY)
			); 

			const room = Dungeon.currentRoom;
			room.objects.push(heart);
		}
	}


	initializeStateMachine(animations) {
		const stateMachine = new StateMachine();

		stateMachine.add(
			EnemyStateName.Idle,
			new EnemyIdlingState(this, animations[EnemyStateName.Idle])
		);
		stateMachine.add(
			EnemyStateName.Walking,
			new EnemyWalkingState(this, animations[EnemyStateName.Walking])
		);

		stateMachine.change(EnemyStateName.Walking);

		return stateMachine;
	}
}
