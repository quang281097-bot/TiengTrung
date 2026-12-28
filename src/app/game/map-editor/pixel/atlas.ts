// Source coordinates in the original 756 × 1344 city atlas. Bounds are half-open.
// A mask traces the visible silhouette. Patches repeat nearby facade pixels where
// an independently movable object obscures the building behind it.
export const width = 756, height = 1344;
export const groups = {
  buildings: 'Nhà và cửa hàng', trees: 'Cây xanh', garden: 'Vườn và hoa',
  street: 'Đồ đường phố', goods: 'Đồ cửa tiệm', fences: 'Rào và lan can', signs: 'Biển hiệu',
};
export type Group = keyof typeof groups;
type Box = [number, number, number, number];
type Patch = [number, number, number, number, number, number, number?, number?];
export type Asset = {
  id: string; title: string; group: Group; x: number; y: number; w: number; h: number;
  mask?: string; patches?: Patch[]; sourceX: number; sourceY: number; metal?: boolean;
};
export const atlas: Asset[] = [];
let group: Group = 'buildings';
function add(id: string, title: string, [x,y,r,b]: Box, mask?: string, patches?: Patch[]) {
  const item = { id, title, group, x, y, w: r-x, h: b-y, mask, patches, sourceX: x, sourceY: y };
  atlas.push(item);
  return item;
}
// Reuse the unobscured instance for matching fixtures that are partially covered.
function repeat(item: Asset, id: string, x: number, y: number) {
  atlas.push({ ...item, id, x, y });
}
const round = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${h-2*r}q0 ${r} -${r} ${r}h-${w-2*r}q-${r} 0 -${r} -${r}v-${h-2*r}q0 -${r} ${r} -${r}Z`;

// Objects along the edge of the original painting are kept as separate fragments.
add('north-house','Nhà phía bắc',[109,0,219,40],'M109 0H219V10H213V40H201V36H121V40H113V11H109Z');
add('north-shop','Tiệm phía bắc',[540,0,655,44],'M540 0H655V24H626V44H546V35H540Z');
add('south-house','Nhà mái đỏ phía nam',[0,1249,228,1344],'M0 1256H196V1249H210V1256H227V1320H224V1344H10V1331H6V1295H0Z');
group = 'trees';
add('upper-tree','Cây sau vườn',[0,92,77,209],'M27 93Q55 90 66 119Q79 131 74 152Q72 170 42 173L36 181L42 209H24L30 183L24 172Q0 170 0 151V127Q4 110 27 93Z');
add('tea-tree','Cây sau tiệm trà',[564,85,647,192],'M597 86Q623 82 636 113Q655 136 634 160L618 167L623 190H586L591 160L568 150Q558 130 576 105Z');
add('right-tree','Tán cây bên phải',[704,110,756,175],'M705 163Q710 117 742 110L756 115V175H708Z');
add('park-shade','Cây đầu công viên',[124,972,206,1093],'M155 974Q184 970 194 998Q214 1024 196 1041Q181 1052 173 1051L169 1057V1077L177 1089L165 1086L155 1091L160 1076V1052Q126 1048 124 1026Q123 993 155 974Z');
add('west-tree','Cây đầu phố cà phê',[9,366,89,477],'M39 367Q65 363 79 390Q97 419 78 437L55 444V477H43V445Q19 444 10 420Q7 389 39 367Z');
add('east-tree','Cây sau siêu thị',[552,384,634,480],'M581 385Q614 378 626 411Q645 447 601 462L598 480H587V461Q554 458 552 434Q550 402 581 385Z');
add('market-tree','Cây cạnh siêu thị',[697,377,756,496],'M735 378Q747 376 756 381V451L742 456L740 480L746 493L735 490L725 495L730 479V455Q698 450 698 424Q697 393 735 378Z');
add('south-left-tree','Tán cây mép trái',[230,1296,313,1344],'M230 1344Q232 1310 261 1298Q294 1292 313 1344Z');
add('south-tree','Cây cạnh bậc thang',[470,1308,533,1344],'M470 1344Q479 1314 500 1309Q523 1311 533 1344Z');
add('south-right-tree','Tán cây mép phải',[602,1289,756,1344],'M602 1344Q632 1303 655 1330Q679 1270 723 1300L730 1310L756 1307V1344Z');
group = 'garden';
add('top-hedge-west','Bờ cây hiên trái',[0,10,112,39],round(0,11,112,27,6),[[30,13,18,21,91,13,18,21]]);
add('top-hedge','Bờ cây tầng trên',[216,10,294,40],round(216,11,78,29,7));
add('top-hedge-east','Bờ cây hiên phải',[461,10,539,40],round(461,11,78,29,7));
add('north-hedge','Bờ cây cạnh ghế',[653,10,756,38],round(653,11,103,27,5),[[220,14,65,20,655,13,100,24]]);
add('home-shrub','Bụi cây sau nhà',[76,125,174,163],'M76 156Q88 112 124 133Q168 131 174 162H76Z');
add('bush','Bụi tròn bên nhà',[286,153,327,192],'M288 183Q284 156 305 154Q329 152 326 184Q308 197 288 183Z');
add('tea-bush','Bụi cây cạnh tiệm trà',[429,153,468,193],'M430 184Q426 159 448 154Q469 151 468 182Q451 199 430 184Z');
add('cafe-hedge','Hàng cây sau quán',[109,434,297,489],'M109 442Q109 434 119 434H284Q297 434 297 448V488H274V466H116Q109 466 109 459Z');
add('cafe-flowers','Khóm hoa sau quán',[204,453,276,485],round(204,453,72,31,7));
add('small-shrub','Bụi cây góc đông',[708,724,756,765],'M708 761Q713 704 756 735V765Z');

// Buildings are ordered behind the signs, street furniture and shop goods.
group = 'buildings';
add('home','Nhà Tiểu Tuyết',[73,130,244,304],
  'M74 146H105L122 130H126L144 146H209V134H222V146H239L244 207L238 211V289H205V303H167V289H81V213L74 215Z',
  [[85,248,17,24,83,278,17,12],[149,247,10,26,101,280,59,10],[177,210,62,6,177,218,62,19]]);
add('tea','Tiệm trà',[438,139,688,342],
  'M441 262Q453 267 466 206L456 203Q467 177 459 155Q466 163 482 153L483 140L490 145H582L590 140L592 151Q609 163 616 154Q611 181 622 198L600 205L606 216H687V327H568V341H504V328H470V281Q425 269 441 262Z',
  [[635,286,41,28,596,313,70,15],[478,235,32,9,502,245,72,30],
   [488,210,10,17,467,207,12,22],[590,211,8,17,598,207,11,22],
   [481,279,12,9,502,285,16,25],[549,279,12,9,558,285,15,25],[591,278,7,10,611,285,17,24]]);
add('tea-neighbor','Nhà gạch cạnh tiệm trà',[685,152,756,351],
  'M685 153H756V339H729V351H686V329H685Z');
add('cafe-side','Nhà mái bằng phía tây',[0,454,71,676],
  'M0 456H70V507H66V676H0Z',[[3,636,15,30,37,644,28,32],[20,477,15,22,41,458,17,21]]);
add('cafe-red','Quán mái đỏ',[66,477,179,678],
  'M67 492H153V479H166V493H178V678H68Z',
  [[78,638,24,34,106,639,61,38]]);
add('cafe','Quán cà phê',[176,478,316,678],
  'M177 478H298V600L312 616V620L298 623V674H294V677H177Z',
  [[187,509,7,26,190,510,93,26],[188,640,17,34,187,661,66,16],[264,644,17,28,290,655,8,19],
   [219,483,25,21,188,483]]);
add('market','Siêu thị',[458,472,709,668],
  'M459 472H707V566H708V600H704V668H463V600H459Z',
  [[465,570,51,20,533,570,99,20],[465,551,53,16,532,551,102,18],[466,591,54,10,534,590,98,10],
   [467,617,72,23,464,640,76,28],[628,627,74,24,627,648,76,20],
   [553,484,75,37,477,484],[555,484,63,48,635,484]]);
add('market-side','Tiệm cạnh siêu thị',[706,497,756,677],
  'M707 498H756V677H708Z',[[710,613,38,8,711,626,34,50]]);
add('brick-house','Nhà gạch mái đỏ',[0,726,104,926],
  'M0 738H78V726H91V739H103V926H0Z',[[53,903,46,8,55,914,45,12],[39,886,10,24,31,914,16,11]]);
add('yellow-house','Nhà vàng',[103,732,175,925],'M103 748H151V733H166V749H174V925H103Z');
add('bakery','Tiệm bánh',[172,738,303,933],
  'M174 739H298V838L303 856L298 863V907L261 932H174Z',
  [[233,811,18,25,181,837,74,26],[199,900,22,19,179,916,28,15],[215,744,23,26,184,744]]);
add('books','Hiệu sách',[454,697,610,934],
  'M469 710L495 697H607V847H610V859L606 862V934H505L468 908V863L454 858V804L469 799Z',
  [[488,867,15,10,514,856,57,21],[560,881,16,36,574,909,16,25],[521,888,26,24,515,925,42,9],
   [539,710,26,23,571,710]]);
add('green-shop','Hiệu sách mái xanh',[608,733,719,933],
  'M609 744H619V733H633V745H690V733H702V744H715V864H718V888H715V933H608Z',
  [[660,900,40,21,655,925,49,8]]);
add('blue-door','Nhà cửa xanh',[716,756,756,933],'M717 757H756V933H717Z');
add('greenhouse','Nhà kính',[575,1049,629,1146],
  'M576 1074L600 1050H626V1146H577Z');
add('florist','Tiệm hoa',[622,979,756,1176],
  'M622 984H732V980H745V985H756V1176H643V1119L631 1114L627 1103V1045H622Z',
  [[646,1051,9,40,657,1072,67,24],[646,1124,15,44,671,1124,85,52]]);

group = 'signs';
add('home-sign','Biển nhà',[177,217,224,237],round(177,217,47,20,3));
add('tea-sign','Biển trà quán',[501,242,575,275],round(501,242,74,33,4));
add('coffee-sign','Biển cà phê',[185,505,285,539],round(185,505,100,34,4));
add('market-sign','Biển siêu thị',[532,560,634,600],round(532,560,102,40,6));
add('bread-sign','Biển tiệm bánh',[179,838,257,865],round(179,838,78,27,6));
add('book-sign','Biển hiệu sách',[516,856,568,879],round(516,856,52,23,2));
add('florist-sign','Biển tiệm hoa',[656,1069,724,1099],round(656,1069,68,30,5));

group = 'garden';
add('home-roses','Bồn hoa trước nhà',[80,281,163,307],round(81,281,81,25,4));
add('home-bed','Bồn hoa cạnh nhà',[64,253,82,296],round(64,254,18,41,4));
add('home-bed-east','Bồn hoa bên phải',[237,249,255,291],round(238,249,17,42,5));
add('garden-flowers','Vườn hoa nhỏ',[263,268,295,324],'M265 318L268 300L276 299V278L289 268L294 276L292 310L278 322Z');
add('front-flowers','Luống hoa trước sân',[12,302,116,332],'M12 327L27 314L38 315L48 303L61 304L72 317L97 313L115 330L16 331Z');
add('stones','Lối đá sân nhà',[162,302,194,346],
  'M173 306Q186 300 194 306Q194 313 174 310Z M164 317Q174 311 187 317Q188 323 164 320Z M162 329Q176 324 184 330Q184 335 163 334Z M165 341Q179 335 191 342Q187 348 165 344Z');
add('planter','Cây cảnh trên hiên',[89,2,111,51],'M91 30L90 19L99 3L104 8L110 31L106 45L100 51L94 48Z');
add('balcony-pot','Chậu cây phía bắc',[650,16,681,55],'M653 26L662 16L674 19L680 30L675 42L670 53H657Z');
add('awning-garden','Bồn hoa trên mái',[0,449,34,479],round(0,449,34,30,2));
add('window-planter','Bồn cây nhà gạch',[56,910,101,937],round(57,910,44,26,4));
add('park-lawn','Hàng rào xanh tây bắc',[0,1056,134,1085],round(0,1057,134,28,5),[[206,1209,42,12,0,1058,65,24]]);
add('hedge-end','Hàng rào xanh góc phải',[236,1056,296,1113],
  'M237 1061Q239 1057 245 1057H291Q296 1057 296 1064V1108Q296 1112 286 1112H277V1084H237Z');
add('park-edge','Bờ cây cạnh đài phun nước',[0,1191,101,1226],round(0,1192,100,34,4));
add('park-hedge','Bờ cây công viên',[189,1142,297,1227],
  'M190 1199L197 1192H272V1150Q272 1143 279 1143H296V1225H190Z');
add('park-daisies','Hoa nhỏ cạnh ghế',[44,1163,97,1194],'M46 1186L57 1165L67 1177L82 1168L96 1189Z');
add('park-pink','Hoa công viên',[197,1169,244,1194],'M198 1193L204 1175L217 1176L232 1169L244 1192Z');
add('garden-edge','Bờ cây trạm xe',[459,1056,520,1119],
  'M460 1117V1063Q460 1057 467 1057H516V1085H483V1117Z');
add('flower-hedge','Hàng cây vườn hoa',[458,1194,599,1272],
  'M459 1271V1200L465 1194H479V1244H594Q599 1244 599 1250V1271Z');
add('flower-box','Bồn hoa hồng',[663,1219,723,1264],round(664,1220,58,44,6));
add('rose-stand','Kệ hoa hồng',[671,1120,740,1196],
  'M671 1130L691 1120L711 1125L731 1121L739 1160L734 1195H672Z');
add('garden-wall','Hoa leo tường',[616,1068,650,1127],'M616 1124L620 1083L640 1069L649 1082L638 1122Z');
add('flowerpot-red','Chậu hoa đỏ',[576,1137,597,1173],round(576,1138,21,35,8));
add('flowerpot-green','Chậu hoa nhỏ',[592,1149,610,1179],round(592,1150,18,29,7));
add('sunflowers','Chậu hướng dương',[607,1129,626,1184],round(607,1131,19,52,8));
add('flowerpot-yellow','Chậu hoa vàng',[624,1133,643,1185],round(624,1134,19,51,8));
group = 'trees';
add('home-tree','Cây trước cổng',[0,207,61,306],
  'M21 209Q40 201 54 228Q73 260 37 272L33 282L38 303L31 301L24 305L26 275Q-1 267 0 247Q2 219 21 209Z');
add('yard-tree','Cây phải sân nhà',[244,178,305,273],
  'M266 179Q282 176 299 199Q315 229 279 240L278 260L285 268L274 267L267 272L271 241Q244 239 244 213Q249 188 266 179Z');
add('park-west','Cây công viên bên trái',[0,1017,63,1155],
  'M10 1020Q42 1011 57 1050Q71 1090 28 1102V1116H47V1153H0V1096L0 1029Z');
add('garden-tree','Cây bồn vuông',[495,1095,578,1228],
  'M529 1097Q558 1094 570 1126Q593 1168 545 1175V1186H561V1227H510V1186H531V1174Q491 1166 497 1137Q501 1106 529 1097Z');
add('florist-tree','Cây cạnh tiệm hoa',[719,1096,756,1222],
  'M756 1096Q730 1103 723 1137Q708 1169 748 1181L743 1215L756 1222Z');

group = 'fences';
function pickets(id: string, x: number, end: number) {
  let mask = `M${x} 338H${end}V344H${x}Z `;
  for (let i = x; i < end; i += 9) mask += `M${i} 351V331l3 -4 3 4V351Z `;
  add(id,'Hàng rào gỗ',[x,327,end,352],mask);
}
pickets('yard-front',9,134);
pickets('yard-right',215,299);
add('yard-side','Rào bên trái',[8,183,82,209],'M9 208V183H16V200L75 199V184H81V209Z');
add('yard-fence','Rào sau vườn',[55,230,82,252],round(57,231,25,20,1));
add('fence-side','Cọc rào bên phải',[292,254,302,350],round(293,254,8,96,3));
add('gate-left','Cánh cổng trái',[137,318,160,353],'M138 332L157 318L159 319V338L138 353Z');
add('gate-right','Cánh cổng phải',[190,318,214,353],'M190 318L213 331V352L191 338Z');
function railing(id: string, x: number, y: number, w: number, patches?: Patch[]) {
  const part: Asset = add(id,'Lan can sắt',[x,y,x+w,y+24],undefined,patches);
  part.metal = true;
}
railing('rail-nw',0,58,164);
railing('rail-nw-inner',181,69,148,[[276,69,18,24,308,69]]);
railing('rail-ne-inner',427,69,147,[[462,69,19,24,429,69]]);
railing('rail-ne',588,58,168);
railing('rail-sw',0,1221,327,[[67,1221,17,24,101,1221],[139,1221,17,24,173,1221]]);
railing('rail-se',428,1264,328,[[603,1264,59,24,671,1264]]);
add('rail-angle-left','Góc lan can trái',[162,56,183,94],'M162 57L182 69V94L162 81Z');
add('rail-angle-right','Góc lan can phải',[571,56,591,94],'M571 69L591 56V81L571 94Z');
add('stairs-nw','Tay vịn trên bên trái',[327,62,340,343],'M327 62H340V72H338V325H340V342H327V325H330V72H327Z');
add('stairs-ne','Tay vịn trên bên phải',[416,62,429,343],'M416 62H429V72H426V325H429V342H416V325H418V72H416Z');
add('stairs-sw','Tay vịn dưới bên trái',[327,1206,340,1344],'M327 1207H339V1216H337V1344H329V1216H327Z');
add('stairs-se','Tay vịn dưới bên phải',[416,1206,429,1344],'M416 1207H428V1216H426V1344H418V1216H416Z');

group = 'goods';
add('cafe-ac','Điều hòa quán cà phê',[188,483,210,504],round(188,483,22,21,2));
add('market-ac','Điều hòa lớn siêu thị',[478,485,514,518],round(478,485,36,33,2));
add('market-ac-small','Điều hòa nhỏ siêu thị',[521,487,547,518],round(521,487,26,31,2));
add('market-hatch','Cửa mái siêu thị',[636,496,655,513],round(636,496,19,17,2));
add('market-vent','Ô thông gió trên',[658,489,691,512],round(658,489,33,23,2));
add('market-vent2','Ô thông gió dưới',[657,512,682,530],round(657,512,25,18,2));
add('books-ac','Điều hòa hiệu sách',[572,700,595,730],round(572,700,23,30,2));
add('bakery-ac','Điều hòa tiệm bánh',[185,743,208,767],round(185,743,23,24,2));
add('mailbox','Hòm thư nhà',[120,311,137,336],'M121 326V316L128 312L136 318V326H131V336H126V326Z');
add('cat','Mèo cam',[209,298,237,316],'M210 311L213 301L218 302Q230 294 235 308Q231 319 210 311Z');
add('bicycle','Xe đạp',[232,331,278,364],
  'M233 353Q233 342 246 345L252 333H258V341L264 344L267 334L273 333V337L270 344Q284 356 271 362Q258 364 258 355H253Q247 371 233 358Z M253 346L249 351H258L262 345Z');
const lantern=add('lantern','Lồng đèn',[447,283,464,310],'M452 284H460L463 291V297L457 302V310H454V302L447 296V289Z');
repeat(lantern,'lantern2',502,283);
repeat(lantern,'lantern3',557,283);
repeat(lantern,'lantern4',611,283);
const globe=add('lantern5','Đèn lồng tròn',[465,208,485,237],'M475 209Q492 215 478 228V236H474V229Q459 223 469 211Z');
repeat(globe,'lantern6',597,208);
add('tea-table','Bàn trà',[467,325,494,353],'M468 333Q478 320 493 332L491 338L483 343L489 351H473L479 341L469 339Z');
add('tea-chair1','Ghế trà trái',[448,325,466,354],'M449 328L457 326L459 337H465V353H462L461 346H454V353H451Z');
add('tea-chair2','Ghế trà phải',[492,326,508,354],'M501 326L508 328L505 353H502V346H495V353H493V337H499Z');
add('vending','Máy bán hàng đỏ',[37,645,66,692],round(37,646,29,45,3));
add('vending2','Máy bán hàng trắng',[711,627,747,679],round(712,627,35,52,3));
add('ice-menu','Biển đồ uống',[441,594,462,659],round(442,595,20,64,2));
add('cafe-swing','Biển treo cà phê',[298,550,317,588],'M299 552H307V556L316 558V587L300 581Z');
add('coffee-board','Bảng thực đơn',[280,655,307,691],'M287 656L305 663L303 686L300 690L281 682Z');
add('parasol','Ô che nắng',[102,637,162,672],'M105 654Q126 623 161 651L159 656L135 660V672H132V659L105 657Z');
const table=add('cafe-table','Bàn cà phê',[124,663,153,693],
  'M125 672Q128 659 148 666L152 672Q150 677 141 679V685L147 690L145 692H132L130 689L136 685V678L126 676Z');
repeat(table,'cafe-table2',201,660);
const chair=add('cafe-chair','Ghế gỗ',[108,658,128,694],
  'M109 667L111 661L119 659L123 674L128 676V693H125L123 683H116L114 693H110L111 680Z');
repeat(chair,'cafe-chair2',184,657);
const rightChair=add('cafe-chair3','Ghế gỗ bên phải',[151,659,170,694],
  'M157 664Q168 655 169 667L165 681V692H162L161 684H156L153 693H151L153 675H157Z');
repeat(rightChair,'cafe-chair4',228,656);
for (let i = 0; i < 3; i++) {
  const x = 463 + 26*i;
  add('fruit'+i,['Kệ táo','Kệ cam','Kệ lê'][i],[x,639,x+26,679],round(x,641,26,37,2));
}
add('fruit-end','Kệ nhỏ siêu thị',[540,648,554,676],round(540,649,13,26,3));
const cart = add('cart','Xe đẩy',[618,651,652,683],
  'M619 652H626L629 657H651L647 671H631V674H647L650 677L648 682H644L642 677H633L632 681H627V675L623 656H619Z');
repeat(cart,'cart2',645,651);
repeat(cart,'cart3',672,651);
add('basket','Giỏ bánh mì',[178,912,209,946],'M179 925L185 913L190 918L195 913L199 920L206 918L209 928L204 944H184Z');
add('bread-board','Bảng phấn nhỏ',[28,911,49,942],round(29,912,19,29,3));
add('book-menu','Bảng hiệu sách',[453,890,478,925],'M462 891L477 899V924L469 920L453 918Z');
add('bookshelf','Kệ sách trưng bày',[513,921,558,944],round(514,922,43,21,2));
add('bookshelf2','Kệ sách nhỏ',[654,924,705,946],round(655,924,49,21,2));
add('post','Hòm thư đỏ',[572,908,591,950],round(573,908,17,40,5));
add('flower-menu','Bảng tiệm hoa',[456,1155,478,1192],round(457,1156,20,34,2));

group = 'street';
add('top-bench','Ghế tầng trên',[678,24,724,58],'M679 25H722V55H719V48H685V56H681Z');
add('top-bin','Thùng rác tầng trên',[725,28,745,56],round(726,29,18,26,6));
add('shelter','Mái chờ xe buýt',[596,314,664,371],
  'M596 315H664V370H659V333H650V357H647V333H613V357H610V333H602V370H598V332H596Z');
add('bus-bench','Ghế trạm xe',[614,350,646,367],'M616 351H645V366H642V359H619V366H616Z');
add('bin','Thùng rác cạnh trạm',[666,346,684,371],round(667,347,16,23,3));
add('tea-bin','Thùng rác đen',[730,323,753,351],round(731,323,21,27,5));
add('south-stop','Trạm xe công viên',[520,1043,592,1097],
  'M521 1044H591V1095H586V1062H556V1083H527V1096H521Z');
add('south-seat','Ghế trạm công viên',[539,1078,577,1097],'M540 1080H575V1096H572V1088H544V1096H540Z');
add('park-fountain','Đài phun nước',[116,1092,204,1171],
  'M117 1139Q120 1120 144 1118Q155 1070 174 1117Q203 1124 202 1141L199 1152Q185 1177 144 1167Q116 1159 117 1139Z');
add('park-bin','Thùng rác công viên',[60,1080,80,1109],round(61,1081,19,27,6));
add('park-seat','Ghế công viên ngang',[82,1074,130,1108],'M84 1075H128V1107H125V1101H88V1107H84Z');
add('park-seat-west','Ghế dọc bên trái',[51,1111,76,1156],'M52 1115H72V1154H55Z');
add('park-seat-east','Ghế dọc bên phải',[243,1149,268,1197],'M245 1154L265 1151V1192H245Z');
add('milk-can','Thùng kim loại',[298,811,314,833],round(298,812,15,20,5));
add('brick-bin','Thùng nhỏ màu đỏ',[298,832,316,858],round(298,833,16,24,5));
add('cafe-grate','Nắp cống vuông',[201,717,223,730]);
add('lower-grate','Nắp cống phía nam',[563,970,585,984]);
const lamp = add('lamp-1','Đèn đường',[308,286,327,372],
  'M316 286H319L325 294L323 303L319 307V344L321 346V355L324 358V367L322 371H311L309 367V358L313 355V346L315 344V307L311 305L309 294Z');
for (const [i, y] of [3,286,393,618,729,873,982].entries()) {
  if (i !== 1) repeat(lamp,'lamp-west-'+i,308,y);
  repeat(lamp,'lamp-east-'+i,429,y);
}
repeat(lamp,'lamp-garden',429,1177);
const mini = add('park-light','Đèn công viên',[100,1172,117,1229],
  'M108 1172L116 1182L111 1192V1216L114 1225L103 1227L107 1215V1192L101 1182Z');
repeat(mini,'park-light2',173,1172);
