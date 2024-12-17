import Input from '../../../lib/Input.js';
import State from '../../../lib/State.js';
import GameStateName from '../../enums/GameStateName.js';
import SoundName from '../../enums/SoundName.js';
import Dungeon from '../../objects/Dungeon.js';
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	context,
	input,
	sounds,
	stateMachine,
} from '../../globals.js';

export default class GameOverState extends State {
	/**
	 * Displays a game over screen where the player
	 * can press enter to go back to the title screen.
	 */
	constructor() {
		super();
	}

	enter() {
		sounds.stop(SoundName.Jolly);
		sounds.play(SoundName.GameOver);
	}

	update() {
		// if (input.isKeyPressed(Input.KEYS.ENTER)) {
		// 	stateMachine.change(GameStateName.Transition, {
		// 		fromState: this,
		// 		toState: stateMachine.states[GameStateName.WeaponSelect],
		// 	});
		// }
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
		context.fillStyle = 'crimson';
		context.textBaseline = 'middle';
		context.textAlign = 'center';
		context.fillText('You Died', CANVAS_WIDTH / 2, 80);
		context.font = '15px Daydream ';
		context.fillStyle = 'gold';
		context.fillText(
			`Final Score: ${room.player.score}`,
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 90
		);

		context.font = '11px Daydream ';
		context.fillStyle = 'crimson';
		context.fillText(
			'You can do better than that...',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 70
		);

		context.fillStyle = 'white';
		context.font = '7px Daydream ';
		// context.fillText(
		// 	'press ENTER to try again...which you should',
		// 	CANVAS_WIDTH / 2,
		// 	CANVAS_HEIGHT - 40
		// );
			
		context.fillText(
			'press ESCAPE to go back to the main menu...',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 20
		);
	}
}

