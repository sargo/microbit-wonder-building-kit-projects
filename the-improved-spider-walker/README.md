# The Improved Spider Walker

ELECFREAKS Wonder Building Kit
[Case 21: The Spider Walker](https://wiki.elecfreaks.com/en/microbit/building-blocks/wonder-building-kit/wonder-building-kit-case-21/)
rebuilt with two motors, one per leg, so that it can steer.
It is driven by the [ESP32 radio remote](https://github.com/sargo/esp32-radio-remote-for-microbit),
which talks to the micro:bit through MakeCode's built-in radio blocks.

The original program has a single motor and is controlled with the micro:bit buttons:
[makecode.microbit.org/91856-89476-97599-02140](https://makecode.microbit.org/91856-89476-97599-02140).

![The Improved Spider Walker with the ESP32 radio remote](spider-walker.jpg)

## Changes to the original build

- A second motor, so each leg has its own drive.
- Left leg on motor port **M1** of the Wukong board, right leg on **M2**.
- Bigger gears at the legs.
- Longer beams connecting the gears to the legs.
- Larger legs, so that they do not catch on the longer beams.

The bigger gears, longer beams and larger legs all serve one purpose: longer steps.

## Controls

| Remote | Robot |
|---|---|
| X | start walking forward |
| B | stop |
| Joystick W (hold) | turn left on the spot: left leg backwards, right leg forwards |
| Joystick E (hold) | turn right on the spot: left leg forwards, right leg backwards |

The display shows an angry face when the robot stands still and an arrow while it walks or turns.

## Getting the program onto the micro:bit

1. Create a new project at [makecode.microbit.org](https://makecode.microbit.org/).
2. Add the Wukong extension: **Extensions**, search for `wukong`.
3. Switch to the **JavaScript** tab, replace everything with [`main.ts`](main.ts) and switch back to **Blocks**.
4. Download the program to the micro:bit.

The radio uses group 1 and frequency band 2, which matches the remote's default configuration.

## Adjusting

- **`leftDirection` / `rightDirection`:** the two motors face opposite ways, so one of them runs reversed.
  The values in `main.ts` (`-1` and `1`) are the ones that work on the tested build.
  If the robot walks backwards, swap them. If W and E turn the wrong way, swap the M1 and M2 cables.
- **`speed` / `turnSpeed`:** motor speed when walking and when turning, from 0 to 100.
