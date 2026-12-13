# The Fort in the Strait

A small 3D game made in Unity. It is the 18th century and you hold a stone fort on the shore of a narrow strait. Enemy ships sail through and fire at your walls. You have one cannon in the sea tower, and you have to sink them before they bring the fort down.

I wanted it to look real (lots of white powder smoke, waves, fog, rain) and to behave like the real thing: cannonballs fall with gravity, slow down in the air and drift with the wind.

## How to play

| Key | What it does |
|---|---|
| Mouse | aim: the cannon turns toward the cursor and sets the barrel height by itself |
| Left click or Space | fire |
| 1, 2, 3 | pick the ammo (also from the Ammo menu, top right) |
| Q / E | less / more gunpowder, from 1.5 to 4 pounds (the ball flies slower or faster) |
| A / D, W / S | look left-right, up-down |
| Shift | turn faster |
| R | start again after the fort has fallen |

Click inside the game once before playing, so it gets the keyboard and the sound can start. The button under the game switches to full screen, and Esc brings you back.

On screen:

- **The aiming ring.** The dot in the middle turns bright white when the cannon is on target and loaded ("READY TO FIRE"). It fades while the cannon is still turning or reloading, and turns reddish when the target is too close, too far, or beyond the 60° the cannon can turn to either side.
- **The small ring** shows where the ball would land right now.
- **The compass** is a wind rose from a 1748 map. It turns as you look around, so N always points north. The engraved arrow shows where the wind blows, which is where your shot will drift, a little.
- **The powder gauge**, on the left, shows how much gunpowder you are using, from 1.5 to 4 pounds, and how fast the ball leaves the barrel. It rises and falls as you press E and Q.

## Ammo

| | Round shot (12 lb) | Heavy shot (24 lb) | Explosive shell |
|---|---|---|---|
| On impact | breaks wood or stone, throws dust and splinters | the same, but harder | explodes and hits everything within 12 m |
| Damage | 25 | 60 | 40 |
| Reload | 3 s | 5.5 s | 7 s |
| Muzzle speed | 350 to 570 m/s | 245 to 400 m/s (it weighs twice as much) | 305 to 500 m/s |
| Wind drift | small | smallest | a little more |
| Good for | quick fire, small ships | frigates | close ships, or when you keep missing by a hair |

As in the 18th century, solid shot doesn't explode. Only the shell with a fuse does, and you can follow it in the air by its smoke trail. In the rain everything reloads slower, because the powder gets damp.

## The physics behind it

**Gravity and air drag.** A cannonball is pulled down by gravity (g = 9.81 m/s²) and slowed by the air. The drag force is

F = ½ · ρ · C · A · v²

where ρ is the air density (1.2 kg/m³), C is the drag coefficient of a sphere, A is the cross-section of the ball and v is its speed through the air. At low speed C is 0.47. Near the speed of sound (about 340 m/s) the ball starts pushing a shock wave ahead of it, and C rises to about 0.8 at the speed of sound and about 1 at one and a half times it. Cannonballs leave the barrel faster than sound, so this matters. Drag grows with the square of the speed, so a fast ball loses speed quickly at first and then less and less. That is why the path is not a perfect parabola: it rises long and flat and comes down steeper.

**The balls themselves.** They have real sizes and weights. The 12-pound shot is 12 cm across and weighs 5.4 kg, the 24-pound shot is 15 cm and 10.9 kg, the shell is 13 cm and 7 kg. The drag depends on the size of the ball, but how much it slows the ball down depends on the weight. Twice the weight on a ball only a little wider means it keeps its speed and its line much better. With the same powder charge it also leaves the barrel slower, because the same push has to move twice the weight.

**Wind.** Drag is worked out from the ball's speed relative to the air, not to the ground. When the air itself moves, the ball gets pushed along with it, so a crosswind bends the shot sideways and a tailwind carries it further. Light balls drift more than heavy ones. The effect is the real one and it is small: a ball this fast is in the air for less than a second at these distances, so a moderate crosswind moves it by only a metre or two.

**Gunpowder.** The charge is measured in pounds, as in the firing tables of the time: from 1.5 to 4 pounds, that is 1/8 to 1/3 of the weight of a 12-pound ball. The muzzle speed grows with the square root of the ratio of powder to ball weight. A charge of one fifth of the ball's weight gives 439 m/s, as in the American 12-pounder gun of 1857, so the 12-pound shot leaves the barrel at 350 to 570 m/s. As a check, the game's 12-pounder carries 573, 885, 1,134, 1,343 and 1,522 yards at 1 to 5 degrees of elevation. The official firing table of the 1857 gun gives 620, 875, 1,200, 1,325 and 1,680.

**Elevation.** The barrel can be raised to 12°, about what a fortress carriage allowed, and lowered to −15° to reach the water below the fort. At 12° a round shot carries about 2 km. The fort stands about 40 m above the sea, so ships a few hundred metres away are hit with the barrel pointing down, on an almost straight line.

**Rain.** Damp powder burns worse: muzzle speed drops by about 10% and reloading takes half as long again.

**How the cannon aims.** You pick a point and the cannon finds the barrel angle that will land the ball there. It does it the way a gunner would by trial: it fires an imaginary ball at some angle, sees whether it falls short or long, then tries halfway between the angles that were too low and too high, and repeats until it hits the spot. It does not allow for the wind. That part is up to you and the compass. The cannon turns up to 60° to either side.

