# -*- coding: utf-8 -*-
"""VL르웨스트 안내 페이지 생성기 — 내용(숫자·문구)은 아래 DATA만 고치고 `python3 build.py` 실행"""
import html, json, os
E = lambda s: html.escape(str(s), quote=True)
SITE_URL = "https://xn--vl-rc2iu0tyug3sbwqg18c16iby4a.com/"  # 마곡롯데vl르웨스트.com
PHONE = "1666-9389"
APPLY = "https://naver.me/GB3C3xUA"
CHANNEL = "https://www.youtube.com/@SILVERTOWN00"
UPDATED = "2026년 12월"

TYPES = [  # 타입, 실사용, 구조, 보증금(최저~최고), 1인, 2인, 메모
    ("51타입", "18.77평", "룸1 · 드레스룸1", "7억 5,800만", "7억 8,300만", "215만", "290만", "446실 · 가장 많은 타입", True),
    ("79타입", "28.61평", "룸2 · 욕실2", "11억 7,200만", "11억 9,900만", "315만", "390만", "", False),
    ("97타입", "33.38~35.26평", "룸2 · 알파룸1", "14억 5,100만", "14억 9,500만", "350만", "425만", "", False),
    ("103타입", "36.70평", "룸2 · 알파룸1 · 드레스룸1", "15억 5,000만", "15억 7,200만", "360만", "435만", "", False),
    ("149타입", "56.25평", "룸2 · 알파룸1 · 드레스룸1", "22억 5,300만", "22억 8,700만", "425만", "500만", "최대 평형", False),
]
GALLERY = [  # 공용 시설 (파일, 설명)
    ("vl-lewest-01", "중정 정원 (야경)"), ("vl-lewest-02", "로비 커뮤니티 라운지 '살롱 드 VL'"), ("vl-lewest-03", "지하 1층 VL 레스토랑"),
    ("vl-lewest-05", "스파 대욕장"), ("vl-lewest-04", "피트니스센터"), ("vl-lewest-06", "스크린 골프 연습장"),
    ("vl-lewest-07", "운동·재활 케어센터"), ("vl-lewest-08", "GX룸 (요가·그룹운동)"), ("vl-lewest-09", "라이브러리 라운지"),
    ("vl-lewest-10", "영화관"), ("vl-lewest-11", "다목적실 (강의·행사)"), ("vl-lewest-12", "노래방"),
    ("vl-lewest-1", "로비 라운지 (위에서 본 모습)"), ("vl-lewest-13", "키친 라운지"), ("vl-lewest-14", "커뮤니티 라운지"),
    ("vl-lewest-15", "휴게 라운지 (정원 연결)"), ("vl-lewest-16", "좌식 휴게 라운지"), ("vl-lewest-17", "휴식실 (안마 베드)"),
    ("vl-lewest-18", "피트니스 유산소존"), ("vl-lewest-20", "지하 연결 통로 (투시도)"),
]
UNIT = [
    ("vl-lewest-22", "거실과 아일랜드 식탁"), ("vl-lewest-21", "침실 (발코니 연결·붙박이 책상)"), ("vl-lewest-24", "넓은 평형 거실"),
    ("vl-lewest-23", "드레스룸 (워크인 옷장)"), ("vl-lewest-25", "서재·취미방 (유리 슬라이딩 도어)"), ("vl-lewest-26", "주방 팬트리와 빌트인 냉장고"),
    ("vl-lewest-27", "욕실 (넓은 샤워 부스·안전 손잡이)"), ("vl-lewest-28", "현관 수납장"), ("vl-lewest-29", "세탁기 빌트인 아일랜드"),
]
PROGRAM = [  # 출처: VL르웨스트 환영합니다.pdf 6·7쪽 (12월 프로그램 기준)
    ("정규 프로그램", "REGULAR · 매주 월~금", "regular", "매주 열리는 정규 프로그램"),
    ("원데이 · 이벤트", "ONE-DAY · 공연 · 강연", "oneday", "원데이 클래스 · 특별 이벤트"),
]
VIDEOS = [  # 실버타운연구소 유튜브 (@SILVERTOWN00)
    ("lvn-it9Oo6M", "VL르웨스트 둘러보기"),
    ("Sagkwq1Jkek", "마곡 롯데 VL르웨스트 — 임대형 고급 시니어 레지던스"),
    ("sAEHDUJ1m5M", "VL르웨스트 1인 보증금과 생활비는?"),
    ("eqBZkxAp3Q0", "VL르웨스트 부부 입주비용은?"),
    ("O5Ej-JEndBQ", "VL르웨스트 계약기간과 위약금은?"),
    ("MyfG4CNzn6w", "VL르웨스트 계약금과 잔금 준비 방법"),
    ("x-MJGXHMAAs", "VL르웨스트 숙박 체험 이벤트"),
    ("Vz25jbHCsdo", "실버타운 식사 선택 해결법 (쇼츠)"),
    ("xZaYidB4xEk", "마곡 롯데 VL르웨스트 소개 (쇼츠)"),
]
NEAR = [("마곡역 (5호선)", "지하 연결 · 도보 약 6분"), ("마곡나루역 (9호선·공항철도)", "지하 연결 · 약 459m"),
        ("서울식물원 (약 50만㎡)·보타닉공원", "바로 인근"), ("코엑스 마곡·르웨스트 시티", "지하 보행통로"),
        ("트레이더스 마곡점·원그로브", "지하 보행통로·도보권"), ("이대서울병원 (의료 협약)", "약 1.6km · 차량 5분"),
        ("버스 마곡엠밸리7단지앞", "도보 약 2분"), ("김포공항", "가까움")]
