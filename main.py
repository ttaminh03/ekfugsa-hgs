def on_forever():
    if ModuleWorld_Digital.ultrasonic(ModuleWorld_Digital.mwDigitalNum.P0P1) > 10:
        pass
basic.forever(on_forever)
