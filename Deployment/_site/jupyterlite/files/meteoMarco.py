import random

def randomMeteo(mode='rand'):

    if mode == 'normalDay' :
        sky = 1
        temperature = 20
    elif mode == 'warmCloudyDay':
        sky = 2
        temperature = 25
    elif mode == 'coldCloudyDay':
        sky= 2
        temperature = 12
    elif mode == 'niceDay':
        sky = 0
        temperature = 30
    elif mode == 'badDay':
        sky = 5
        temperature = 0
    else :
        sky = random.randint(0, 4)
        temperature = round(random.uniform(-5, 35), 1)

    return sky, temperature