FAQ = [
    ("VL르웨스트는 몇 살부터 입주할 수 있나요?", "단독 취사 등 혼자 생활이 가능한 <b>만 60세 이상</b>이면 입주할 수 있습니다. 부부는 한 분만 만 60세 이상이면 함께 입주할 수 있어요."),
    ("가장 작은 타입의 비용은 얼마인가요?", "51타입(실사용 18.77평)이 보증금 <b>7억 5,800만원부터</b>, 월 이용료 <b>1인 215만원 · 2인 290만원</b>입니다. 월 이용료에는 기본 의무식(1인 월 30식)이 들어 있습니다. 층·향에 따라 보증금이 달라집니다."),
    ("월 이용료 말고 따로 드는 돈이 있나요?", "부가가치세, 세대별 전기·수도·냉난방 실비, 웰니스클럽 회원권, 하우스키핑 등 유료 선택 서비스는 별도입니다. 웰니스클럽은 입주민 50% 할인가로 1인 1년에 <b>헬스+사우나 120만원</b>, <b>골프+헬스+사우나 170만원</b>입니다. 세대별 난방·전기료는 평균적으로 51타입 월 5만~10만원, 79타입 10만~20만원, 97타입 15만~30만원 수준이며 세대마다 차이가 큽니다. 의무식은 정지할 수 있고, 추가 식사는 1식(15,000원) 단위로 계산됩니다."),
    ("보증금은 안전하게 돌려받을 수 있나요?", "개별 세대에 <b>전세권 1순위 설정</b>을 지원하고, 보증금은 <b>코람코자산신탁</b> 명의의 신탁 계좌로만 납부합니다. 현금 납부는 받지 않습니다. 계약 전 등기부등본과 신탁 계약 내용을 꼭 함께 확인하세요."),
    ("중간에 나오면 위약금이 있나요?", "언론 보도 기준 최소 의무 거주기간이 2년이며, 그 전에 퇴소하면 위약금이 생길 수 있습니다. 실제 조건은 계약서로 확인해야 해서 상담 때 함께 짚어 드립니다."),
    ("건강이 나빠지면 계속 살 수 있나요?", "단지 안에 요양원(너싱홈)은 없는 자립형입니다. 다만 건물 안에 방문요양 업체(케어닥·돌봄인)가 있어 방문·입주요양을 받으며 지낼 수 있고, 더 전문적인 돌봄이 필요하면 협력 병원(보바스기념병원)이나 외부 요양시설로 연계합니다."),
    ("반려동물과 함께 살 수 있나요?", "반려견을 허용한다는 정책이 보도되었습니다. 크기·마릿수 등 세부 조건은 상담으로 확인해 주세요."),
    ("미리 살아 볼 수 있나요?", "2026년 6월부터 프리미엄 객실 체험숙박을 운영하고 있습니다. 일정과 비용은 상담 시 안내해 드립니다."),
]


