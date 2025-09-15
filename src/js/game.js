import Character from './domain';

class Game {
  start() {
    console.log('game started');
  }
}

class GameSavingData {
  constructor(data) {
    this.data = data;
  }
}

function readGameSaving() {
  console.log('Reading game saving...');
}

function writeGameSaving() {
  console.log('Writing game saving...');
}

export default Game;
export { GameSavingData, readGameSaving, writeGameSaving };