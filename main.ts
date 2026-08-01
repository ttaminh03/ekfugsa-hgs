input.onButtonPressed(Button.A, function () {
    password_input += 1
})
input.onButtonPressed(Button.B, function () {
    password_input += -1
})
let password = 5
let password_input = 0
let value = 0
basic.forever(function () {
    if (password_input < password) {
        basic.showString("cút đi")
    } else if (password_input > password) {
        basic.showString("cút đi")
    } else if (password_input == password) {
        basic.showString("ĐÃ MỞ ĐƯỢC")
        ModuleWorld_PWM.Servo(ModuleWorld_PWM.mwServoNum.P1, 360)
    }
})
basic.forever(function () {
    if (ModuleWorld_Digital.Ultrasonic(ModuleWorld_Digital.mwDigitalNum.P0P1) < 10) {
        basic.showString("VUI LONG NHAP PASSWORD")
    }
})