def man(s):  # "7억 5,800만" -> 75800 (만원 단위)
    s = s.replace(',', '').replace(' ', '').replace('만', '')
    if '억' in s:
        a, b = s.split('억')
        return int(a) * 10000 + (int(b) if b else 0)
    return int(s)


def btn(f, cap, group, cls='', hid=False):
    c = f' class="gl {cls}"'
    h = ' hidden' if hid else ''
    return (f'<button type="button"{c}{h} data-g="{group}" data-full="img/full/{f}.jpg" data-cap="VL르웨스트 {E(cap)}" aria-label="{E(cap)} 사진 크게 보기">'
            f'<img src="img/thumb/{f}.jpg" srcset="img/thumb/{f}.jpg 720w, img/full/{f}.jpg 1600w" sizes="{SZ.get(cls, "(max-width:900px) 50vw, 25vw")}" alt="VL르웨스트 {E(cap)}" loading="lazy" width="720" height="480"><i></i><span>{E(cap)}</span></button>')


SHORTS = {  # 중간중간 배치하는 쇼츠 (id, 장면 라벨, 제목 html, 설명, 반전배치)
    'REEL1': ("zeIvoH2NBT0", "SCENE 01 · SEASONAL EVENT", "명절엔 <em>함께</em>,<br>추석맞이 특별 행사", "명절을 맞아 입주민께 선물을 직접 전하며 감사의 마음을 나눈 VL르웨스트 추석 행사 모습입니다.", False),
    'REEL2': ("mQUDBXPU_vo", "SCENE 02 · CHEF'S TABLE", "롯데호텔 셰프가<br>차린 <em>특별한 한 상</em>", "VL르웨스트에서 열린 롯데호텔 마스터 셰프스 테이블. 호텔 셰프의 요리와 입주민의 기념 촬영 현장입니다.", True),
    'REEL3': ("8ft9-QCUZ5k", "SCENE 03 · COMMUNITY", "서울식물원을 걷는<br><em>워킹크루</em>", "입주민 동호회 가운데 하나인 VL 워킹크루가 바로 앞 서울식물원을 함께 걷는 모습입니다.", False),
}


def reel(v, kick, title, desc, rev):
    url = f"https://www.youtube.com/shorts/{v}"
    return (f'<section class="reel{" rev" if rev else ""}" aria-label="{E(kick)} 쇼츠 영상">'
            f'<div class="reel-bg" aria-hidden="true">LIFE AT VL · LIFE AT VL · LIFE AT VL · </div><div class="wrap reel-in">'
            f'<a class="reel-card gl rv" href="{url}" target="_blank" rel="noopener" data-short="{v}" aria-label="{E(kick)} 쇼츠 영상 재생">'
            f'<img src="img/yt/short-{v}.jpg" alt="VL르웨스트 {E(kick)} 쇼츠 영상 장면" loading="lazy" width="600" height="750"><i></i>'
            f'<span class="reel-play"><b></b>PLAY</span><span class="reel-chip">SHORTS · VL LE WEST</span></a>'
            f'<div class="reel-txt"><span class="kick rv">{E(kick)}</span><h3 class="ttl rv d1">{title}</h3><p class="lede rv d2">{desc}</p>'
            f'<a class="btn b-ln rv d3" href="{url}" target="_blank" rel="noopener">유튜브에서 보기 <span class="ar"></span></a></div></div></section>')


