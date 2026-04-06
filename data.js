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

<div class="detail-section" style="margin-top:20px"><strong>二、史籍信息细节</strong></div>

<div class="detail-section"><strong>（一）史籍基本信息：</strong><br>
《景德传灯录》由北宋苏州承天寺僧人释道原编撰，初名《佛祖同参集》，成书于宋真宗景德年间（1004—1007），为佛教禅宗首部以“灯录”命名的史传著作。道原编成后经杨亿等人勘定，宋真宗敕令编入大藏经流通。</div>

<div class="detail-section"><strong>（二）作者信息：</strong><br>
道原，北宋法眼宗禅僧，属天台德韶法系。系天台韶国师之嗣，法眼清凉益之孙。</div>

<div class="detail-section"><strong>（三）成书年代：</strong><br>
景德三年<br>
相关史料：<br>
据王随《传灯玉英集》后序记载，“文明武定章圣元孝皇帝在宥之九载，有江吴僧道源采七佛而下暨历世高贤尊宿言句，编成传灯录三十轴，诣阙进焉。寻诏名臣刊修臻毕，遂成钜典，模印颁行。”可知释道原《景德传灯录》于宋真宗在位第九年，即景德三年（1006）书成诣阙上进。</div>

<div class="detail-section"><strong>（四）传日时间：</strong><br>
无准确时间，据史料有：熙宁-元丰年间、淳祐年间<br>
相关史料：<br>
据《参天台五台山记》的记载，日本延历寺阿闍梨成寻于后三条延久四年(1072年)由杭州登陆入宋，巡游汴京、天台、五台等，并谒见宋神宗。成寻将从中国得到的经藏，委托给随行的五位弟子，陆续携带归国，本人于宋神宗元丰四年(1081年)卒于汴京开宝寺。宋神宗曾赠送成寻经藏四百十三卷，已被送回日本。其中有《景德传灯录》一部共三十三卷。四条天皇仁治二年(1241年)日本东福寺开山圣一国师圆尔辩圆自中国归，携回汉籍内外文献数千卷。1353年东福寺第二十八世大道一以据圣一国师藏书编纂成《普门院经论章疏语录儒书等目录》。其“宿部”着录《传灯录》一部三十册;其“张部”著录《传灯录》一部五册。</div>

<div class="detail-section"><strong>（五）相关记载：</strong><br>
1. 中日汉文大藏经收录细目</div>

<table>
<tr><td>【崇宁藏】</td><td>No.1270《景德传灯录》<br>卷数：30<br>千字文：振(511)-世(513)</td></tr>
<tr><td>【毘卢藏】</td><td>No.1271《景德传灯录》宋道原纂<br>千字文：振(511)-世(513)</td></tr>
<tr><td>【赵城金藏】</td><td>No.1507《景德传灯录》<br>卷数：30<br>千字文：禅-云</td></tr>
<tr><td>【碛砂藏】</td><td>No.1292《景德传灯录》宋 道原纂<br>部别： / 册数：33 / 页数：301 / 卷数：30<br>千字文：振 1 (511)-世 10 (513)</td></tr>
<tr><td>【普宁藏】</td><td>No.1285《景德传灯录》<br>卷数：30<br>千字文：振(511)-世(513)</td></tr>
<tr><td>【至元录】</td><td>No.1642《景德传灯录》沙门道源纂<br>卷数：30<br>千字文：勉(701)-祗(703)</td></tr>
<tr><td>【洪武南藏】</td><td>No.1144《景德传灯录》僧道原 纂<br>册数：183-184 / 页数：262 / 卷数：30<br>千字文：振 1 (511)-世 10 (513)</td></tr>
<tr><td>【永乐南藏】</td><td>No.1507《景德傅灯录》<br>部别：此方撰述<br>千字文：桓(545)-匡(547)</td></tr>
<tr><td>【永乐北藏】</td><td>No.1596《景德传灯录》宋道源纂<br>部别：此土著述 / 册数：153-154 / 页数：167 / 卷数：30<br>千字文：合-弱</td></tr>
<tr><td>【嘉兴藏】</td><td>No.1516《景德传灯录》宋道源纂<br>部别：此土著述 / 法宝总目录经号：1515<br>千字文 / 函号：［正藏］ 合(548)-弱(550)</td></tr>
<tr><td>【乾隆藏】</td><td>No.1584《景德传灯录》宋 道原纂<br>部别：此土著述 / 册数：136 / 页数：1 / 卷数：30<br>千字文：誉丹青</td></tr>
<tr><td>【缩刻藏】</td><td>No.1791《景德传灯录》宋道原纂<br>部别：支那撰述-诸宗部-禅宗 / 卷数：30<br>千字文：云 5 (33)-云 6 (33)</td></tr>
<tr><td>【卍正藏】</td><td>No.1531《景德传灯录》宋 道原纂<br>部别：此土著述 / 册数：58 / 页数：639 / 卷数：30</td></tr>
<tr><td>【大正藏】</td><td>No.2076《景德传灯录》宋 道原纂<br>部别：史传部三 / 册数：51 / 页数：196 / 卷数：30</td></tr>
<tr><td>【佛教大藏經】</td><td>No.1990《景德传灯录》宋 道原纂<br>部别：诸宗部三 禅宗 / 册数：70-71 / 页数：897 / 卷数：30</td></tr>
<tr><td>【中華藏】</td><td>No.1683《景德传灯录》僧道原纂<br>册数：74 / 页数：1 / 卷数：30 / 底本：金藏广胜寺本 影印宋碛砂藏本</td></tr>
</table>

<div class="detail-section"><strong>（六）参考文献：</strong><br>
【1】王随《传灯玉英集·残卷》, 台北:新文丰出版股份有限公司, 1993年, 第441页。<br>
【2】志磐《佛祖统纪》, 江苏广陵古籍刻印社, 1992年。<br>
【3】郭声波点校,《宋会要辑稿·蕃夷道释》, 成都: 四川大学出版社, 2010年。<br>
【4】脱脱等撰, 中华书局编辑部点校, 《宋史》, 北京: 中华书局, 1985年。<br>
【5】陈垣《中国佛教史籍概论》, 上海书店出版社, 1999年, 第74页。<br>
【6】严绍璗《日藏汉籍善本书录》, 北京:中华书局, 2007年。<br>
【7】[日]石井修道《宋代禅籍逸书序跋考》, 《驹泽大学佛教学部论集》第8卷, 1977年。<br>
【8】[日]释成寻原著, 白化文, 李鼎霞校点,《参天台五台山记》, 石家庄:花山文艺出版社, 2008年。</div>`
            }
        ]
    },
    { name: "五灯会元", author: "释普济", year: "南宋淳祐十二年", versions: [{ version: "明嘉靖刊本", detail: "详情..." }] },
    { name: "禅林僧宝传", author: "释惠洪", year: "北宋宣和六年", versions: [{ version: "元刊本", detail: "详情..." }] }
];
