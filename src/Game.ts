enum PlayerSymbol {
    X = 'X',
    O = 'O',
    EMPTY = ' ',
}
  
  const FIRST_PLAYER = PlayerSymbol.X;
  const EMPTY_TILE = PlayerSymbol.EMPTY;
  const ERROR_FIRST_PLAYER = 'Invalid first player';
  const ERROR_REPEAT_PLAYER = 'Invalid next player';
  const ERROR_POSITION_TAKEN = 'Invalid position';
  
  const BOARD_SIZE = 3;
  
  interface Tile {
    X: number;
    Y: number;
    Symbol: PlayerSymbol;
  }
  
  class Board {
    private _plays: Tile[] = [];
  
    constructor() {
      for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
          this._plays.push({ X: i, Y: j, Symbol: PlayerSymbol.EMPTY });
        }
      }
    }
  
    public TileAt(x: number, y: number): Tile {
      return this._plays.find((t: Tile) => t.X === x && t.Y === y)!;
    }
  
    public AddTileAt(symbol: PlayerSymbol, x: number, y: number): void {
      const tile = this.TileAt(x, y);
      tile.Symbol = symbol;
    }
  
    public isWinningLine(positions: [number, number][]): boolean {
      const symbols = positions.map(([x, y]) => this.TileAt(x, y).Symbol);
      return (
        symbols.every((s) => s !== PlayerSymbol.EMPTY) &&
        symbols.every((s) => s === symbols[0])
      );
    }
  
    public getWinningSymbol(positions: [number, number][]): PlayerSymbol {
      return this.TileAt(positions[0][0], positions[0][1]).Symbol;
    }
  }
  
  export class Game {
    private _lastSymbol: PlayerSymbol = PlayerSymbol.EMPTY;
    private _board: Board = new Board();
  
    public Play(symbol: PlayerSymbol, x: number, y: number): void {
      const tile = this._board.TileAt(x, y);
  
      if (this.isFirstMove() && symbol !== FIRST_PLAYER) {
        throw new Error(ERROR_FIRST_PLAYER);
      }
  
      if (symbol === this._lastSymbol) {
        throw new Error(ERROR_REPEAT_PLAYER);
      }
  
      if (tile.Symbol !== EMPTY_TILE) {
        throw new Error(ERROR_POSITION_TAKEN);
      }
  
      this._lastSymbol = symbol;
      this._board.AddTileAt(symbol, x, y);
    }
  
    private isFirstMove(): boolean {
      return this._lastSymbol === PlayerSymbol.EMPTY;
    }
  
    public Winner(): PlayerSymbol {
      // Check all rows
      for (let i = 0; i < BOARD_SIZE; i++) {
        const row = Array.from({ length: BOARD_SIZE }, (_, j) => [i, j] as [number, number]);
        if (this._board.isWinningLine(row)) {
          return this._board.getWinningSymbol(row);
        }
      }
  
      // Check all columns
      for (let j = 0; j < BOARD_SIZE; j++) {
        const col = Array.from({ length: BOARD_SIZE }, (_, i) => [i, j] as [number, number]);
        if (this._board.isWinningLine(col)) {
          return this._board.getWinningSymbol(col);
        }
      }
  
      // Check diagonals
      const diag1 = Array.from({ length: BOARD_SIZE }, (_, i) => [i, i] as [number, number]);
      const diag2 = Array.from({ length: BOARD_SIZE }, (_, i) => [i, BOARD_SIZE - 1 - i] as [number, number]);
  
      if (this._board.isWinningLine(diag1)) {
        return this._board.getWinningSymbol(diag1);
      }
  
      if (this._board.isWinningLine(diag2)) {
        return this._board.getWinningSymbol(diag2);
      }
  
      return PlayerSymbol.EMPTY;
    }
  }
  