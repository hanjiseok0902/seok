
document.addEventListener('DOMContentLoaded', function() {
    const drawButton = document.getElementById('drawButton');
    const resetButton = document.getElementById('resetButton');
    const resultContainer = document.getElementById('result');
    const selectedNumbersDiv = document.getElementById('selectedNumbers');
    
    // 당번 뽑기 버튼 클릭 이벤트
    drawButton.addEventListener('click', function() {
        // 로딩 SweetAlert
        Swal.fire({
            title: '당번을 뽑는 중...',
            html: '<i class="fas fa-dice fa-spin fa-2x text-primary"></i>',
            showConfirmButton: false,
            allowOutsideClick: false,
            timer: 2000,
            background: '#fff',
            customClass: {
                popup: 'rounded-4'
            }
        }).then(() => {
            const selectedNumbers = drawRandomNumbers();
            displayResults(selectedNumbers);
            
            // 결과 알림
            Swal.fire({
                title: '당번이 선정되었습니다!',
                html: `선택된 번호: <strong class="text-primary">${selectedNumbers.join(', ')}번</strong>`,
                icon: 'success',
                confirmButtonText: '확인',
                customClass: {
                    popup: 'rounded-4',
                    confirmButton: 'btn btn-primary'
                },
                buttonsStyling: false
            });
            
            // UI 상태 변경
            drawButton.classList.add('d-none');
            resetButton.classList.remove('d-none');
            resultContainer.classList.remove('d-none');
            resultContainer.classList.add('show');
        });
    });
    
    // 다시 뽑기 버튼 클릭 이벤트
    resetButton.addEventListener('click', function() {
        Swal.fire({
            title: '다시 뽑으시겠습니까?',
            text: '현재 결과가 사라집니다.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: '네, 다시 뽑기',
            cancelButtonText: '취소',
            customClass: {
                popup: 'rounded-4',
                confirmButton: 'btn btn-primary me-2',
                cancelButton: 'btn btn-outline-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.isConfirmed) {
                resetApp();
                
                // 초기화 완료 알림
                const Toast = Swal.mixin({
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 1500,
                    timerProgressBar: true,
                    didOpen: (toast) => {
                        toast.addEventListener('mouseenter', Swal.stopTimer)
                        toast.addEventListener('mouseleave', Swal.resumeTimer)
                    }
                });
                
                Toast.fire({
                    icon: 'info',
                    title: '초기화 완료!'
                });
            }
        });
    });
    
    // 1부터 25까지 중에서 랜덤으로 5개 숫자 선택 (Fisher-Yates 알고리즘 사용)
    function drawRandomNumbers() {
        const numbers = Array.from({length: 25}, (_, i) => i + 1);
        
        // Fisher-Yates shuffle
        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }
        
        // 처음 5개 선택하고 정렬
        return numbers.slice(0, 5).sort((a, b) => a - b);
    }
    
    // 결과 화면에 선택된 번호들 표시
    function displayResults(numbers) {
        selectedNumbersDiv.innerHTML = '';
        
        numbers.forEach((number, index) => {
            setTimeout(() => {
                const col = document.createElement('div');
                col.className = 'col-auto';
                
                const numberCard = document.createElement('div');
                numberCard.className = 'number-card';
                numberCard.innerHTML = `
                    <div class="d-flex flex-column align-items-center">
                        <i class="fas fa-user-check mb-2"></i>
                        <strong>${number}번</strong>
                    </div>
                `;
                
                col.appendChild(numberCard);
                selectedNumbersDiv.appendChild(col);
                
                // 카드 등장 사운드 효과 (선택적)
                if (window.AudioContext || window.webkitAudioContext) {
                    playTone(200 + (number * 10), 100);
                }
            }, index * 300);
        });
    }
    
    // 간단한 사운드 효과 함수
    function playTone(frequency, duration) {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration / 1000);
        } catch (e) {
            // 사운드 재생 실패시 무시
        }
    }
    
    // 앱 초기화
    function resetApp() {
        selectedNumbersDiv.innerHTML = '';
        resultContainer.classList.add('d-none');
        resultContainer.classList.remove('show');
        resetButton.classList.add('d-none');
        drawButton.classList.remove('d-none');
    }
    
    // 키보드 단축키 지원
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !drawButton.classList.contains('d-none')) {
            drawButton.click();
        } else if (e.key === 'r' && !resetButton.classList.contains('d-none')) {
            resetButton.click();
        } else if (e.key === 'Escape') {
            Swal.close();
        }
    });
    
    // 초기 로딩 애니메이션
    Swal.fire({
        title: '청소당번 뽑기',
        html: '<i class="fas fa-broom fa-2x text-primary mb-3"></i><br>준비되었습니다!',
        timer: 1500,
        showConfirmButton: false,
        customClass: {
            popup: 'rounded-4'
        }
    });
});
