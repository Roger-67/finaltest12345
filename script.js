let ncyu = document.getElementById("logo");
ncyu.addEventListener("mouseover", function () {
	this.src = "https://roger-67.github.io/ncyu3832/cat1.jpg";
});
ncyu.addEventListener("mouseout", function () {
	this.src = "https://roger-67.github.io/ncyu3832/cat2.jpg";
});

let title = document.getElementById("title");
let content = document.getElementById("content");
let btn = document.getElementById("btn");
let list = document.getElementById("list");

btn.addEventListener("click", news);

function news() {
	list.innerHTML =
		list.innerHTML +
		`
    <div class="news">
        <h2>${title.value}</h2>
        <p>${content.value}</p><hr>
    </div>
    `;
}

// --- 記事本功能 ---
let note = document.getElementById("note");
let clearNote = document.getElementById("clearNote");
let saveStatus = document.getElementById("saveStatus");

// 載入先前儲存的記事
note.value = localStorage.getItem("ncyu_note") || "";

// 每次輸入時自動儲存
note.addEventListener("input", function () {
	localStorage.setItem("ncyu_note", note.value);
	saveStatus.textContent = "已自動儲存";
});

// 清空記事本
clearNote.addEventListener("click", function () {
	note.value = "";
	localStorage.removeItem("ncyu_note");
	saveStatus.textContent = "已清空";
});