SZ = {'m1': '(max-width:900px) 100vw, 60vw', 'm2': '(max-width:900px) 50vw, 42vw', 'm3': '(max-width:900px) 50vw, 42vw', 'm4': '(max-width:900px) 50vw, 34vw', 'm5': '(max-width:900px) 50vw, 34vw', 'm6': '(max-width:900px) 50vw, 34vw', 'm7': '(max-width:900px) 50vw, 42vw', 'm8': '(max-width:900px) 50vw, 60vw', 'big': '(max-width:900px) 100vw, 50vw'}
MCLS = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8']
mosaic = '\n'.join(btn(f, c, 'fac', MCLS[i] if i < 8 else 'mx', hid=i >= 8) for i, (f, c) in enumerate(GALLERY))
strip = '\n'.join(btn(f, c, 'unit', 'big' if i == 0 else '') for i, (f, c) in enumerate(UNIT[:5]))
thumbs = '\n'.join(btn(f, c, 'unit') for f, c in UNIT[5:])
SUITE_IMG = ['vl-lewest-22', 'vl-lewest-24', 'vl-lewest-21', 'vl-lewest-25', 'vl-lewest-23']


def suite(i, row):
    t, sz, st, lo, hi, p1, p2, memo, best = row
    badge = f'<span class="best">{E(memo)}</span>' if memo else ''
    no = str(i + 1).zfill(2)
    return (f'<article class="suite rv d{i % 4}">{badge}'
            f'<div class="ph gl"><img src="img/full/{SUITE_IMG[i]}.jpg" alt="VL르웨스트 세대 내부 예시" loading="lazy" width="720" height="960"></div>'
            f'<span class="no">RESIDENCE {no}</span><h3>{t.replace("타입", "")}<small>타입</small></h3><p class="sz">실사용 {sz}<br>{st}</p>'
            f'<dl><div><dt>보증금</dt><dd class="num">{lo}원~</dd></div>'
            f'<div><dt class="mlabel">월 이용료 1인</dt><dd class="num" data-p1="{p1}원" data-p2="{p2}원">{p1}원</dd></div></dl></article>')


suites = '\n'.join(suite(i, r) for i, r in enumerate(TYPES))
def price_row(r):
    t, sz, st, lo, hi, p1, p2 = r[:7]
    n = t.replace('타입', '')
    return (f'<tr data-pt="{n}"><th scope="row"><b>{n}<small>타입</small></b><span>실사용 {sz}</span></th>'
            f'<td class="pr-c"><em>구성</em>{st}</td>'
            f'<td class="pr-d"><em>보증금</em><span><i>최저</i>{lo}원</span><span class="hi"><i>최고</i>{hi}원</span></td>'
            f'<td class="pr-m"><em>월 이용료</em><span><i>1인</i><b>{p1.replace("만", "")}</b>만원</span><span><i>2인</i><b>{p2.replace("만", "")}</b>만원</span></td></tr>')


price_rows = '\n'.join(price_row(r) for r in TYPES)
calc_data = [{"t": r[0].replace('타입', ''), "sz": r[1], "lo": man(r[3]), "hi": man(r[4]), "p1": man(r[5]), "p2": man(r[6])} for r in TYPES]
tabs = ''.join(f'<button type="button" role="tab" id="tab{i}" aria-controls="pg{i}" aria-selected="{"true" if i == 0 else "false"}">{w}</button>' for i, (w, *_) in enumerate(PROGRAM))
panels = ''.join(f'<div class="tabpanel" role="tabpanel" id="pg{i}" aria-labelledby="tab{i}"{"" if i == 0 else " hidden"}><p class="period">DECEMBER · {p}</p>'
                 f'<img src="img/full/program-vl-202612-{f}.jpg" alt="VL르웨스트 12월 {c}" loading="lazy" data-g="prog" data-full="img/full/program-vl-202612-{f}.jpg" data-cap="12월 {c}"></div>'
                 for i, (w, p, f, c) in enumerate(PROGRAM))
