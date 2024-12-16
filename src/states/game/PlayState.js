import State from "../../../lib/State.js";
import Debug from '../../../lib/Debug.js';
import Player from '../../entities/Player.js';
import GameStateName from '../../enums/GameStateName.js';
import SoundName from '../../enums/SoundName.js';
import {sounds, stateMachine, timer, debug } from '../../globals.js';
import Dungeon from '../../objects/Dungeon.js';
import UserInterface from '../../services/UserInterface.js';
import WeaponSelectState from "./WeaponSelectState.js";

export default class PlayState extends State {
	constructor() {
		super();

		this.player = new Player();
		this.dungeon = new Dungeon(this.player);
		this.userInterface = new UserInterface(this.player);
	}	

	enter(weapons) {
		this.player.reset();
		this.player.weapon = weapons.selectedWeapon;
		this.dungeon = new Dungeon(this.player);
		//sounds.play(SoundName.Jolly);
	}

	exit() {
		//sounds.stop(SoundName.Jolly);
	}

	update(dt) {
		debug.update();
		this.dungeon.update(dt);
		timer.update(dt);

		if (this.player.isDead) {
			stateMachine.change(GameStateName.Transition, {
				fromState: this,
				toState: stateMachine.states[GameStateName.GameOver],
			});
		}
	}

	render() {
		this.dungeon.render();
		this.userInterface.render();
	}
}