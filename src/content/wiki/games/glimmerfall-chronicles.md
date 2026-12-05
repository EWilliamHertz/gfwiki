---
title: "GlimmerFall Chronicles"
description: "The charge-turn-battle JRPG: a ten-chapter, Final-Fantasy-style retelling of the Fractured Nexus, with the 151 Entities as party members and enemies."
category: games
kind: "Turn-based JRPG"
firstAppearance: "GlimmerFall Universe Network, December 5, 2026"
stats:
  - label: "Platform"
    value: "Browser"
  - label: "Format"
    value: "Charge-turn-battle JRPG"
  - label: "Chapters"
    value: "10"
  - label: "Combat"
    value: "CTB (charge turn battle)"
  - label: "Site"
    value: "jrpg.glimmerfall.online"
  - label: "Repository"
    value: "github.com/EWilliamHertz/GlimmerFallRPG"
  - label: "Stack"
    value: "TypeScript / Next.js"
tags:
  - jrpg
  - ctb
  - turn-based
  - browser
related:
  - label: "The Fractured Nexus (manga)"
    href: "/wiki/manga/the-fractured-nexus/"
  - label: "Entity Archive"
    href: "/entities/"
  - label: "GlimmerFall: Crypts"
    href: "/wiki/games/glimmerfall-crypts/"
  - label: "Eight Classes"
    href: "/wiki/classes/eight-classes/"
sortOrder: 24
---

**GlimmerFall Chronicles** (full title *GlimmerFall: Chronicles of the Fractured Nexus*) is the network's turn-based JRPG, played in the browser at *jrpg.glimmerfall.online*. It is built in the Final Fantasy tradition: a party of four, a charge-turn-battle (CTB) queue, ten chapters, and a story that retells the same arc as the [[manga|Fractured Nexus manga]] from the party's side of the Caldera.

The game is public on GitHub as **GlimmerFallRPG**, a TypeScript and Next.js project. Its repository carries the four Covenant emblems used across the network - the same Solari, Umbri, Terra and Aether files that the Codex uses.

## Combat

Chronicles uses **CTB**: every combatant fills a turn clock at a rate set by speed, and the queue is visible before anyone acts. There are no random turn orders. A faster unit simply gets more turns, and the player's job is to spend those turns on the right target before the enemy's clock fills.

The design consequences are the ones the subgenre is known for:

- **Haste and slow are the strongest effects in the game**, because they change how many turns a unit gets rather than how much damage each turn deals.
- **Defence is a timing decision**, not a stat check. Guarding on the turn a heavy attack lands is worth more than any armour value.
- **Break windows** carry over from [[GlimmerFall Online]]: a boss telegraphs a pattern, the party interrupts it, and the damage phase opens.

The 151 card Entities appear on both sides of the queue. Each Entity dossier in the [[/entities|Entity Archive]] lists the chapter it fields in, its CTB role and how its printed keyword translates into turn-clock behaviour - Bulwarks taunt and stack guard, Skirmishers act twice before the tank, Breakers wind up and remove guard, Siphons drain MP back to the enemy party.

## Structure

The campaign runs ten chapters, mirroring the manga's three arcs: **Embers** (Chapters 1-3), **Debts** (4-6) and **Convergence** (7-10). Each chapter is a dungeon with a party of four drawn from the four Covenants, and the chapter boss is a Wild Echo of one of the party - the game's way of teaching the CTB queue through a mirror match.

Progression is class-based rather than card-based: the party's classes are the eight canonical classes of [[Eight Classes]], and Entities are recruited as guest units rather than collected. There is no deck building, no gacha and no card pack economy. The TCG and the JRPG share a bestiary, not a monetisation model.

## Development

The repository is public and active: `EWilliamHertz/GlimmerFallRPG` on GitHub, with separate `client`, `server`, `shared`, `data`, `canon`, `locales` and `scripts` packages. The presence of a `canon` directory is notable - the game reads the same universe reference the Codex is built from, which is why its factions, plates and chapter structure line up with the other five worlds.

The game is browser-first and keyboard-friendly, in keeping with the network's no-download policy.

## Relationship to the other games

- [[GlimmerFall Online]] is the action-MMORPG reading of the same world; Chronicles is the turn-based one.
- [[GlimmerFall: Crypts]] is the run-based roguelike; Chronicles is the fixed-cast story.
- The [[GlimmerFall TCG]] is the collectible reading; Chronicles is where the Entities get dialogue.
- The [[manga|Fractured Nexus manga]] is the canonical sequence of events; Chronicles is the playable retelling.

## Archive status

Confirmed: the title, the CTB system, the ten-chapter structure, the Final-Fantasy-style framing, the browser platform and the public repository.

Unconfirmed: the exact chapter titles used in-game, the full guest-Entity roster and post-launch content plans.
