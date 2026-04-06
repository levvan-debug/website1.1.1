let currentBook = null;

window.onload = function () {
    document.getElementById("siteTitle").innerText = siteConfig.title;
    document.getElementById("mainTitle").innerText = siteConfig.mainTitle;
    document.getElementById("noticeModal").innerHTML = noticeContent;
    document.getElementById("updateModal").innerHTML = updateContent;
    
    let ghtml = galleryData.map(i => `<div class="gallery-title">${i.title}</div><img class="gallery-img" src="${i.img}">`).join('');
    document.getElementById("galleryContent").innerHTML = ghtml;

    let bg = document.querySelector('.bg-slider');
    for(let i=0;i<3;i++) bg.innerHTML += `<div class="bg-slide"></div>`;
};

function goHome() {
    document.getElementById("searchInput").value = "";
    document.getElementById("resultLevel1").style.display = "none";
    closeVersionModal(); closeDetailModal(); closeGallery(); closeUpdate();
}
function searchBooks() {
    let kw = document.getElementById("searchInput").value.trim();
    let res = document.getElementById("resultLevel1");
    if (!kw) { res.style.display = "none"; return; }
    let list = bookData.filter(b => b.name.includes(kw) || b.author.includes(kw));
    res.style.display = "flex";
    res.innerHTML = list.map((b, idx) => `
    <div class="book-item" onclick="openVersionModal(${idx})">
        <div class="book-name">${b.name}</div>
        <div class="book-info">著者：${b.author}｜年代：${b.year}</div>
    </div>`).join('');
}
function openVersionModal(idx) {
    currentBook = bookData[idx];
    document.getElementById("versionTitle").innerText = currentBook.name;
    document.getElementById("versionList").innerHTML = currentBook.versions.map((v, i) => `
    <div class="version-item">
        <div class="version-label">版本：${v.version}</div>
        <button class="to-detail-btn" onclick="openDetailModal(${i})">查看详细信息</button>
    </div>`).join('');
    document.getElementById("versionModal").style.display = "flex";
}
function openDetailModal(idx) {
    document.getElementById("detailTitle").innerText = currentBook.name;
    document.getElementById("detailContent").innerHTML = currentBook.versions[idx].detail;
    document.getElementById("detailModal").style.display = "flex";
}
function closeVersionModal() { document.getElementById("versionModal").style.display = "none"; }
function closeDetailModal() { document.getElementById("detailModal").style.display = "none"; }
function openGallery() { document.getElementById("galleryModal").style.display = "flex"; }
function closeGallery() { document.getElementById("galleryModal").style.display = "none"; }
function closeNotice() { document.getElementById("noticeModal").style.display = "none"; }
function openUpdate() { document.getElementById("updateModal").style.display = "flex"; }
function closeUpdate() { document.getElementById("updateModal").style.display = "none"; }
