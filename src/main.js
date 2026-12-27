import './style.css';
import { Game } from './game/Game.js';

const canvas = document.querySelector('#game');
const ui = document.querySelector('#ui');
const game = new Game(canvas, ui);
game.showMenu();
