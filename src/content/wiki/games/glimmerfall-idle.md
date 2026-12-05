---
title: "GlimmerFall Idle"
description: "The squad-based idle RPG: assign Entities to Node squads, bank memories offline and return to a fuller ledger at level 99."
category: games
kind: "Idle RPG"
firstAppearance: "Dual Launch, December 5, 2026"
stats:
  - label: "Platform"
    value: "Browser and mobile web"
  - label: "Format"
    value: "Squad-based idle / incremental"
  - label: "Level cap"
    value: "99"
  - label: "Core loop"
    value: "Node tending and offline memory yield"
  - label: "Site"
    value: "idle.glimmerfall.online"
  - label: "Repository"
    value: "github.com/EWilliamHertz/glimmerfall-idle"
  - label: "Stack"
    value: "TypeScript"
tags:
  - idle
  - companion
  - squads
related:
  - label: "Entity Archive"
    href: "/entities/"
  - label: "GlimmerFall Online"
    href: "/wiki/games/glimmerfall-online/"
  - label: "GlimmerFall TCG"
    href: "/wiki/games/glimmerfall-tcg/"
  - label: "The Crystal Heart"
    href: "/wiki/universe/crystal-heart/"
sortOrder: 22
---

**GlimmerFall Idle** is the idle companion game of the franchise, hosted at *idle.glimmerfall.online* and public on GitHub as **glimmerfall-idle**, a TypeScript project. It is set in the same canon as [[GlimmerFall Online]] and the [[GlimmerFall TCG]], but its design is intentionally low-attention: the player builds **squads** of Entities, assigns them to a **Glimmer Node**, and returns to a ledger of memories recovered while away.

## The loop

A squad has four slots and fights on its own. The player's decisions are made before the session, not during it:

- **Which Entities** fill the four slots, drawn from the 151 of the First Edition.
- **Which Node** the squad tends, each with its own yield curve and encounter table.
- **When to reset** the squad, trading accumulated memories for a higher Node tier.

Combat resolves automatically and the squad levels toward the cap of 99. The interesting choice is composition: a squad of four Breakers clears waves quickly but resets on the first Bulwark, while a mixed squad earns less per minute and keeps running overnight. Every Entity dossier in the [[/entities|Entity Archive]] lists the squad slot and yield it contributes.

## Relationship to the other games

Idle is the network's low-attention layer. It shares the Entity roster and the memory economy with [[GlimmerFall Online]], but not its action combat or its social systems. The studio has described it as the game a player checks between sessions of the other five, and the design reflects that: no timed events, no fail state, no penalty for being away.

Its soundtrack draws on the [[Master Realm OST]], with at least one original arrangement.

## Archive status

Confirmed: the browser/mobile-web platform, the level-99 squad framing, the Entity roster, the Node-tending premise and the public repository.

Unconfirmed: prestige systems, the full Node list, monetisation and whether the planned [[GlimmerFall Online]] AetherSwap integration has shipped.
