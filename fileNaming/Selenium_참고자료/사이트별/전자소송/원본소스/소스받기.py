# -*- coding: utf-8 -*-
"""공개된 정적 XML/JS만 GET으로 보관합니다. 로그인·신청 API는 호출하지 않습니다."""
import argparse
import hashlib
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.request import Request, urlopen

BASE = 'https://ecfs.scourt.go.kr'
ROOT = Path(__file__).resolve().parent
KST = timezone(timedelta(hours=9))
SCREENS = {
    'psp100': ['PSP101M01'],
    'pspa20': ['PSPA2GM01', 'PSPA2HM01'],
    'pspc70': ['PSPC7PM01', 'PSPC7PF01', 'PSPC7PF02', 'PSPC7PF03', 'PSPC7PF04', 'PSPC7PP01', 'PSPC7PP02'],
    'pspa00': ['PSPA01M01', 'PSPA0FM01', 'PSPA0WM01', 'PSPA0XM01', 'PSPA0YM01', 'PSPA0YM02'],
    'psp500': ['PSP513M01', 'PSP515M01', 'PSP517M01'],
    'pspa10': ['PSPA10M01'],
    'psp400': ['PSP421M01'],
    'psp300': ['PSP341M01'],
    'psp200': ['PSP231M01', 'PSP231F01', 'PSP232F01', 'PSP233F01'],
}
SCRIPTS = ['psp.js', 'pspcom.js', 'pspscrn.js', 'pspsoltn.js', 'biz/pspdoc.js']


def targets():
    for folder, names in SCREENS.items():
        for name in names:
            yield 'xml/' + name + '.xml', '/psp/ui/' + folder + '/' + name + '.xml'
    for name in SCRIPTS:
        yield 'js/' + name, '/psp/cm/js/' + name


def validate(body, kind):
    text = body.decode('utf-8-sig')
    if kind == '.xml':
        if not text.lstrip().startswith('<?xml') or 'w2:' not in text:
            raise ValueError('공개 화면 XML이 아닙니다. 오류/로그인 HTML일 수 있습니다.')
    elif '<html' in text[:2000].lower() or '<!doctype html' in text[:2000].lower():
        raise ValueError('JavaScript 대신 HTML이 반환되었습니다.')
    return text


def download():
    snapshot = ROOT / '스냅샷' / datetime.now(KST).strftime('%Y-%m-%d_%H%M%S_KST')
    snapshot.mkdir(parents=True, exist_ok=False)
    records = []
    for relative, remote in targets():
        url = BASE + remote
        record = {'file': relative, 'url': url}
        try:
            request = Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Referer': BASE + '/psp/index.on'})
            with urlopen(request, timeout=30) as response:
                body = response.read(10 * 1024 * 1024 + 1)
                if len(body) > 10 * 1024 * 1024:
                    raise ValueError('예상보다 큰 응답입니다.')
                # 로그인 화면 등 다른 URL로 이동한 응답은 소스로 보관하지 않습니다.
                if response.geturl().split('?')[0] != url:
                    raise ValueError('요청한 정적 소스와 다른 URL로 이동했습니다.')
                validate(body, Path(relative).suffix)
                record.update(content_type=response.headers.get('Content-Type'), status=response.status)
            dest = snapshot / relative
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(body)
            record.update(ok=True, bytes=len(body), sha256=hashlib.sha256(body).hexdigest(),
                          fetched_at=datetime.now(KST).isoformat(timespec='seconds'))
            print('OK', relative, len(body), flush=True)
        except Exception as error:
            record.update(ok=False, error=str(error))
            print('FAILED', relative, type(error).__name__, flush=True)
        records.append(record)
    manifest = {'site': BASE, 'created_at': datetime.now(KST).isoformat(timespec='seconds'),
                'scope': 'public static XML/JS; no cookies, credentials or application API calls', 'files': records}
    (snapshot / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    pointer = {'snapshot': snapshot.relative_to(ROOT).as_posix(), 'manifest': (snapshot / 'manifest.json').relative_to(ROOT).as_posix()}
    (ROOT / '최근스냅샷.json').write_text(json.dumps(pointer, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    lines = ['# 최근 소스 스냅샷', '', '- 수집 시각: ' + manifest['created_at'],
             '- [출처·크기·SHA-256](./' + pointer['manifest'] + ')', '', '| 파일 | 결과 |', '|---|---|']
    for record in records:
        link = snapshot.relative_to(ROOT).as_posix() + '/' + record['file']
        label = '[' + record['file'] + '](' + link + ')' if record['ok'] else record['file']
        lines.append('| ' + label + ' | ' + ('보관됨' if record['ok'] else '실패: ' + record['error'].replace('|', '/')) + ' |')
    (ROOT / '최근목록.md').write_text('\n'.join(lines)+'\n', encoding='utf-8')
    failures = sum(not r['ok'] for r in records)
    print('Saved:', len(records)-failures, 'Failed:', failures, 'Snapshot:', snapshot, flush=True)
    return 1 if failures else 0


def check():
    pointer = json.loads((ROOT / '최근스냅샷.json').read_text(encoding='utf-8'))
    snapshot = ROOT / pointer['snapshot']
    manifest = json.loads((ROOT / pointer['manifest']).read_text(encoding='utf-8'))
    checked = 0
    for record in manifest['files']:
        if not record['ok']:
            continue
        body = (snapshot / record['file']).read_bytes()
        assert hashlib.sha256(body).hexdigest() == record['sha256'], record['file']
        validate(body, Path(record['file']).suffix)
        checked += 1
    print('Integrity verified:', checked)
    return 0


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check-only', action='store_true', help='통신 없이 최근 스냅샷 무결성만 확인')
    args = parser.parse_args()
    raise SystemExit(check() if args.check_only else download())
