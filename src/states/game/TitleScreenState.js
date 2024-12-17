import State from "../../../lib/State.js";
import Input from "../../../lib/Input.js";
import GameStateName from "../../enums/GameStateName.js";
import ImageName from "../../enums/ImageName.js";
import SoundName from "../../enums/SoundName.js";
import{
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	context,
	images,
	input,
	sounds,
	stateMachine,
	timer,
}from '../../globals.js'

export default class TitleScreenState extends State {
	/**
	 * Displays a title screen where the player
	 * can press enter to start a new game.
	 */
	constructor() {
		super();
	}

	enter() {
		//sounds.play(SoundName.Music);
	}

	exit() {
		//sounds.stop(SoundName.Music);
	}

	update(dt) {
		timer.update(dt);

		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(GameStateName.Transition, {
				fromState: this,
				toState: stateMachine.states[GameStateName.WeaponSelect],
			});
		}
	}

	render() {
		images.render(ImageName.Background, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
		context.font = '60px Christmas';
		context.fillStyle = 'red';
		context.textBaseline = 'middle';
		context.textAlign = 'center';
		context.fillText('Holiday Hunt', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
		context.font = '6px Daydream';
		context.fillText(
			'collect items and avoid/kill the enemies to make it to the end!',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 20
		);
		context.font = '7px Daydream';
		context.fillText(
			'press enter to begin',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40
		);
	}
}
