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

Players begin with a short introduction with instruction on screen, they can start playing by pressing `Enter`. They will then be placed in the first room and have to start collecting the items (ranging from candycanes/presents/snowballs things like that). Once an item in the room is collected, the door will open to the next room (so on and so forth), until they reach the end, there is a max of 5 rooms. The player is not obligated to collect each item, but, it will help their score. There will be a score on the screen to keep track of how many items have been collected (1 point) and how many enemies you have killed (2 points). Killing the enemies/monsters is not mandatory to complete the game, but, if you want to get a higher score, you get extra points for killing enemies. If the player is hit by an enemy, their score will go down by 1. The player has 6 lives, one life is equivilent to 1 hit from a monster, monsters can drop health when killed and can also drop speed boosts. If you get hit 6 times without healing, it's game over. When an enemy dies, a sound will play indicating their death, same thing for player getting hit. There will also be a sound for collecting items.

The player will move using `W,A,S,D` on their keyboards and will simply have to touch items to collect them. The player can use `Space` to swing their weapon and kill enemies (only takes one hit to kill). In the Beginning the player will begin by selecting their weapon of choice. You **loose** if you loose all your hearts, you **win** if you make it to the end.

Some things I would like to have but aren't 100% decided on/are not **_needed_** and are based on how much time I have:

* Teacher character's in every other room saying encouraging things/jokes/puns (interactable with `Enter`)
* Time Trial Mode that saves your time 
* Endless Mode (go until you die while gradually getting harder i.e more enemies and rooms)
* Easter Egg of my friend as an elf
* Each weapon does different damage
* You can save your score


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
14. Enemy can drop speed boost 50% of the time
15. Enemies will die if hit by player's weapon
16. Victory screen with final score
17. Game Over screen
18. Enemies/Players have death sound
19. Objects have a collection sound
20. Players have a pain sound (when hit)
21. Players will be able to play again directly from the game over screen

## 🤖 State Diagrams

#### Game State
![Game State Diagram](./assets/images/Proposal/GameStateDiagram.png)
#### Player State
![Player State Diagram](./assets/images/Proposal/PlayerStateDiagram.png)
#### Entity State
![Entity State Diagram](./assets/images/Proposal/EntityStateDiagram.png)


## 🗺️ Class Diagram

