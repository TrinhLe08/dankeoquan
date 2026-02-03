// js/lantern.js - Lantern rotation and interaction

document.addEventListener('DOMContentLoaded', function () {
    // Get elements
    const lantern = document.getElementById('lantern');
    const speedUpBtn = document.getElementById('speedUp');
    const speedDownBtn = document.getElementById('speedDown');
    const reverseBtn = document.getElementById('reverseBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const playBtn = document.getElementById('playBtn');
    const speedValue = document.getElementById('speedValue');
    const directionValue = document.getElementById('directionValue');
    const statusValue = document.getElementById('statusValue');

    // Get all face images for modal
    const faceImages = document.querySelectorAll('.face img');
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeModal = document.querySelector('.close-modal');

    // Initial state
    let speed = 5; // seconds for one full rotation
    let isReversed = false;
    let isPaused = false;
    let animationId = null;

    // Set initial animation
    updateLanternAnimation();

    // Update lantern animation based on current state
    function updateLanternAnimation() {
        // Clear existing animation
        lantern.style.animation = 'none';

        // Calculate animation duration
        const duration = speed;

        // Set new animation
        const animationName = isReversed ? 'rotateLanternReverse' : 'rotateLantern';
        lantern.style.animation = `${animationName} ${duration}s linear infinite`;

        // Control play state
        if (isPaused) {
            lantern.style.animationPlayState = 'paused';
            statusValue.textContent = 'Đã tạm dừng';
        } else {
            lantern.style.animationPlayState = 'running';
            statusValue.textContent = 'Đang quay';
        }

        // Update UI
        speedValue.textContent = speed;
        directionValue.textContent = isReversed ? 'Ngược chiều kim đồng hồ' : 'Theo chiều kim đồng hồ';
    }

    // Mouse interaction - pause on hover
    lantern.addEventListener('mouseenter', function () {
        lantern.style.animationPlayState = 'paused';
        statusValue.textContent = 'Đã dừng (chuột vào)';
    });

    lantern.addEventListener('mouseleave', function () {
        if (!isPaused) {
            lantern.style.animationPlayState = 'running';
            statusValue.textContent = 'Đang quay';
        }
    });

    // Control button events
    speedUpBtn.addEventListener('click', function () {
        if (speed > 1) {
            speed -= 1;
            updateLanternAnimation();
        }
    });

    speedDownBtn.addEventListener('click', function () {
        if (speed < 20) {
            speed += 1;
            updateLanternAnimation();
        }
    });

    reverseBtn.addEventListener('click', function () {
        isReversed = !isReversed;
        updateLanternAnimation();
    });

    pauseBtn.addEventListener('click', function () {
        isPaused = true;
        updateLanternAnimation();
    });

    playBtn.addEventListener('click', function () {
        isPaused = false;
        updateLanternAnimation();
    });

    // Image modal functionality
    faceImages.forEach(img => {
        img.addEventListener('click', function () {
            modal.style.display = 'block';
            modalImg.src = this.src;
            modalCaption.textContent = this.parentElement.querySelector('.face-label').textContent;
        });
    });

    // Close modal
    closeModal.addEventListener('click', function () {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Keyboard controls
    document.addEventListener('keydown', function (e) {
        switch (e.key) {
            case 'ArrowUp':
                e.preventDefault();
                if (speed > 1) {
                    speed -= 1;
                    updateLanternAnimation();
                }
                break;
            case 'ArrowDown':
                e.preventDefault();
                if (speed < 20) {
                    speed += 1;
                    updateLanternAnimation();
                }
                break;
            case 'r':
            case 'R':
                e.preventDefault();
                isReversed = !isReversed;
                updateLanternAnimation();
                break;
            case ' ':
                e.preventDefault();
                isPaused = !isPaused;
                updateLanternAnimation();
                break;
        }
    });

    // Add keyboard controls info
    const keyboardInfo = document.createElement('div');
    keyboardInfo.className = 'info-box';
    keyboardInfo.innerHTML = `
        <h3><i class="fas fa-keyboard"></i> Điều khiển bằng bàn phím</h3>
        <div class="stats">
            <div class="stat">
                <span class="stat-label">Mũi tên lên/xuống:</span>
                <span class="stat-value">Tăng/Giảm tốc độ</span>
            </div>
            <div class="stat">
                <span class="stat-label">Phím R:</span>
                <span class="stat-value">Đảo chiều quay</span>
            </div>
            <div class="stat">
                <span class="stat-label">Phím Space:</span>
                <span class="stat-value">Tạm dừng/Tiếp tục</span>
            </div>
        </div>
    `;

    // Add keyboard info to lantern info section
    const lanternInfo = document.querySelector('.lantern-info');
    if (lanternInfo) {
        lanternInfo.appendChild(keyboardInfo);
    }
});