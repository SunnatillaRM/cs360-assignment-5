Based on https://github.com/AgileTechPraxis/CodeSmells
All credits to their authors

# Code Smells Kata

**Smelly Tic Tac Toe**

We created a very smelly implementation of TicTacToe. There are quite a few code smells in the implementation: 

* Primitive obsession
* Feature envy
* Data class
* Message chain
* Long method
* Comments
* Long parameter list
* Shotgun surgery
* Duplicated code
* Large class
* Divergent change
* Data clump
* Lazy class
* Dead code

Start by identifying the smells and then slowly refactor the code. Remember to keep the tests passing at all times during the refactor. It's ok to revert back to a previous working state at any moment.

---------------------------------------------------------------------------------------------------------

 * Winner method (lines 27 - 67) is a **Bloater** method with horrifying 40 lines (including breaks) of code. Some of its logic was further rewritten using multiple methods (primarily **Extracion**).
 * Not only that, but the logic inside is repeated 3 times - just a **Dispensable** meaningless code. Some of that logic was **Extracted** into a helper isWinningLine.
 * Another problem is the lack of logic. The original code doesn't check for colums and diagonals, which is a fatal mistake for TTT game. The exact category of "code smell" wasn't identified - let's just call it **Incomplete Logic**. The methods were added later reusing isWinningLine.
 * "X", "O" and " " are used on multiple occasions. Not only they are presented as magic symbols, but also have no restictions/specifications when they have to be the only possible tale states. They are clearly **Dispensables**. They were replaced with enums.
 * 3 is another magic number with no clear meaning behind it. We know it's TTT board size (3 by 3), but it's still used everywhere in the code, clearly showing that it's a **Dispensable**. Thus, it was replaced by constant BOARD_SIZE.