const bird = document.querySelector('.bird')
const game = document.querySelector('.game')
const parent = document.querySelector('.parent')
const span = document.querySelector('#score')
const btn = document.querySelector('button')

function Game() {
    let initialHeight = 200;
    let loss = 2;
    bird.style.top = initialHeight + 'px'

    let createInterval;
    let count
    let score = 0
    let interval = setInterval(() => {
        initialHeight += loss
        bird.style.top = initialHeight + 'px'

        if (initialHeight >= (game.clientHeight - bird.clientHeight) || initialHeight <= 0) {
            gameOver()
        }

    }, 10)

    count = setInterval(() => {
        score++
        span.textContent = score
    }, 1000);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowUp') {
            initialHeight -= 50

        }

    })

    function createPipe() {
        let topPipe = document.createElement('div')
        let bottomPipe = document.createElement('div')

        topPipe.classList.add('pipe')
        bottomPipe.classList.add('pipe')

        let gap = 70
        let gameHight = game.clientHeight - gap
        let gameWidth = game.clientWidth
        let topH = Math.floor((Math.random() * gameHight))

        topPipe.style.height = topH + 50 + 'px'
        topPipe.style.top = 0 + 'px'
        bottomPipe.style.height = (gameHight - topH - gap) + 'px'
        bottomPipe.style.bottom = 0 + 'px'


        parent.append(topPipe, bottomPipe)

        bottomPipe.style.left = gameWidth + 'px'
        topPipe.style.left = gameWidth + 'px'

        let move = setInterval(() => {
            gameWidth -= 2
            bottomPipe.style.left = gameWidth + 'px'
            topPipe.style.left = gameWidth + 'px'

            if (gameWidth < -40) {
                console.log('Hello');
                topPipe.remove()
                bottomPipe.remove()
                clearInterval(move)
            }


            let birdBounding = bird.getBoundingClientRect()
            let topBounding = topPipe.getBoundingClientRect()
            let bottomBounding = bottomPipe.getBoundingClientRect()


            if ((birdBounding.right >= topBounding.left && birdBounding.left <= topBounding.right && birdBounding.top <= topBounding.bottom) || (birdBounding.right >= bottomBounding.left && birdBounding.left <= bottomBounding.right && birdBounding.bottom >= bottomBounding.top)) {
                gameOver()
                clearInterval(move)
            }

        }, 20);


    }

    createInterval = setInterval(createPipe, 2000);
    let isCHange = false
    function gameOver() {
        if (isCHange) return
        alert('Game Over')
        isCHange = true
        clearInterval(interval)
        clearInterval(createInterval)
        clearInterval(count)

        parent.innerHTML = ''

        initialHeight = 200
        score = 0
        bird.style.top = initialHeight + 'px'

        isCHange = false
        // location.reload()
    }
}

btn.addEventListener('click' , function(){
    Game()
})