main_v = VIDEOS[0]
vids = '\n'.join(f'<a class="vthumb" href="https://www.youtube.com/watch?v={v}" target="_blank" rel="noopener" data-yt-swap="{v}" data-title="{E(t)}"><div class="t"><img src="img/yt/{v}.jpg" alt="{E(t)} 영상" loading="lazy" width="480" height="270"></div><span>{E(t)}</span></a>' for v, t in VIDEOS[1:])
near = '\n'.join(f'<li><b>{E(a)}</b><span>{E(b)}</span></li>' for a, b in NEAR)
faq = '\n'.join(f'<details><summary>{q}</summary><div><p>{a}</p></div></details>' for q, a in FAQ)
faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": html.unescape(a.replace('<b>', '').replace('</b>', ''))}} for q, a in FAQ]}
place_ld = {"@context": "https://schema.org", "@type": "Residence", "name": "VL르웨스트 (VL Lewest)", "description": "서울 강서구 마곡의 810세대 임대형 노인복지주택(시니어 레지던스). 롯데건설 시공, 롯데호텔앤리조트 운영 지원.",
            "address": {"@type": "PostalAddress", "streetAddress": "마곡중앙3로 16", "addressLocality": "강서구", "addressRegion": "서울특별시", "addressCountry": "KR"},
            "geo": {"@type": "GeoCoordinates", "latitude": 37.562971, "longitude": 126.824553}, "image": SITE_URL + "img/full/vl-lewest-01.jpg", "url": SITE_URL}
org_ld = {"@context": "https://schema.org", "@type": "Organization", "name": "VL르웨스트 김대한 팀장 입주 상담", "url": SITE_URL, "telephone": "+82-1666-9389", "sameAs": [CHANNEL]}

page = open('template.html', encoding='utf-8').read()
for k, v in {'%%SUITES%%': suites, **{f'%%{k}%%': reel(*v) for k, v in SHORTS.items()}, '%%MOSAIC%%': mosaic, '%%STRIP%%': strip, '%%THUMBS%%': thumbs, '%%MORE%%': str(len(GALLERY) - 8),
             '%%CALC%%': json.dumps(calc_data, ensure_ascii=False), '%%PRICE%%': price_rows,
             '%%TABS%%': tabs, '%%PANELS%%': panels, '%%VIDS%%': vids, '%%MAINV%%': main_v[0], '%%MAINVT%%': E(main_v[1]), '%%NEAR%%': near, '%%FAQ%%': faq,
             '%%LD%%': '\n'.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in (place_ld, org_ld, faq_ld)),
             '%%PHONE%%': PHONE, '%%APPLY%%': APPLY, '%%CHANNEL%%': CHANNEL, '%%URL%%': SITE_URL, '%%UPDATED%%': UPDATED}.items():
    page = page.replace(k, v)
assert '%%' not in page and page.count('809137') == 1  # 납부 계좌는 계약 안내 페이지 한 곳에만
import hashlib  # 캐시 무효화: 파일이 바뀌면 주소 뒤 버전이 바뀜
for f in ('css/style.css', 'js/main.js'):
    page = page.replace(f'"{f}"', f'"{f}?v={hashlib.md5(open(f, "rb").read()).hexdigest()[:8]}"')
