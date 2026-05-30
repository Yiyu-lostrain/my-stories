document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // 1. 初始化按鈕文字
    const currentTheme = htmlElement.getAttribute('data-theme') || 'light-snow';
    updateButtonText(currentTheme);

    // 2. 監聽點擊切換
    themeToggle.addEventListener('click', () => {
        const activeTheme = htmlElement.getAttribute('data-theme');
        const newTheme = (activeTheme === 'light-snow') ? 'night-rain' : 'light-snow';
        
        // 應用新主題並儲存
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // 更新按鈕
        updateButtonText(newTheme);
    });

    function updateButtonText(theme) {
        if (theme === 'night-rain') {
            themeToggle.textContent = '主題: 夜雨';
        } else {
            themeToggle.textContent = '主題: 淡雪';
        }
    }
});