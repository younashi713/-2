// 警報文（5種類）
let warnings = [
    "緊急地震速報",
    "高潮に注意",
    "土砂災害警戒情報",
    "津波！逃げて！",
    "熱中症警戒アラート"
];

// 色（4種類）
let colors = [
    { textColor: "white", bgColor: "red" },
    { textColor: "white", bgColor: "yellow" },
    { textColor: "white", bgColor: "purple" },
    { textColor: "white", bgColor: "black" }
];

// 点滅あり／なし
let blinkOptions = [true, false];

// ★ 8通りの組み合わせを作成（色 × 点滅）
let combinations = [];
for (let color of colors) {
    for (let blink of blinkOptions) {
        combinations.push({ color: color, blink: blink });
    }
}

// ★ ランダムに並び替え
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
shuffle(combinations);

// 状態管理
let index = 0;
let answerDone = false;
let ratingDone = false;
let blinkInterval = null;

// 結果保存
let results = [];

// 点滅開始
function startBlink() {
    const box = document.getElementById("color-box");
    let visible = true;

    if (blinkInterval) clearInterval(blinkInterval);

    blinkInterval = setInterval(() => {
        box.style.visibility = visible ? "hidden" : "visible";
        visible = !visible;
    }, 250);
}

// 点滅停止
function stopBlink() {
    if (blinkInterval) clearInterval(blinkInterval);
    document.getElementById("color-box").style.visibility = "visible";
}

// 表示
function showNext() {
    const box = document.getElementById("color-box");
    const combo = combinations[index];

    // 警報文は完全ランダム
    const warning = warnings[Math.floor(Math.random() * warnings.length)];

    box.textContent = warning;
    box.style.color = combo.color.textColor;
    box.style.backgroundColor = combo.color.bgColor;

    document.getElementById("message").textContent = "";

    // 点滅あり／なし
    if (combo.blink) {
        startBlink();
    } else {
        stopBlink();
    }

    // 記録
    results.push({
        warning: warning,
        color: combo.color,
        blink: combo.blink
    });
}

// 判定
document.getElementById("checkButton").onclick = () => {
    const userAnswer = document.getElementById("answerInput").value.trim();
    const last = results[results.length - 1];

    let score = (userAnswer === last.warning) ? 1 : 0;
    last.score = score;

    answerDone = true;

    document.getElementById("ratingTitle").style.display = "block";
    createRatingButtons();
};

// 評価ボタン生成
function createRatingButtons() {
    const container = document.getElementById("rating-buttons");
    container.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;

        btn.onclick = () => {
            results[results.length - 1].visibilityScore = i;
            ratingDone = true;

            document.getElementById("message").textContent =
                "評価完了。Enterキーまたは「次へ」で進んでください。";

            // ★ 評価が終わったら次へボタンを表示
            document.getElementById("nextButton").style.display = "inline-block";
        };

        container.appendChild(btn);
    }
}

// ★ 次へ進む共通処理
function proceedNext() {

    if (!answerDone || !ratingDone) {
        document.getElementById("message").textContent =
            "判定と評価を両方終えてから進んでください。";
        return;
    }

    index++;

    // 8通り終わったら音ページへ
    if (index >= combinations.length) {
        window.location.href = "sound.html";
        return;
    }

    // 状態リセット
    answerDone = false;
    ratingDone = false;
    document.getElementById("answerInput").value = "";
    document.getElementById("ratingTitle").style.display = "none";
    document.getElementById("rating-buttons").innerHTML = "";
    document.getElementById("message").textContent = "";

    // ★ 次へボタンを再び非表示にする
    document.getElementById("nextButton").style.display = "none";

    showNext();
}

// Enterキーで次へ
document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        proceedNext();
    }
});

// 「次へ」ボタンで次へ
document.getElementById("nextButton").onclick = () => {
    proceedNext();
};

// 初期表示
showNext();
