const siteConfig = {
    title: "中国佛教史籍在日本的流传与演变",
    mainTitle: "中国佛教史籍在日本的流传与演变"
};

const galleryData = [
    { title: "日本自编佛教史籍主要载体大藏经演变与流传示意图", img: "https://i.imgs.ovh/2026/04/06/ZQ3zUn.png" },
    { title: "日藏善本所见中日佛教史籍传播信息网络示意图", img: "https://i.imgs.ovh/2026/04/07/ZWj6SQ.png" },
    { title: "日藏善本所见中日佛教史籍交流情况示意图", img: "https://i.imgs.ovh/2026/04/06/ZQ38Oe.png" }
];

const noticeContent = `
<div class="noticeBox">
    <div class="noticeTitle">数据库公告</div>
    <div class="noticeText">数据库测试中，通过搜索/点击《景德传灯录》进行体验</div>
    <div style="margin-top:24px; border-top:1px solid #eee; padding-top:20px;">
        <div style="font-weight:bold; color:#c0392b; margin-bottom:10px;">——更新情况——</div>
        <div style="line-height:1.8;">
            1.0.1：<br>
            1、优化界面布局<br>
            2、新增图集功能<br>
            3、景德传灯录个案情况录入
        </div>
        <div style="text-align:right; margin-top:10px;">项目团队</div>
    </div>
    <button class="noticeBtn" onclick="closeNotice()" style="margin-top:20px;">我已知悉</button>
</div>
`;

const updateContent = `
<div class="noticeBox">
    <div class="noticeTitle">更新公告</div>
    <div class="noticeText" style="line-height:2;">
        26.4.6更新公告：<br>
        1、优化界面布局<br>
        2、新增图集功能<br>
        3、景德传灯录个案情况录入
    </div>
    <div style="text-align:right; margin-top:10px; font-size:16px;">项目团队网页管理员 孟子杰</div>
    <button class="noticeBtn" onclick="closeUpdate()">关闭</button>
</div>
`;

const bookData = [
    {
        name: "景德传灯录",
        author: "释道原",
        year: "北宋景德年间",
        versions: [
            {
                version: "元延祐丙辰湖州禅幽庵刊本",
                detail: `<div class="detail-title">《景德传灯录》</div>
<div class="detail-section"><strong>一、佛教史籍史籍信息一览</strong></div>
<table>
<tr><td>类型</td><td>灯录</td></tr>
<tr><td>名称</td><td>《景德传灯录》</td></tr>
<tr><td>别称（如有）</td><td>《佛祖同参集》</td></tr>
<tr><td>作者</td><td>道原</td></tr>
<tr><td>成书年代</td><td>景德三年（1006年）</td></tr>
<tr><td>传日日期</td><td>熙宁-元丰、淳祐</td></tr>
<tr><td>相关记载</td><td>有（链接跳转）</td></tr>
<tr><td>参考文献</td><td>有（链接跳转）</td></tr>
</table>
`
            },
            {
                version: "明万历三十四年贺学礼刊本",
                detail: `<div class="detail-title">《景德传灯录》</div>详情内容...`
            }
        ]
    },
    { name: "五灯会元", author: "释普济", year: "南宋淳祐十二年", versions: [{ version: "明嘉靖刊本", detail: "详情..." }] },
    { name: "禅林僧宝传", author: "释惠洪", year: "北宋宣和六年", versions: [{ version: "元刊本", detail: "详情..." }] }
];
