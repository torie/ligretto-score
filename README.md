# Ligretto score keeper

A score keeper for the card games Ligretto and Omvendt Spillet. It runs in the browser, works offline, and keeps scores on the device.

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

## Run locally

```
python3 -m http.server
```

There is no build step. GitHub Pages serves the files from the root of `main`.

Fonts: Lilita One and Figtree, SIL Open Font License 1.1.

This is an unofficial fan project. It has no connection to the publisher of Ligretto.
