y = 2
x = 2
had = [[x,y]]
novyHad = [0,0]
a=randint(0, 4)
b=randint(0, 4)
led.toggle(a, b)
jablko=False
cislo=len(had)


def on_button_pressed_a():
    global a
    global b
    global had
    global jablko
    global novyHad
    if had[0][0]>0:
        poradie=0
        novyHad=had[len(had)-1]
        for clanok in had:
            if poradie==0:
                led.unplot(clanok[0], clanok[1])
                clanok[0]=clanok[0]-1
                led.plot(clanok[0], clanok[1])
                if clanok == had[len(had)-1]:
                    if jablko==True:
                        had.append([clanok[0]+1, clanok[1]])
                        led.plot(clanok[0]+1, clanok[1])
                        jablko=False
                        break
                    
            else:
                if clanok[1]==had[0][1]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[0]=clanok[0]-1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0]+1, clanok[1]])
                            led.plot(clanok[0]+1, clanok[1])
                            jablko=False
                            break
                elif clanok[1]>had[0][1]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[1]=clanok[1]-1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0], clanok[1]+1])
                            led.plot(clanok[0], clanok[1]+1)
                            jablko=False
                            break
                elif clanok[1]<had[0][1]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[1]=clanok[1]+1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0], clanok[1]-1])
                            led.plot(clanok[0], clanok[1]-1)
                            jablko=False
                            break
            poradie = poradie + 1  
    if a==had[0][0] and b==had[0][1]:
        #led.plot(had[0][0], had[0][1])
        #had.append([a,b])
        jablko=True
        a=randint(0, 4)
        b=randint(0, 4)
        led.plot(a,b)

    
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_gesture_shake():
    global a
    global b
    global had
    global jablko
    if had[0][1]<4:
        poradie=0
        for clanok in had:
            if poradie==0:
                led.unplot(clanok[0], clanok[1])
                clanok[1]=clanok[1]+1
                led.plot(clanok[0], clanok[1])
                if clanok == had[len(had)-1]:
                    if jablko==True:
                        had.append([clanok[0], clanok[1]-1])
                        led.plot(clanok[0], clanok[1]-1)
                        jablko=False
                        break
            else:
                if clanok[0]==had[0][0]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[1]=clanok[1]+1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0], clanok[1]-1])
                            led.plot(clanok[0], clanok[1]-1)
                            jablko=False
                            break
                elif clanok[0]>had[0][0]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[0]=clanok[0]-1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0]+1, clanok[1]])
                            led.plot(clanok[0]+1, clanok[1])
                            jablko=False
                            break
                elif clanok[0]<had[0][0]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[0]=clanok[0]+1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0]-1, clanok[1]])
                            led.plot(clanok[0]-1, clanok[1])
                            jablko=False
                            break
            poradie = poradie + 1 
    if a==had[0][0] and b==had[0][1]:
        #led.toggle(had[0][0], had[0][1])
        #had.append([a,b])
        jablko=True
        a=randint(0, 4)
        b=randint(0, 4)
        led.plot(a,b)
    
    
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

def on_button_pressed_ab():
    global a
    global b
    global had
    global jablko
    if had[0][1]>0:
        poradie=0
        for clanok in had:
            if poradie==0:
                led.unplot(clanok[0], clanok[1])
                clanok[1]=clanok[1]-1
                led.plot(clanok[0], clanok[1])
                if clanok == had[len(had)-1]:
                    if jablko==True:
                        had.append([clanok[0], clanok[1]+1])
                        led.plot(clanok[0], clanok[1]+1)
                        jablko=False
                        break
            else:
                if clanok[0]==had[0][0]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[1]=clanok[1]-1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0], clanok[1]+1])
                            led.plot(clanok[0], clanok[1]+1)
                            jablko=False
                            break
                elif clanok[0]>had[0][0]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[0]=clanok[0]-1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0]+1, clanok[1]])
                            led.plot(clanok[0]+1, clanok[1])
                            jablko=False
                            break
                elif clanok[0]<had[0][0]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[0]=clanok[0]+1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0]-1, clanok[1]])
                            led.plot(clanok[0]-1, clanok[1])
                            jablko=False
                            break
            poradie = poradie + 1
    if a==had[0][0] and b==had[0][1]:
        #led.toggle(had[0][0], had[0][1])
        #had.append([a,b])
        jablko=True
        a=randint(0, 4)
        b=randint(0, 4)
        led.plot(a,b)
        
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_button_pressed_b():
    global a
    global b
    global had
    global jablko
    if had[0][0]<4:
        poradie=0
        for clanok in had:
            if poradie==0:
                led.unplot(clanok[0], clanok[1])
                clanok[0]=clanok[0]+1
                led.plot(clanok[0], clanok[1])
                if clanok == had[len(had)-1]:
                    if jablko==True:
                        had.append([clanok[0]-1, clanok[1]])
                        led.plot(clanok[0]-1, clanok[1])
                        jablko=False
                        break
            else:
                if clanok[1]==had[0][1]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[0]=clanok[0]+1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0]-1, clanok[1]])
                            led.plot(clanok[0]-1, clanok[1])
                            jablko=False
                            break
                        else:
                            break
                elif clanok[1]>had[0][1]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[1]=clanok[1]-1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0], clanok[1]+1])
                            led.plot(clanok[0], clanok[1]+1)
                            jablko=False
                            break
                elif clanok[1]<had[0][1]:
                    led.unplot(clanok[0], clanok[1])
                    clanok[1]=clanok[1]+1
                    led.plot(clanok[0], clanok[1])
                    if clanok == had[len(had)-1]:
                        if jablko==True:
                            had.append([clanok[0], clanok[1]-1])
                            led.plot(clanok[0], clanok[1]-1)
                            jablko=False
                            break
            poradie = poradie + 1
    if a==had[0][0] and b==had[0][1]:
        #led.toggle(had[0][0], had[0][1])
        #had.append([a,b])
        jablko=True
        a=randint(0, 4)
        b=randint(0, 4)
        led.plot(a,b)
          
input.on_button_pressed(Button.B, on_button_pressed_b)


led.plot(had[0][0], had[0][1])




    
    
    















