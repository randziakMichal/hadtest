let y = 2
let x = 2
let had = [[x, y]]
let novyHad = [0, 0]
let a = randint(0, 4)
let b = randint(0, 4)
led.toggle(a, b)
let jablko = false
let cislo = had.length
input.onButtonPressed(Button.A, function on_button_pressed_a() {
    let poradie: number;
    
    
    
    
    
    if (had[0][0] > 0) {
        poradie = 0
        novyHad = had[had.length - 1]
        for (let clanok of had) {
            if (poradie == 0) {
                led.unplot(clanok[0], clanok[1])
                clanok[0] = clanok[0] - 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0] + 1, clanok[1]])
                        led.plot(clanok[0] + 1, clanok[1])
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[1] == had[0][1]) {
                led.unplot(clanok[0], clanok[1])
                clanok[0] = clanok[0] - 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0] + 1, clanok[1]])
                        led.plot(clanok[0] + 1, clanok[1])
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[1] > had[0][1]) {
                led.unplot(clanok[0], clanok[1])
                clanok[1] = clanok[1] - 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0], clanok[1] + 1])
                        led.plot(clanok[0], clanok[1] + 1)
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[1] < had[0][1]) {
                led.unplot(clanok[0], clanok[1])
                clanok[1] = clanok[1] + 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0], clanok[1] - 1])
                        led.plot(clanok[0], clanok[1] - 1)
                        jablko = false
                        break
                    }
                    
                }
                
            }
            
            poradie = poradie + 1
        }
    }
    
    if (a == had[0][0] && b == had[0][1]) {
        // led.plot(had[0][0], had[0][1])
        // had.append([a,b])
        jablko = true
        a = randint(0, 4)
        b = randint(0, 4)
        led.plot(a, b)
    }
    
})
input.onGesture(Gesture.Shake, function on_gesture_shake() {
    let poradie: number;
    
    
    
    
    if (had[0][1] < 4) {
        poradie = 0
        for (let clanok of had) {
            if (poradie == 0) {
                led.unplot(clanok[0], clanok[1])
                clanok[1] = clanok[1] + 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0], clanok[1] - 1])
                        led.plot(clanok[0], clanok[1] - 1)
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[0] == had[0][0]) {
                led.unplot(clanok[0], clanok[1])
                clanok[1] = clanok[1] + 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0], clanok[1] - 1])
                        led.plot(clanok[0], clanok[1] - 1)
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[0] > had[0][0]) {
                led.unplot(clanok[0], clanok[1])
                clanok[0] = clanok[0] - 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0] + 1, clanok[1]])
                        led.plot(clanok[0] + 1, clanok[1])
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[0] < had[0][0]) {
                led.unplot(clanok[0], clanok[1])
                clanok[0] = clanok[0] + 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0] - 1, clanok[1]])
                        led.plot(clanok[0] - 1, clanok[1])
                        jablko = false
                        break
                    }
                    
                }
                
            }
            
            poradie = poradie + 1
        }
    }
    
    if (a == had[0][0] && b == had[0][1]) {
        // led.toggle(had[0][0], had[0][1])
        // had.append([a,b])
        jablko = true
        a = randint(0, 4)
        b = randint(0, 4)
        led.plot(a, b)
    }
    
})
input.onButtonPressed(Button.AB, function on_button_pressed_ab() {
    let poradie: number;
    
    
    
    
    if (had[0][1] > 0) {
        poradie = 0
        for (let clanok of had) {
            if (poradie == 0) {
                led.unplot(clanok[0], clanok[1])
                clanok[1] = clanok[1] - 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0], clanok[1] + 1])
                        led.plot(clanok[0], clanok[1] + 1)
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[0] == had[0][0]) {
                led.unplot(clanok[0], clanok[1])
                clanok[1] = clanok[1] - 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0], clanok[1] + 1])
                        led.plot(clanok[0], clanok[1] + 1)
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[0] > had[0][0]) {
                led.unplot(clanok[0], clanok[1])
                clanok[0] = clanok[0] - 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0] + 1, clanok[1]])
                        led.plot(clanok[0] + 1, clanok[1])
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[0] < had[0][0]) {
                led.unplot(clanok[0], clanok[1])
                clanok[0] = clanok[0] + 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0] - 1, clanok[1]])
                        led.plot(clanok[0] - 1, clanok[1])
                        jablko = false
                        break
                    }
                    
                }
                
            }
            
            poradie = poradie + 1
        }
    }
    
    if (a == had[0][0] && b == had[0][1]) {
        // led.toggle(had[0][0], had[0][1])
        // had.append([a,b])
        jablko = true
        a = randint(0, 4)
        b = randint(0, 4)
        led.plot(a, b)
    }
    
})
input.onButtonPressed(Button.B, function on_button_pressed_b() {
    let poradie: number;
    
    
    
    
    if (had[0][0] < 4) {
        poradie = 0
        for (let clanok of had) {
            if (poradie == 0) {
                led.unplot(clanok[0], clanok[1])
                clanok[0] = clanok[0] + 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0] - 1, clanok[1]])
                        led.plot(clanok[0] - 1, clanok[1])
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[1] == had[0][1]) {
                led.unplot(clanok[0], clanok[1])
                clanok[0] = clanok[0] + 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0] - 1, clanok[1]])
                        led.plot(clanok[0] - 1, clanok[1])
                        jablko = false
                        break
                    } else {
                        break
                    }
                    
                }
                
            } else if (clanok[1] > had[0][1]) {
                led.unplot(clanok[0], clanok[1])
                clanok[1] = clanok[1] - 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0], clanok[1] + 1])
                        led.plot(clanok[0], clanok[1] + 1)
                        jablko = false
                        break
                    }
                    
                }
                
            } else if (clanok[1] < had[0][1]) {
                led.unplot(clanok[0], clanok[1])
                clanok[1] = clanok[1] + 1
                led.plot(clanok[0], clanok[1])
                if (clanok == had[had.length - 1]) {
                    if (jablko == true) {
                        had.push([clanok[0], clanok[1] - 1])
                        led.plot(clanok[0], clanok[1] - 1)
                        jablko = false
                        break
                    }
                    
                }
                
            }
            
            poradie = poradie + 1
        }
    }
    
    if (a == had[0][0] && b == had[0][1]) {
        // led.toggle(had[0][0], had[0][1])
        // had.append([a,b])
        jablko = true
        a = randint(0, 4)
        b = randint(0, 4)
        led.plot(a, b)
    }
    
})
led.plot(had[0][0], had[0][1])
