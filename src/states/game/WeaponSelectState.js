import Input from '../../../lib/Input.js';
import State from '../../../lib/State.js';
import GameStateName from '../../enums/GameStateName.js';
import ImageName from '../../enums/ImageName.js';
import SoundName from '../../enums/SoundName.js';
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	context,
	images,
	input,
	sounds,
	stateMachine,
	timer,
} from '../../globals.js';
import Player from '../../entities/Player.js'

export default class WeaponSelectState extends State {
	/**
	 * Displays a screen where the player
	 * can press enter to start a new game.
	 */
	constructor() {
        super();
        this.weapons = ['Bow', 'Crossbow', 'Spear', 'Sword']; // List of weapons
        this.selectedIndex = 0; // Currently selected weapon index
    }

	enter() {
	}

	exit() {
		sounds.stop(SoundName.Select);
	}

	update(dt) {
		timer.update(dt);

        // Navigate through weapon options
        if (input.isKeyPressed(Input.KEYS.ARROW_UP)) {
            this.selectedIndex = (this.selectedIndex - 1 + this.weapons.length) % this.weapons.length;
            sounds.play(SoundName.Select);
        } else if (input.isKeyPressed(Input.KEYS.ARROW_DOWN)) {
            this.selectedIndex = (this.selectedIndex + 1) % this.weapons.length;
            sounds.play(SoundName.Select);
        }

        // Select weapon and move to the next state
        if (input.isKeyPressed(Input.KEYS.ENTER)) {
            stateMachine.change(GameStateName.Transition, {
                fromState: this,
                toState: stateMachine.states[GameStateName.Play],
                toStateEnterParameters: { selectedWeapon: this.weapons[this.selectedIndex] },
            });
        }
	}

	render() {
		// Render title
        context.font = '30px Daydream';
        context.fillStyle = 'white';
        context.textBaseline = 'top';
        context.textAlign = 'center';
        context.fillText('Weapon Select', CANVAS_WIDTH / 2, 0);

        // Render weapon options
        context.font = '10px Daydream';
        context.textBaseline = 'middle';
        this.weapons.forEach((weapon, index) => {
            context.fillStyle = index === this.selectedIndex ? 'yellow' : 'white';
            context.fillText(weapon, CANVAS_WIDTH / 2, 55 + index * 30);
        });

        // Render instructions
        context.font = '13px Daydream';
        context.fillStyle = 'white';
        context.fillText('Arrow keys to choose', CANVAS_WIDTH / 2, CANVAS_HEIGHT - 30);
        context.fillText('Enter to select', CANVAS_WIDTH / 2, CANVAS_HEIGHT - 10);
	}
}