![Class Diagram](https://mermaid.ink/img/pako:eNq1Vm1v0zAQ_itRpEkDtgm-VnzZ1hYmMTFRTZOmSMiNr42pX4LtUErZf8dvbZzUK0RAvsR-nvP57nx39jYvBYZ8lJcUKTUmaCkRK3hmvjuKNjONNGRF_qbIs_Pz7AN8A-pZNzTMS898EiIssyODv764CNRu_A4xmHBN9OY3gpmV_Dj_AqXuSAYjJhzYZopKLeSmtRRkK-EU2fEDoFpw5aXa_bO3P42UX5Xm3B4t5Y3x1I0GptLUe0BSp6k7sQZ5X3vSaQ841DVIRrg-oGZcrBniB_iDoIvgt1caxGsAfCWECpqC74FcC4lTeG1MTuBXYu1RlxZtKmw96phGSuA6Sgn73d-0Y8OCPH3RAk2NjY5TrCPM6MCt1FO8a3so0ba1UEQTwVukAkR11c4xYcAV2Z-7_VQtiYYIqIiei-9DTHN2VYgvwUUihjHBpaCUYHjWD58LR_34j3YLfm3UNgz6YMfo4Mr1EVd8zWyPGJjyom80FmPE0LKzsYSSmFQ6JOzxxnO1z_OkhSGNnzOxI2uyPJKrkMq40BXhy2wDOiHvqmXYClt3g1a4Qv_bAB8EM3WUvnlsBybgQdb0IxQOZ5DTbRccFl3fIQetsd1z0ALX7wetcNfAv42r67KHzbe9dX_TCzqYqshCG_O75acgXVB2j22nqZu-1bHctbYIWLi7uSPzh-2VAuJNHUNrRKm65HhKhejILoGDNDonwZ4U55tukhr31IkaeB8rqVBwHYGHhRqeIZ34AItdN6mSEVZTYPY6xJ2U8YOTk-ySE4aov3rHTblKElOiqiTxCHOJ-swoe2XKKTP1n2BmWtr0XboT6PF2obpFjLVtN-ZYdPcZ3MfC2rzdY9l-gzmglUlrIWNOrQmLNBjka4PKVQQ99dRbz2P159YzRX7ADZ_CLp6eKRGfIH1ElwtWx9a5EDQj6vOaUBzjsuGxnvwsZ6ZHIYLNa9kpKHJdmWMt8pEZYiRXRV5wK4caLWYbXuYjLRs4y6VoltVu4kshvLR3YI34o6mzfLRAVJk5YGLy6jY8ze3v6RcA5Ww8?type=png)

## 🧵 Wireframes

![WireFrames](./assets/images/Proposal/WireFrames.png)

## 🎨 Assets

I used [Mermaid](https://mermaid.live/edit) for my diagrams and [Google Drawings](https://docs.google.com/drawings/d/17i206MlJChdqKyos7qQsycx9aBzw1ahKaMHybAQSEKI/edit?pli=1) For my Wireframes


#### 🖼️ Images

Will be using assets from Itchio and _maybe_ creating my own simple backgrounds. Specifically been looking at these:
* [Christmas Icons 2 By Kazzter](https://kazzresources.itch.io/christmas-icons-2)
* [Base Character By Bagong Games](https://bagong-games.itch.io/hana-caraka-base-character)
* [Modern Interiors (Free Version By LimeZu)](https://limezu.itch.io/moderninteriors/devlog/244045/free-version-overview-18042021-update)
* [Modified Hyena Sprite from these to make it a wolf By CraftPix](https://free-game-assets.itch.io/free-enemy-sprite-sheets-pixel-art) View in Assets
* [Background Image made by Kaleb and found on Adobe Stock](https://stock.adobe.com/ca/images/pixel-art-christmas-landscape-with-red-house-pine-snow-santa-claus-8-bit-game-background/536208968)
* Re-used enemies sprites from Zelda assignment but re-coloured them View in Assets
* Re-used hearts sprites from Zelda assignment but recoloured them to have a speed boost
* The Sprites made by Ian, Vik, and Sandy from the 3rd assignment in Programming 4

#### ✏️ Fonts

For fonts I wanted a christmas-y one for the titles. Also simpler but cute pixel game fonts for the rest fonts gotten on [Dafont](https://www.dafont.com/)

-   [Christmas](https://www.dafont.com/christmas-9.font)
-   [Daydream](https://www.dafont.com/daydream-3.font)

#### 🔊 Sounds

All sounds were taken from [freesound.org](https://freesound.org) 

- [Game Over](https://freesound.org/people/Yoshicakes77/sounds/703542/)
- [Enemy death](https://freesound.org/people/AUDACITIER/sounds/632240/)
- [Collecting Item](https://freesound.org/people/Sirkoto51/sounds/346265/)
- [Title Screen Music](https://freesound.org/people/milton./sounds/85209/)
- [Victory](https://freesound.org/people/airmedia/sounds/349855/)
- [Weapon Selection](https://freesound.org/people/jeckkech/sounds/391663/)
- [Background Music](https://freesound.org/people/Setuniman/sounds/207637/)
- [Weapon Swing](https://freesound.org/people/Yap_Audio_Production/sounds/219004/)
- [Player hurt](https://freesound.org/people/Yoshicakes77/sounds/703542/)
- [Door Sound](https://pixabay.com/sound-effects/search/door/)

### 📚 References

Didn't use any references for information (despite what I listed in Above)
