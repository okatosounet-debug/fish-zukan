GROUPS.find(g=>g.id==="aomono").f.push("シマガツオ科");
DRAW.shimagatsuo=o=>{const c="smg"+(++gid),F=`fill="#4a525b" fill-opacity=".85" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`;let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#30363d"/><stop offset=".5" stop-color="#7d8790"/><stop offset="1" stop-color="#cdd3d8"/></linearGradient></defs><path ${F} d="M170,42 C190,20 206,6 222,2 C228,16 236,30 260,38 C330,46 400,74 448,106 Z"/><path ${F} d="M200,214 C214,236 226,250 240,254 C248,240 260,230 284,224 C350,208 410,178 448,142 Z"/><path ${F} d="M462,124 L542,38 C550,52 534,96 520,124 C534,152 550,196 542,210 Z"/><path d="M40,140 C40,108 70,62 150,44 C250,30 360,62 450,110 L470,124 L450,140 C360,188 250,220 150,214 C80,206 44,172 40,140 Z" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.3"/><path ${F} d="M150,132 C190,118 240,114 290,120 C240,132 190,142 152,142 Z"/><path ${F} d="M128,190 L134,214 L148,194 Z"/><path d="M128,62 C108,100 110,150 130,188" fill="none" stroke="var(--fish-line)" stroke-width="1.2" opacity=".7"/><path d="M40,140 C48,150 60,152 72,148" fill="none" stroke="var(--fish-line)" stroke-width="1.5"/><circle cx="90" cy="108" r="15" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="89" cy="108" r="7.5" fill="#13212b"/><circle cx="86" cy="105" r="2" fill="#fff"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"20 0 560 260"}" role="img" aria-label="${o.label||"シマガツオのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
smgBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「シマガツオ」",u:"https://www.zukan-bouz.com/syu/%E3%82%B7%E3%83%9E%E3%82%AC%E3%83%84%E3%82%AA"},
smgFB:{t:"FishBase「Brama japonica, Pacific pomfret」",u:"https://www.fishbase.se/summary/Brama-japonica.html"},
smgHonda:{t:"Honda釣り倶楽部 釣り魚図鑑「シマガツオ」",u:"https://www.honda.co.jp/fishing/picture-book/shimagatsuo/"},
smgSasaki:{t:"Sasaki S, Yamamoto S, Shimazaki K（1981）シマガツオの生態学的研究 II．亜寒帯海域における南北分布の一例．北大水産彙報 32(3):225-233",u:"https://eprints.lib.hokudai.ac.jp/repo/huscap/all/23762/32(3)_P225-233.pdf"},
smgPearcy:{t:"Pearcy WG, Fisher JP, Yoklavich MM（1993）Biology of the Pacific pomfret (Brama japonica) in the North Pacific Ocean. Can J Fish Aquat Sci 50:2608-2625",u:"https://swfsc-publications.fisheries.noaa.gov/publications/CR/1993/9367.PDF"},
smgGrow:{t:"Growth of the Pacific pomfret, Brama japonica: a comparison between otolith and length-frequency (MULTIFAN) analysis. Can J Fish Aquat Sci（1995）doi:10.1139/f95-863",u:"https://www.sciencegate.app/document/10.1139/f95-863"},
smgWtnb:{t:"Watanabe H, Kubodera T, Kawahara S（2003）Feeding habits of Pacific pomfret Brama japonica in the transition zone of the central North Pacific. Fish Sci 69:269-276",u:"https://www.jstage.jst.go.jp/article/fishsci1994/69/2/69_2_269/_article/-char/ja"},
smgTH:{t:"TSURI HACK「エチオピアと呼ばれる魚『シマガツオ』の生態や釣り方&絶品レシピ」",u:"https://tsurihack.com/1872"},
smgWikiJ:{t:"Wikipedia（日本語）「シマガツオ」",u:"https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%9E%E3%82%AC%E3%83%84%E3%82%AA"},
smgOgino:{t:"荻野星・田城文人・松沼瑞樹（2019）日本海から得られたマルバラシマガツオとチカメエチオピア（シマガツオ科）の記録．魚類学雑誌 66(2):245-252",u:"https://www.jstage.jst.go.jp/article/jji/66/2/66_19-019/_article/-char/ja/"}
});
Object.assign(FIGS,{
"smg-body":()=>figKeysK("シマガツオの体（見分けのポイント）",{kind:"shimagatsuo",vbK:"10 -14 580 280",label:"番号付きのシマガツオの図",marks:[[1,120,70,60,20],[2,90,108,40,200],[3,222,6,300,10],[4,520,124,560,240],[5,230,126,250,180]]},
["<b>目と目の間が大きく張り出す</b>（ぼうず）","<b>目が大きい</b>（Honda）","背びれは1基。<b>前が鎌のように高い</b>（ぼうず）","<b>尾びれが深く切れ込む</b>（Honda）","体は卵形で薄い。<b>うろこは硬く細かい</b>（Honda）"],"模式図。生きているときは明るい銀色。死ぬと時間とともに黒ずむ（Honda）。"),
"smg-compare":()=>figPair("中深場で掛かる黒っぽい魚",[["シマガツオ","シマガツオ科 シマガツオ属",{kind:"shimagatsuo",label:"シマガツオの模式図"},"体高が高く平たい。尾びれが深く二叉"],["メダイ","イボダイ科 メダイ属",{kind:"medai",label:"メダイの模式図"},"体は長めの楕円。尾の切れ込みは浅め"]],"ぼうずコンニャク・Honda による。体の高さと尾の形で分かる。"),
"smg-size":()=>figBarsH("北太平洋の流し網で獲れた大きさ（尾叉長cm）",[["小型群の山",22,"var(--r1)"],["中型群の山",41,"var(--sea)"],["大型群の山",51,"var(--r2)"],["2万尾超の最大",61.4,"var(--r3)"]],"cm","山は Sasaki ほか（1981、東経175°30′・7〜8月）。最大は Pearcy ほか（1993）。50cm超は2万尾中26尾。"),
"smg-temp":()=>figThermo("獲れた表面水温（北太平洋）",[[8,"大型魚の下限とされる"],[13,"これ未満では小型魚はまれ"],[22,"漁獲があった上限"]],"Pearcy ほか（1993）。FishBase は9〜21℃とする。"),
"smg-season":()=>figGantt("シマガツオの一年（北太平洋）",[["産卵（亜熱帯）",[[12,12,"var(--r3)"],[1,2,"var(--r3)"]]],["北へ回遊",[[4,6,"var(--sea)"]]],["亜寒帯で索餌",[[7,9,"var(--r2)"]]],["釣期（日本・説）",[[4,8,"var(--ochre)"]]]],"Sasaki ほか（1981）。釣期は TSURI HACK の見立てで、年により群れが来ない（Honda）。")
});
FISH.push({
id:"shimagatsuo",name:"シマガツオ",kana:"しまがつお 縞鰹 エチオピア オッペタンコ テツビン ビヤ クロマナガツオ ヒラブタ Pacific pomfret Brama japonica",
sci:"Brama japonica",author:"Hilgendorf, 1878",
en:"Pacific pomfret",family:"シマガツオ科 シマガツオ属",
base:"本州中部太平洋側の沖合、水深およそ150〜400m（相模湾の船釣りは160〜200m）。夜は表層へ浮く",
hero:{kind:"shimagatsuo"},heroCap:"薄い卵形の体と深く切れ込んだ尾。通称エチオピア",
rating:[1,1,1,2,2,2,2,2,1,1,1,1],spawn:[12,1,2],
lead:"北太平洋を大回遊する沖の魚。昼は深場、夜は海面近くへ上がる。",
profileSrc:["smgBouz","smgFB","smgHonda"],
profile:[
["和名","シマガツオ [確]"],
["学名","<i>Brama japonica</i> [確]"],
["英名","Pacific pomfret [確]"],
["分類","シマガツオ科 シマガツオ属 [確]"],
["大きさ","普通40cm前後。最大60cm級 [確]"],
["水深","表層〜620m。昼は深く夜は浅い [確]"],
["産卵期","冬、亜熱帯の沖とされる [説]"],
["主な釣り方","中深場の胴突き・ジギング [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>シマガツオ科シマガツオ属 [確]。</p>
<p><b>記載。</b>1878年、ヒルゲンドルフ [確]。</p>
<p><b>学名。</b>日本産の標本に由来する [確]。</p>
<p><b>通称。</b>全国で「エチオピア」と呼ばれる [確]。</p>
<p><b>由来。</b>1935年ごろの大漁と、当時の国際情勢から [説]。</p>
<p><b>地方名。</b>オッペタンコ（相模湾）、テツビン（焼津の一部）など [確]。</p>
<p class="note">エチオピアの由来は複数の説があり要確認。</p>`,src:["smgBouz","smgWikiJ","smgFB"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="smg-body"></figure>
<p><b>体形。</b>卵形で、左右にとても平たい [確]。</p>
<p><b>頭。</b>目と目の間が大きく張り出す [確]。</p>
<p><b>目。</b>大きい [確]。</p>
<p><b>背びれ。</b>1基。前の方が高い [確]。</p>
<p><b>尾びれ。</b>深く湾入する [確]。</p>
<p><b>色。</b>生時は明るい銀色。死後は黒ずむ [確]。</p>
<p><b>うろこ。</b>硬く細かい [確]。</p>
<figure class="fig" data-fig="smg-compare"></figure>
<p class="note">近い仲間にマルバラシマガツオ・チカメエチオピアがいる。鰓耙・ひれの数で見分ける（要確認）。</p>`,src:["smgBouz","smgHonda","smgFB","smgOgino","mdiBouz"]},
{h:"分布と生息環境",html:`
<p><b>日本。</b>北海道〜土佐湾の太平洋、北海道〜九州北岸の日本海 [確]。</p>
<p><b>そのほか。</b>伊豆・小笠原、東シナ海の大陸棚斜面 [確]。</p>
<p><b>海外。</b>北太平洋全体。ベーリング海〜ペルー [確]。</p>
<p><b>水深。</b>日中150〜400m、夜は表層へ [確]。</p>
<figure class="fig" data-fig="smg-temp"></figure>
<p><b>水温。</b>8〜22℃で獲れた。小型は13℃以上が中心 [確]。</p>
<p><b>沿岸。</b>岸近くで獲れることは少ない [確]。</p>
<p class="note">本州中部に来る群れの出どころは知見乏しい。</p>`,src:["smgBouz","smgHonda","smgFB","smgPearcy"]},
{h:"生活史",html:`
<figure class="fig" data-fig="smg-season"></figure>
<p><b>産卵。</b>冬に亜熱帯の沖で産むとされる [説]。</p>
<p><b>長い産卵期。</b>ふ化日の逆算では長期にわたる [確]。</p>
<p><b>北上。</b>春に北へ。9月までに北の端へ [確]。</p>
<p><b>先頭。</b>大きい魚ほど北に早く進むらしい [説]。</p>
<p><b>速さ。</b>6〜8月に緯度で2〜4.5度北上した [確]。</p>
<figure class="fig" data-fig="smg-size"></figure>
<p><b>成長。</b>耳石では速く、最高3歳ほど [確]。</p>
<p><b>寿命。</b>FishBase は最高9歳とする。説が分かれる [説]。</p>
<p><b>成熟。</b>体長36cm前後で成熟とされる [説]。</p>
<p class="note">日本近海の仔稚魚は春に現れるが、生活史は知見乏しい。</p>`,src:["smgSasaki","smgPearcy","smgGrow","smgFB","smgHonda"]},
{h:"食性と行動",html:`
<p><b>小型。</b>主に端脚類を食べる [確]。</p>
<p><b>中・大型。</b>主にイカ類。ツメイカの仲間が中心 [確]。</p>
<p><b>魚。</b>大きくなるほど魚を食べる割合が増える [確]。</p>
<p><b>役割。</b>イカは北上のエネルギー源とみられる [説]。</p>
<p><b>昼夜。</b>昼は深場、夜は表層に浮く [確]。</p>
<p><b>栄養段階。</b>4.4と推定 [説]。</p>
<p class="note">群れの大きさや昼夜の移動距離は知見乏しい。</p>`,src:["smgWtnb","smgHonda","smgBouz","smgFB"]}
],
calSrc:["smgTH","smgHonda","smgBouz"],
calendar:{rows:[
["1","産卵期（亜熱帯・説）","沖の中深場","中〜大","△","中深場の胴突き"],
["2","産卵期（亜熱帯・説）","沖の中深場","中〜大","△","中深場の胴突き"],
["3","北上の準備","沖の中深場","中〜大","△","中深場の胴突き"],
["4","北上の始まり","沖の中深場・夜は表層","中〜大","○","胴突き・ジギング"],
["5","北上","沖の中深場・夜は表層","中〜大","○","胴突き・ジギング"],
["6","北上","沖の中深場・夜は表層","中〜大","○","胴突き・ジギング"],
["7","亜寒帯で索餌","沖の中深場・夜は表層","中〜大","○","胴突き・ジギング"],
["8","亜寒帯で索餌","沖の中深場・夜は表層","中〜大","○","胴突き・ジギング"],
["9","北限に達する","沖の中深場","中〜大","△","中深場の胴突き"],
["10","南下（説）","沖の中深場","中〜大","△","中深場の胴突き"],
["11","南下（説）","沖の中深場","中〜大","△","中深場の胴突き"],
["12","産卵期（亜熱帯・説）","沖の中深場","中〜大","△","中深場の胴突き"]],
note:"4〜8月がよいとする記事がある [経]。旬は秋〜春の見立て [説]。年により群れが来ない [確]。"},
tactics:[
["中深場の胴突き","4〜8月中心（年で変わる）","本州中部の沖、水深160〜200m（相模湾の例）","日中","底〜底から少し上","胴調子3m前後・PE3〜4号・リーダー8〜10号・ハリス2本・オモリ100号前後（要確認）","サンマ・サバ・アジの切り身、イカ、イワシ一尾掛け","水中ライトや発光体で寄せる [経]"],
["スロー／ディープジギング","4〜8月中心","沖の中深場の群れ","日中","反応の出た層","7ft前後・PE1.5号・リーダー20lb前後を3m・ジグ100〜200g","グロー・メッキ系のジグ","掛けた後は海面まで強く引く。ドラグは2〜3kg目安（要確認）[経]"],
["投げ・ちょい投げ","—","岸からは届かない","—","—","—","—","岸近くで獲れることは少ない。投げ釣りの対象外 [確]"]],
tacticsNote:"深場の船釣りなので救命胴衣を着る [経]。オモリ100号を扱うので船長の合図で投入する [経]。うろこは硬く手を切りやすい。手袋を使う [経]。釣ったらすぐ締め、冷やす [経]。採捕の規則は都県・遊漁船ごとに要確認。",
logic:[
{q:"「深海の魚はずっと深場にいる」",v:"否定的",c:"s",a:"昼は150〜400mにいて、夜は表層へ浮く。",src:["smgHonda","smgBouz"]},
{q:"「回遊魚は毎年同じ時期に来る」",v:"否定的",c:"k",a:"釣期は年で変わり、回遊がない年もある。漁獲も不安定。",src:["smgHonda","smgBouz"]},
{q:"「冷たい北の海の魚」",v:"一部否定",c:"s",a:"夏は亜寒帯で餌を食べるが、冬は亜熱帯で産卵するとされる。",src:["smgSasaki","smgPearcy"]},
{q:"「大きい個体はかなり年寄り」",v:"評価が分かれる",c:"s",a:"耳石では最高3歳ほどの速い成長。一方 FishBase は9歳とする。",src:["smgGrow","smgFB"]},
{q:"「白身は淡白で刺身に向かない」",v:"否定的",c:"k",a:"生では柔らかくバターのような甘み。刺身の評価は高い。",src:["smgBouz"]}],
fishery:`
<p><b>漁法。</b>底曳き網が中心 [確]。</p>
<p><b>ほかの漁法。</b>刺し網・まき網・延縄 [確]。</p>
<p><b>量。</b>不安定。大漁の年も皆無の年もある [確]。</p>
<p><b>産地。</b>三陸などからまとまって入荷 [確]。</p>
<p><b>混獲。</b>北太平洋のイカ流し網で大量に獲れた [確]。</p>
<p><b>数。</b>1990年に1億3290万尾、1991年に820万尾 [確]。</p>
<p><b>漁獲への弱さ。</b>中〜高（100点中49）と推定 [説]。</p>
<p class="note">国の資源評価の対象外（要確認）。IUCN は未評価 [確]。</p>`,
fisherySrc:["smgBouz","smgWikiJ","smgPearcy","smgFB"],
food:`
<p><b>身。</b>わずかに赤みのある白身 [確]。</p>
<p><b>生。</b>柔らかく、バターのような甘み [確]。</p>
<p><b>加熱。</b>白濁するが、あまり締まらない [確]。</p>
<p><b>料理。</b>刺身・塩焼き・粕漬け・ムニエル・竜田揚げ [確]。</p>
<p><b>油と相性。</b>揚げ物やムニエルに向く [確]。</p>
<p><b>下ごしらえ。</b>硬いうろこは逆方向に波ごと引く [確]。</p>
<p class="note">体長41cmで約1.4kgの例がある [確]。</p>`,
foodSrc:["smgBouz","smgHonda"],
stories:[
{h:"魚の名は「エチオピア」",b:"市場や釣り船での呼び名。",f:"1935年ごろの大漁と国際情勢が由来とされる。",src:["smgWikiJ","smgBouz"],c:"説"},
{h:"夜だけ海面に来る",b:"昼は150〜400mの深場。",f:"夜になると表層まで浮き上がる。",src:["smgHonda"],c:"確"},
{h:"1年で1億尾以上の混獲",b:"北太平洋のイカ流し網。",f:"1990年に1億3290万尾が網に掛かった。",src:["smgPearcy"],c:"確"},
{h:"大物が先に北へ",b:"夏の北上回遊。",f:"大きい群れほど北にいて、移動の先頭に立つ。",src:["smgSasaki"],c:"説"},
{h:"2万尾に26尾",b:"50cmを超える大物。",f:"2万尾超を測って26尾だけ。最大は61.4cm。",src:["smgPearcy"],c:"確"},
{h:"死ぬと黒くなる",b:"生きているときは明るい銀色。",f:"時間がたつと黒ずむ。",src:["smgHonda"],c:"確"},
{h:"日本海で親戚の最北記録",b:"京都府の日本海沿岸。",f:"マルバラシマガツオなど2種の最北記録が出た。",src:["smgOgino"],c:"確"}],
mysteries:[
"日本近海での産卵場は知見乏しい",
"寿命が3歳か9歳か、決着していない",
"群れが来る年と来ない年の理由は要確認",
"本州中部の群れと北太平洋の群れの関係は要確認",
"流し網が減った後の資源の変化は知見乏しい",
"エチオピアの名の由来は要確認"],
mysterySrc:["smgHonda","smgGrow","smgFB","smgBouz","smgPearcy","smgWikiJ"],
allSrc:["smgBouz","smgFB","smgHonda","smgSasaki","smgPearcy","smgGrow","smgWtnb","smgTH","smgWikiJ","smgOgino","mdiBouz"]
});
