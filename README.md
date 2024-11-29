# Final Project

-   [ ] Read the [project requirements](https://vikramsinghmtl.github.io/420-5P6-Game-Programming/project/requirements).
-   [ ] Replace the sample proposal below with the one for your game idea.
-   [ ] Get the proposal greenlit by Vik.
-   [ ] Place any assets in `assets/` and remember to update `src/config.json`.
-   [ ] Decide on a height and width inside `src/globals.js`. The height and width will most likely be determined based on the size of the assets you find.
-   [ ] Start building the individual components of your game, constantly referring to the proposal you wrote to keep yourself on track.
-   [ ] Good luck, you got this!

>Leaving this in my proposal so I can look back on it later to stay on track

---

# Sample Proposal - Christmas Adventure Game

## ✒️ Description

In this puzzle/adventure game, the player is tasked with collecting different christmas related items to proceed through different parts of a winter/christmas landscape. In order to reach the end, they must collect each item in each room and avoid monsters along the way. 

>I haven't decided on the "story" behind the game and why you need to collect items yet but it will not change how the code works

## 🕹️ Gameplay

Players begin with a short introduction with instruction on screen, they can start playing by pressing `Enter`. They will then be placed in the first room and have to start collecting the items (ranging from candycanes/presents/snowballs things like that). Once every item in the room is collected, the door will open to the next room (so on and so forth). There will be a score on the screen to keep track of how many items have been collected (1 point) and how many enemies you have killed. Killing the enemies/monsters is not mandatory to complete the game, but, if you want to get a higher score, you get 1 extra point for killing enemies. If the player is hit by an enemy, their score will go down by 1. The player has 3 lives, one life is equivilent to 1 hit from a monster, monsters can drop health when killed. If you get hit three times without healing, it's game over. When an enemy dies, a sound will play indicating their death, same thing for player death. There will also be a sound for collecting items.

The player will move using `W,A,S,D` on their keyboards and will simply have to touch items to collect them. The player can use `Space` to swing their weapon and kill enemies (only takes one hit to kill).

Some things I would like to have but aren't 100% decided on/are not **_needed_** and are based on how much time I have:

* Teacher character's in every other room saying encouraging things/jokes/puns (interactable with `Enter`)
* Background music
* Different level difficulties (more objects to collect + more enemies in harder modes)
* Character sprite selection
* Easter Egg of my friend as an elf
* Speed boost dropped by enemies
* Snowfalling animation (if outside)


## 📃 Requirements
1. There will be a title screen with instructions/story
2. The player will be able to move correctly with walking animation
3. The player will have 3 hearts viewable in the top of the screen
4. The player will lose one heart if they touch enemies/monsters
5. The player will have a score count that goes up whenever they collect items/kill enemies
6. The player will be able to swing their weapon by pressing space
7. The player can kill enemies with their weapon
8. There will be a background for each room
9. Each room will have a type of monster/enemy
10. Each room will have at least 1 object to collect
11. Each enemy will be walking around with their own animations
12. Each enemy will be able to damage the player if the player comes in contact with them
13. Each enemy has a 50% chance of dropping a heart for the player
14. Enemies will die if hit by player's weapon
15. Victory screen with final score
16. Game Over screen
17. Enemies/Players have death sound
18. Objects have a collection sound
19. Players have a pain sound (when hit)
20. Players will be able to play again directly from the game over screen

## 🤖 State Diagrams

#### Game State
![Game State Diagram](./assets/images/GameStateDiagram.png)
#### Player State
![Player State Diagram](./assets/images/PlayerStateDiagram.png)
#### Entity State
![Entity State Diagram](./assets/images/EntityStateDiagram.png)


## 🗺️ Class Diagram

![Class Diagram](https://mermaid.ink/img/pako:eNq1Vdtu1DAQ_RXLUqUC3QpeV7xUe4FKVCBWvFSR0Gw8Tcz6EmyHZVn67_iSbZxtaNkH8pLJOTPjmfGxs6elZkintBRg7ZxDZUAWivjnk4DdyoFDUtA3BSWTCfmAP1AkNpqeeZmYz1p3YcHy-OvLy4462O9A4kI57nbPOJLg-XH9DUs38OyKWCiUuyWUTpsuU5-ZvP3tPULlaMa5GN1TaZlEXTuUdpx6j2C6YuKg-uHsExqZ1hhULhtSeL5c97Zn0Zy_6IG2YT7HOXMZ5nOw3us-X7VvJlu20ZY7rlWP1AjC1f034xKV9S62x2xjuMMMqLlb65-nlBbrqkFVGCeRw4yzUgvBGf61jzTeJ_v4j3VrNfNpW4nH4KDorpXZE60krWVt1GCJ0q7mqiI7dCMhUYInRURlnhQRBXtSRJTtYzX3B_uZ4Q4wW_M759c6H_hZdKMzDGvsB6fECyHfYx21kgF38fgPfP5RrwJBtU0ObUEIe6XYUmg98K1QofE5F109Y1xS8Sg1P0qnG1THWCm0xVkGPhZKd9MN5oMyb93vK-GyESjD_cIG-5uMszNypbgEkW6zeVtuRoklt_UocYtrA8fMlLziyhGocIRZORO0VsUdOOJDoL0B6c1D3zkns8vE42kWoeb9A0YeFlgjbPz51Cbn7JbLLINHvrdQbjLo_ih96DxPPwmdWf4Lr9USD_NMTAlqAe6JXHFYg1rXWgvC7dctFyzHTavyPPSCSjQSOPM_5JigoK7221rQqTcZmE1BCxX8oHV6tVMlnTrT4gU1uq3qw0c6Ct3P_AA2oG79OaPTOxDWfyPjXlc33d8_vO7_AIfYVwM?type=png)

## 🧵 Wireframes

![WireFrames](./assets/images/WireFrames.png)

## 🎨 Assets

I used [Mermaid](https://mermaid.live/edit) for my diagrams and [Google Drawings](https://docs.google.com/drawings/d/17i206MlJChdqKyos7qQsycx9aBzw1ahKaMHybAQSEKI/edit?pli=1) For my Wireframes


#### 🖼️ Images

Will be using assets from Itchio and _maybe_ creating my own simple backgrounds. Specifically been looking at these:
* [Christmas Icons 2 By Kazzter](https://kazzresources.itch.io/christmas-icons-2)
* [Base Character By Bagong Games](https://bagong-games.itch.io/hana-caraka-base-character)
* [Modern Interiors (Free Version By LimeZu)](https://limezu.itch.io/moderninteriors/devlog/244045/free-version-overview-18042021-update)
* The Sprites made by Ian, Vik, and Sandy from the 3rd assignment in Programming 4

#### ✏️ Fonts

For fonts I wanted a christmas-y one for the titles. Also simpler but cute pixel game fonts for the rest fonts gotten on [Dafont](https://www.dafont.com/)

-   [Christmas](https://www.dafont.com/pokemon.font)
-   [Daydream](https://www.dafont.com/daydream-3.font)

#### 🔊 Sounds

All sounds were taken from [freesound.org](https://freesound.org) 

-   [Game Over](https://freesound.org/people/Yoshicakes77/sounds/703542/)
-   [Enemy death](https://freesound.org/people/AUDACITIER/sounds/632240/)
-   [Collecting Item](https://freesound.org/people/Sirkoto51/sounds/346265/)
- [Title Screen Music](https://freesound.org/people/milton./sounds/85209/)
- [Victory](https://freesound.org/people/airmedia/sounds/349855/)

### 📚 References

Didn't use any references for information (despite what I listed in Above)
