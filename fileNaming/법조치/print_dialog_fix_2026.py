# Run with exec() in the notebook kernel after the imports and function setup.
def confirm_print():
    global 프린터확인완료
    end = time.monotonic() + 인쇄창대기초
    while time.monotonic() < end:
        windows = au.getWindowsWithTitle('인쇄')
        if windows:
            break
        mwt()
    else:
        raise TimeoutException('인쇄창 대기시간 초과')
    if len(windows) != 1:
        raise 선택오류('인쇄창이 여러 개입니다. 사용할 창만 남겨주세요.')
    win = windows[0]

    def 인쇄창열림():
        return any(w._hWnd == win._hWnd for w in au.getWindowsWithTitle('인쇄'))

    def 수동인쇄(reason):
        print(reason)
        while True:
            answer = au.confirm(
                text=f'{reason}\n인쇄창에서 사용할 프린터를 선택하고 [인쇄]를 누르세요.\n'
                     '인쇄창이 닫힌 후 [인쇄 완료]를 누르면 계속합니다.',
                title='프린터 선택 및 인쇄', buttons=['인쇄 완료', '중단'])
            if answer != '인쇄 완료':
                raise 선택오류('사용자가 출력을 중단했습니다. 인쇄 결과를 확인하세요.')
            if not 인쇄창열림():
                return
            print('인쇄창이 아직 열려 있습니다. 인쇄한 후 확인하세요.')

    if not 프린터확인완료:
        수동인쇄(f'첫 문서: 사용할 프린터를 선택하세요. (설정값: {출력프린터})')
        프린터확인완료 = True
        return

    try:
        try:
            win.activate()
        except Exception:
            # Windows가 성공 코드 0과 함께 예외를 낼 때 실제 활성 상태를 확인합니다.
            if not win.isActive:
                raise
        swt()
        if not win.isActive:
            raise 선택오류('인쇄창을 활성화하지 못했습니다.')
    except Exception as error:
        수동인쇄(f'인쇄창 자동 활성화 실패: {type(error).__name__}')
        프린터확인완료 = True
        return
    au.click(win.left + 20, win.bottom - 20)
    au.press('enter')
    end = time.monotonic() + 인쇄창대기초
    while time.monotonic() < end:
        if not 인쇄창열림():
            return
        mwt()
    raise TimeoutException('인쇄창이 닫히지 않았습니다. 출력 결과를 확인하세요.')

