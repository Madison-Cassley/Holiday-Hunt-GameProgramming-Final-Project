import Input from '../../../lib/Input.js';
import State from '../../../lib/State.js';
import GameStateName from '../../enums/GameStateName.js';
import SoundName from '../../enums/SoundName.js';
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	context,
	input,
	sounds,
	stateMachine,
} from '../../globals.js';
import Dungeon from '../../objects/Dungeon.js';

export default class VictoryState extends State {
	/**
	 * Displays a game over screen where the player
	 * can press enter to go back to the title screen.
	 */
	constructor() {
		super();
	}

	enter() {
		sounds.stop(SoundName.Jolly);
		sounds.play(SoundName.Victory);
	}

	update() {
		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(GameStateName.Transition, {
				fromState: this,
				toState: stateMachine.states[GameStateName.WeaponSelect],
			});
		}
		if (input.isKeyPressed(Input.KEYS.ESCAPE)) {
			stateMachine.change(GameStateName.Transition, {
				fromState: this,
				toState: stateMachine.states[GameStateName.TitleScreen],
			});
		}
	}

	render() {
		const room = Dungeon.currentRoom;
		context.font = '60px Christmas';
		context.fillStyle = 'green';
		context.textBaseline = 'middle';
		context.textAlign = 'center';
		context.fillText('You Made It!', CANVAS_WIDTH / 2, 80);
		context.font = '15px Daydream ';
		context.fillStyle = 'gold';
		context.fillText(
			`Final Score: ${room.player.score}`,
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 100
		);

		//End message
		if(room.player.score <= 9){
			context.font = '11px Daydream ';
			context.fillStyle = 'crimson';
			context.fillText(
				'You can do better than that...',
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 70
			);

			context.fillStyle = 'white';
			context.font = '7px Daydream ';
			context.fillText(
			'press ENTER to try again...which you should',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40
			);
			
			context.fillText(
				'press ESCAPE to go back to the main menu COWARD',
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 20
			);
			
		} else if(room.player.score <= 19 && room.player.score > 9){
			context.fillStyle = 'yellow';
			context.fillText(
				'Alright...not bad',
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 70
			);

			context.fillStyle = 'white';
			context.font = '7px Daydream ';
			context.fillText(
			'press ENTER to try again',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40
			);
			
			context.fillText(
				'press ESCAPE to back to the main menu',
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 20
			);

		} else{
			context.fillStyle = 'green';
			context.fillText(
				'You are great at this!',
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 70
			);

			context.fillStyle = 'white';
			context.font = '7px Daydream ';
			context.fillText(
			'press ENTER to try again (are you an overachiever?)',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40
			);
			
			context.fillText(
				'press ESCAPE to go back to the main menu, take a break',
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 20
			);
		}
		
		
		
	}
}

