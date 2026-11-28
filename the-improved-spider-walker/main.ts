// ELECFREAKS Wonder Building Kit, Case 21: The Spider Walker,
// modified with two motors on the Wukong board: M1 = left leg, M2 = right leg.
// Needs the Wukong extension (github:elecfreaks/pxt-wukong).
//
// Remote: https://github.com/sargo/esp32-radio-remote-for-microbit
//   X                = start walking forward
//   B                = stop
//   joystick W, held = turn left on the spot (left leg backwards, right leg forwards)
//   joystick E, held = turn right on the spot (left leg forwards, right leg backwards)
let speed = 100
let turnSpeed = 100
// The two motors face opposite ways, so one of them runs reversed (-1).
// If the robot walks backwards, swap the values: leftDirection = 1, rightDirection = -1.
let leftDirection = -1
let rightDirection = 1
let walking = false
let turningLeft = false
let turningRight = false

// Leg speeds from -100 (backwards) to 100 (forwards)
function setLegs (left: number, right: number) {
    wuKong.setMotorSpeed(wuKong.MotorList.M1, left * leftDirection)
    wuKong.setMotorSpeed(wuKong.MotorList.M2, right * rightDirection)
}

function updateMotors () {
    if (!(walking)) {
        setLegs(0, 0)
    } else if (turningLeft) {
        setLegs(0 - turnSpeed, turnSpeed)
    } else if (turningRight) {
        setLegs(turnSpeed, 0 - turnSpeed)
    } else {
        setLegs(speed, speed)
    }
}

// value: 1 = pressed, 0 = released
radio.onReceivedValue(function (name, value) {
    if (name == "X" && value == 1) {
        walking = true
    } else if (name == "B" && value == 1) {
        walking = false
    } else if (name == "W") {
        turningLeft = value == 1
    } else if (name == "E") {
        turningRight = value == 1
    }
    updateMotors()
})

// The display runs in its own loop so that showing icons never delays the motors
basic.forever(function () {
    if (!(walking)) {
        basic.showIcon(IconNames.Angry)
    } else if (turningLeft) {
        basic.showArrow(ArrowNames.West)
    } else if (turningRight) {
        basic.showArrow(ArrowNames.East)
    } else {
        basic.showArrow(ArrowNames.North)
    }
})

radio.setGroup(1)
radio.setFrequencyBand(2)
wuKong.stopAllMotor()
