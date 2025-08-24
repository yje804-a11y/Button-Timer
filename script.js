let timer;
let isRunning = false;
let timeLeft = 1800;
const totalTime = 1800; // 30분 전체 시간 저장

const timerDisplay = document.querySelector('.timer-display');
const timerCircle = document.querySelector('.timer-circle'); // 타이머 원소 가져오기
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    
    // 이 부분이 핵심! 남은 시간에 따라 원의 채워진 부분을 계산
    const progress = (timeLeft / totalTime) * 100;
    timerCircle.style.backgroundImage = `conic-gradient(#e3dee2 ${progress}%, #fdfdfdff ${progress}%)`;
}

function startTimer() {
    if (isRunning) return; // 이미 작동 중이면 실행하지 않음
    isRunning = true;
    startBtn.textContent = '일시정지';

    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer);
            isRunning = false;
            startBtn.textContent = '시작';
            alert('시간이 다 됐어요!');
        }
    }, 1000); // 1초마다 실행
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    timeLeft = 1800;
    startBtn.textContent = '시작';
    updateDisplay();
}

startBtn.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(timer);
        isRunning = false;
        startBtn.textContent = '재시작';
    } else {
        startTimer();
    }
});

resetBtn.addEventListener('click', resetTimer);

updateDisplay(); // 초기 화면 업데이트
