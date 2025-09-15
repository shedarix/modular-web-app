console.log('app worked');

import Game, { GameSavingData, readGameSaving as loadGame, writeGameSaving as saveGame } from './game';

const game = new Game();
game.start();

const savingData = new GameSavingData({ level: 1, score: 100 });
loadGame();
saveGame();