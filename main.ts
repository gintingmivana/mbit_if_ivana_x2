let index = 0
music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Prelude), music.PlaybackMode.LoopingInBackground)
let X = [
0,
1,
2,
3,
4,
4,
4,
4,
4,
3,
2,
1,
0,
0,
0,
0
]
let y = [
0,
0,
0,
0,
0,
1,
2,
3,
4,
4,
4,
4,
4,
3,
2,
1
]
basic.forever(function () {
    if (index < X.length) {
        led.plot(X[index], y[index])
        basic.pause(200)
        basic.clearScreen()
        index += 1
    } else {
        index = 0
    }
})