page = page.replace('vlbuildid', hashlib.md5(page.encode('utf-8')).hexdigest()[:10])
open('index.html', 'w', encoding='utf-8').write(page)
import datetime
TODAY = datetime.date.today().isoformat()
open('sitemap.xml', 'w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{SITE_URL}</loc><lastmod>{TODAY}</lastmod><changefreq>monthly</changefreq></url></urlset>\n')
open('robots.txt', 'w').write(f'User-agent: *\nAllow: /\nSitemap: {SITE_URL}sitemap.xml\n#DaumWebMasterTool:9c5841cc9c2f423fc17b49e1529a66584c48cf5898ea0efc193727b97c31ed68:gF204Is8/X13k/s8CuODvQ==\n')
open('CNAME', 'w').write('xn--vl-rc2iu0tyug3sbwqg18c16iby4a.com')
open('googleea2dea8ef1f0d8b9.html', 'w').write('google-site-verification: googleea2dea8ef1f0d8b9.html')
NAVER = '<meta name="naver-site-verification" content="f2fe88234d718167f0bc1109c1f1a26b42faec31">'
TRK = page[page.index('<!--TRK-->'):page.index('<!--/TRK-->') + 11]
# 기존 사이트 주소 → 새 화면 (색인 유지용 이동 페이지, sitemap에는 넣지 않음)
MOVED = {'INTRO': '', '소개': '', '조감도및투시도': '', '단지정보': '', '단지배치도': '', '입지환경': 'hm14', '오시는-길': 'hm14', '커뮤니티': 'hm6', '층별안내도': 'hm6',
         'LIFESTYLE': 'service', '시그니처-프로그램': 'service', 'VL-케어-매니저': 'svc-life', '펫프렌들리서비스': 'svc-life', '건강관리서비스': 'svc-health', '식단관리-서비스': 'svc-fnb',
         '평면정보': 'hm5', '타입평면도': 'hm5', '유니트동영상': 'hm5', '상담예약': 'visit', '입주문의--1666-9389': 'visit'}
for d, a in MOVED.items():
    to = '../' + ('#' + a if a else '')
    os.makedirs(d, exist_ok=True)
    open(d + '/index.html', 'w', encoding='utf-8').write(f'<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<title>VL르웨스트 안내 페이지로 이동합니다</title>\n{NAVER}\n<meta name="robots" content="noindex,follow">\n<link rel="canonical" href="{SITE_URL}{"#" + a if a else ""}">\n<meta http-equiv="refresh" content="0; url={to}">\n<script>location.replace("{to}")</script>\n</head>\n<body><p><a href="{to}">VL르웨스트 안내 페이지로 이동</a></p></body>\n</html>\n')
open('404.html', 'w', encoding='utf-8').write(f"""<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>페이지를 찾을 수 없습니다 | VL르웨스트 입주 상담</title>
{NAVER}
<meta name="robots" content="noindex,follow">
<style>body{{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#14120f;color:#f3efe6;font-family:Pretendard,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;text-align:center}}
.w{{padding:32px 22px;max-width:520px}}h1{{font-size:26px;margin:0 0 14px;font-weight:700}}p{{font-size:18px;line-height:1.7;margin:0 0 26px;color:#d9d2c3}}
a.b{{display:inline-block;margin:6px;padding:16px 26px;border-radius:999px;font-size:19px;font-weight:700;text-decoration:none;background:#f3dfae;color:#1c1a17}}a.b.o{{background:none;border:1px solid #f3dfae;color:#f3dfae}}
small{{display:block;margin-top:26px;font-size:14px;color:#a59d8c}}</style>
</head>
<body>
<div class="w"><h1>찾으시는 페이지가 없습니다</h1><p>주소가 바뀌었거나 없는 페이지입니다.<br>3초 뒤 VL르웨스트 안내 첫 화면으로 이동합니다.</p>
<a class="b" href="tel:{PHONE}">전화 상담 {PHONE}</a><a class="b o" id="rv" href="/#visit">방문 예약</a><a class="b o" id="hm" href="/">첫 화면으로</a>
<small>※ 이 페이지는 VL르웨스트 김대한 팀장이 정리한 입주 상담 안내 페이지이며 공식 홈페이지가 아닙니다.</small></div>
<script>(function(){{var b=/github\\.io$/.test(location.hostname)?'/vl-/':'/';document.getElementById('rv').href=b+'#visit';document.getElementById('hm').href=b;setTimeout(function(){{location.replace(b)}},3000)}})();
document.addEventListener('click',function(e){{try{{var a=e.target.closest('a');if(a&&a.getAttribute('href').indexOf('tel:')===0&&window.wcs){{var _conv={{}};_conv.type='custom001';wcs.trans(_conv)}}}}catch(_){{}}}});</script>
{TRK}
</body>
</html>
""")
print('index.html', len(page))