**How the ships aim.** The ships aim the same way as your cannon, with the same physics and a full naval charge of 4 pounds. Their guns fire across the side of the ship, so they can shoot only when the fort is within 40° of their beam. Your cannon turns wider, so you can hit a ship before it can answer. They aim at the tower that holds your cannon. The fort stands high on the cliff and their shot is fast, so it strikes the walls while still rising. The ships also add their own error, larger in fog when they can barely see the fort: in clear weather about one shot in three hits the fort, in thick fog about one in fourteen. The rest strike the cliff or fly past.

**The sea.** Real sea waves are not plain sine waves. As a wave passes, each bit of water moves around a small circle, so the water bunches up at the crests and spreads out in the troughs. The game uses this model (Gerstner, or trochoidal, waves): for each wave the water rises by A · sin θ and moves back and forth by S · A · cos θ, with θ = k · x − ω · t, where A is the wave height, k sets the wavelength, ω the speed and S how sharp the crests get. Three such waves of different length and direction are added together. Crests come out sharp, troughs wide and flat, and in a storm the waves grow and the crests sharpen. The ships float and rock on exactly the surface you see.

**Light and foam on the water.** Looking toward the sun, thin crests glow green-blue, because sunlight passes through them. Every moving ship leaves foam: a churned trail behind the stern and two arms spreading from the bow in a V. For any ship, whatever its speed, those arms open at about 19.5° to each side, which is known as the Kelvin wake angle. In strong wind, foam breaks on the crests and gets drawn out into long streaks along the wind.

**The weather.** The weather is a single value between calm (0) and storm (1). It drifts slowly and at random, and fog, rain, sunlight, waves and wind all follow it. Fair weather is more likely to turn bad and storms are more likely to clear, so the weather keeps changing back and forth the way it does at sea.

**Historical details.** In the 18th century solid shot did not explode. It broke timber and stone by sheer weight and speed, which is what the round and heavy shot do here. Exploding shells had a fuse lit by the firing, so they leave a smoke trail. Gun sizes were named after the weight of the ball, hence "12-pounder" and "24-pounder". The compass on screen is a real wind rose from a map printed in 1748.

When the fort is beaten down, its walls do not just disappear. Each piece of wall gets a weight and comes down with the same physics as everything else.

## Credits

Everything below is free to use (CC0, public domain or, for the lettering, an open font license).

3D models (Poly Haven, CC0):

- Cannon: [Cannon 01](https://polyhaven.com/a/cannon_01), by Yann Kervran and James Ray Cock
- Large ship: [Dutch Ship Large 01](https://polyhaven.com/a/dutch_ship_large_01), by James Ray Cock, Rico Cilliers and Nicolò Zubbini
- Medium ship: [Dutch Ship Medium](https://polyhaven.com/a/dutch_ship_medium), by the same authors
- Fort: [Modular Fort 01](https://polyhaven.com/a/modular_fort_01), by Rico Cilliers. I widened the embrasure in the cannon tower so the cannon fits.

Terrain and tree textures (Poly Haven, CC0):

- Grass: [Aerial Grass Rock](https://polyhaven.com/a/aerial_grass_rock), by Rob Tuytel
- Gravel: [Aerial Rocks 02](https://polyhaven.com/a/aerial_rocks_02), by Rob Tuytel
- Beach: [Coast Sand Rocks 02](https://polyhaven.com/a/coast_sand_rocks_02), by Rob Tuytel
- Cliffs: [Rock Face 03](https://polyhaven.com/a/rock_face_03), by Dario Barresi and Rico Cilliers
- Tree bark: [Rocky Terrain 02](https://polyhaven.com/a/rocky_terrain_02), by Amal Kumar

Sky (Poly Haven, CC0):

- Fair weather: [Kloofendal 48d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky), by Greg Zaal and Jarod Guest
- Storm: [Kloofendal Overcast (Pure Sky)](https://polyhaven.com/a/kloofendal_overcast_puresky), by Greg Zaal

Sounds (OpenGameArt, CC0):

- Cannon: [Cannon fire](https://opengameart.org/content/cannon-fire), by Thimras
- Explosion: [Dull explosion](https://opengameart.org/content/dull-explosion), by qubodup

Compass (Wikimedia Commons, public domain):

- The wind rose from Emanuel Bowen's 1748 plate "Mariner's Compass": [image page](https://commons.wikimedia.org/wiki/File:Compass_rose_detail_from_1748_Bowen_Mariner%E2%80%99s_Compass_and_Armillary_Sphere_-_Geographicus_-_CircleofWinds-bowen-1747_%28cropped%29.jpg)

Wind arrow (Wikimedia Commons, public domain):

- An engraving from the Pearson Scott Foresman school dictionaries: [image page](https://commons.wikimedia.org/wiki/File:Arrow_(PSF).png). I tinted it to match the compass.

Lettering (SIL Open Font License):

- [Sorts Mill Goudy](https://fonts.google.com/specimen/Sorts+Mill+Goudy), by Barry Schwartz, a revival of Frederic Goudy's Goudy Oldstyle

Everything else was made for the game: the powder gauge, the landscape and forest, the water, the smoke and fire, and the background sounds of waves, wind, rain and thunder.
