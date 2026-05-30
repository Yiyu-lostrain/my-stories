
document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 資料填入區：請在下方陣列中，依樣式填入你想輪替的文字。
    // 每一條內容可以使用 <br> 標籤來換行，維持現代詩的排版美感。
    // ==========================================================================
    const quotes = [
        "獨倚樓欄斜望市<br>沉思世間百慕華",
        "昨夜如雨落下",
        "冬歌夜雪幾殘盡，曉月寧無聲。<br>俯仰承散絕境旅，蝶逝輓家遊故人。",
        "世人皆醒我獨醉",
        "蟬時雨<br>夏夜空"
    ];

    // ==========================================================================
    // 核心數學邏輯（自動依日期輪替，所有人同步）
    // ==========================================================================
    const contentElement = document.getElementById('daily-frost-content');
    
    if (contentElement && quotes.length > 0) {
        // 1. 獲取本地當前的年、月、日
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1; // 月份從 0 開始，故 +1
        const date = now.getDate();

        // 2. 將年月日組合成一個獨特的整數數字（例如 20260530）
        const dateIdentifier = year * 10000 + month * 100 + date;

        // 3. 使用餘數運算 (%)，算出當天對應到陣列中的哪一個索引
        // 這樣不論你有幾句話，它都會在放完後自動從頭循環，絕對不會出錯
        const targetIndex = dateIdentifier % quotes.length;

        // 4. 將內容注入到網頁中
        contentElement.innerHTML = quotes[targetIndex];
    }
});