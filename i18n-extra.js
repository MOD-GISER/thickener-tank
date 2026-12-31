// Thickener-specific Arabic terms (loaded before i18n.js)
window.TANK_I18N_EXTRA={
X:{
'Primary Sludge Thickener Tanks':'خزانات تغليظ الحمأة الأولية','Thickener Tanks':'خزانات التغليظ',
'Tanks':'الخزانات','Tank names':'أسماء الخزانات','Section line':'خط القطاع',
'Z = drawing level, F.G.L +1.00':'Z = المنسوب حسب اللوحات، منسوب الأرض النهائي F.G.L +1.00',
'4 tanks · WGS 84 / UTM 35N (EPSG:32635) · Z = drawing level':'4 خزانات · WGS 84 / UTM 35N (EPSG:32635) · Z = المنسوب حسب اللوحات',
'Click any point of the model for E, N, Z. Right-drag / two fingers to move, double-click to re-centre. Click a second point for distance. Z = drawing level (F.G.L +1.00).':'اضغط أي نقطة على النموذج لمعرفة E وN وZ. السحب بالزر الأيمن / إصبعان للتحريك، نقر مزدوج لإعادة التمركز. اضغط نقطة ثانية لقياس المسافة. Z = المنسوب حسب اللوحات (F.G.L +1.00).',
'Create tank section':'إنشاء قطاع في الخزان','or a ready section through a tank':'أو قطاع جاهز عبر أحد الخزانات',
'All 4 tanks (through centres)':'الخزانات الأربعة (عبر المراكز)','Bridge axis':'محور الكوبري','Cross (⟂ bridge)':'عرضي (عمودي على الكوبري)',
'East – West':'شرق – غرب','North – South':'شمال – جنوب',
'Raft R.C. 600':'لبشة خرسانة مسلحة 600','Screed 50':'طبقة التسوية 50','Isolation':'طبقة العزل','P.C. 150':'الخرسانة العادية 150',
'Tank wall':'جدار الخزان','Launder':'مجرى الرائق (الهدّار)','Bridge':'كوبري الوصول','Stair':'السلم','Valve chamber':'غرفة المحابس','Pipe':'ماسورة'
},
P:[['Z = drawing level, F.G.L +1.00','Z = المنسوب حسب اللوحات، منسوب الأرض النهائي F.G.L +1.00'],['Tank centres (tap a row to go there) · ','مراكز الخزانات (المس صفًّا للانتقال إليه) · '],['Go to ','الانتقال إلى ']],
NAMES:[
[/^(T\d) · Raft R\.C\. (\d+) \(conical, trough\)$/,'$1 · لبشة خرسانة مسلحة $2 (مخروطية، بمجرى)'],
[/^(T\d) · Raft widening under stair \((R[\d.\-]+)\)$/,'$1 · توسعة اللبشة أسفل السلم ($2)'],
[/^(T\d) · Screed \((\d+) incl\. isolation\)$/,'$1 · طبقة التسوية ($2 شاملة العزل)'],
[/^(T\d) · Screed under stair widening$/,'$1 · طبقة التسوية أسفل توسعة السلم'],
[/^(T\d) · Isolation layer (\d+) mm$/,'$1 · طبقة العزل $2 مم'],
[/^(T\d) · Isolation under stair widening$/,'$1 · العزل أسفل توسعة السلم'],
[/^(T\d) · P\.C\. (\d+) \(flat bench\)$/,'$1 · خرسانة عادية $2 (دكة مستوية)'],
[/^(T\d) · P\.C\. lip (R[\d.\-]+) \(outside stair zone\)$/,'$1 · حافة الخرسانة العادية ($2) خارج منطقة السلم'],
[/^(T\d) · P\.C\. under stair \((R[\d.\-]+)\)$/,'$1 · الخرسانة العادية أسفل السلم ($2)'],
[/^(T\d) · P\.C\. lip under stair \((R[\d.\-]+)\)$/,'$1 · حافة الخرسانة العادية أسفل السلم ($2)'],
[/^(T\d) · Tank wall R\.C\. (\d+) \((R[\d.\-]+)\)$/,'$1 · جدار الخزان خرسانة مسلحة $2 ($3)'],
[/^(T\d) · Effluent launder ring$/,'$1 · حلقة مجرى الرائق (الهدّار)'],
[/^(T\d) · Bridge slab (\d+) \(hole O(\d+)\)$/,'$1 · بلاطة الكوبري $2 (فتحة قطر $3)'],
[/^(T\d) · Bridge wall (\d+) \(side (\d+)\)$/,'$1 · جدار الكوبري $2 (الجانب $3)'],
[/^(T\d) · RC stair (\d+) steps$/,'$1 · سلم خرساني $2 درجة'],
[/^(T\d) · Stair column \(landing \+([\d.]+)\)$/,'$1 · عمود السلم (البسطة +$2)'],
[/^(T\d) · Chamber wall (\d+)$/,'$1 · جدار الغرفة $2'],
[/^(T\d) · Chamber base slab (\d+)$/,'$1 · بلاطة قاعدة الغرفة $2'],
[/^(T\d) · Chamber P\.C\. (\d+)$/,'$1 · خرسانة عادية للغرفة $2'],
[/^(T\d) · Pipe OD(\d+)$/,'$1 · ماسورة قطر خارجي $2']
]};
