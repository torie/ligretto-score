# Ligretto score keeper

A score keeper for Ligretto, Omvendt Spillet, Amerikaner, Casino and other card games. It runs in the browser, works offline, and keeps scores on the device.

## Install on an iPhone

1. Open the site in Safari.
2. Tap Share, then Add to Home Screen.

## Scoring

Each game keeps its own players and scores. Ligretto also counts the games won.

### Ligretto

Each card in the middle gives 1 point. Each card left in the Ligretto pile costs 2 points. The first player to reach the target wins. The default target is 99.

### Omvendt Spillet

There are two modes. Choose the mode before you start a game.

- **Points:** tap a player to give 1 point for a right answer. A target is optional. Without a target, the player with the most points wins when you end the game.
- **Most in a row:** one player answers until that player makes a mistake. Then the next player answers. Set the number of rounds before you start. Each player answers one time in each round. The app announces the player with the longest run after the last round.

### Amerikaner

For 3 to 6 players. Enter the bidder, the bid, the partner and the tricks that the other players took. The app calculates the tricks of the bidding side.

- If the bid is made, the bidder and the partner each get the bid as points. If the bid fails, they each lose the bid. A setting lets only the bidder lose.
- Each other player gets 1 point for each trick.
- The bid Amerikaner gives plus or minus 52 points.
- If everyone passes, you can play a round in which each trick costs 1 point.

The default target is 52.

### Casino

For 2 to 4 players or teams. The ten of diamonds gives 2 points. Each ace, each sweep, the two of spades, most cards, most spades and the last trick give 1 point. A tie for most cards or most spades gives no points. Settings change the points for most cards, most spades and the last trick. The default target is 21.

### Other game

Enter plain points for each player. Choose a target or no limit, and choose if the highest or the lowest score wins.

## Run locally

```
python3 -m http.server
```

There is no build step. GitHub Pages serves the files from the root of `main`.

Fonts: Lilita One and Figtree, SIL Open Font License 1.1.

This is an unofficial fan project. It has no connection to the publisher of Ligretto.
