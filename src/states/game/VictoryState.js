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

export default class VictoryState extends State {
	/**
	 * Displays a game over screen where the player
	 * can press enter to go back to the title screen.
	 */
	constructor() {
		super();
	}

	enter() {
		sounds.stop(SoundName.Music);
	}

	update() {
		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(GameStateName.Transition, {
				fromState: this,
				toState: stateMachine.states[GameStateName.TitleScreen],
			});
		}
	}

	render() {
		context.font = '50px Christmas';
		context.fillStyle = 'green';
		context.textBaseline = 'middle';
		context.textAlign = 'center';
		context.fillText('You made it to the end!', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
		context.font = '10px Daydream ';
		context.fillStyle = 'white';
		context.fillText(
			'press enter to go back to the main menu',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40
		);
	}
}

