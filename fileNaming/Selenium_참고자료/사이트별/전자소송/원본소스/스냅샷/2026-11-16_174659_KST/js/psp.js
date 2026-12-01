/*
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2022.08.15.             [NELS]최초 생성
 *  2025.05.27.             [25A-PSP-0035] 반응형 웹 및 모바일 스타일 개선
 *  2026.06.22.             [PDRB]2025년 사법업무전산화시스템 고도화 사업(개인정보보호조치 등)
 *  2026.07.23.             [26A-PSP-0091] 각종 메시지 내용 및 안내문구 수정
 * ============= ============ ==========================
 */

/**
 * <pre>
 * 전자소송포털 공통 js
 * </pre>
 *
 * @see    commonScope.js
 */
var psp = {
    SYSTEM : 'PSP',
    CONTEXT_ROOT: '/psp',

    DEBUGGER  : true,
    LOG_LEVEL : 4, //0=trace, 1=debug, 2=info, 3=warn, 4=error // 운영환경에만 해당.
    LOG_LEVEL_DEV : 1, // 로컬, 개발, 검증 환경
    LOG_PIPE  : 2, //0=console, 1=$p, 2=(console and $p)

    HEAD_FRAME_ID : "pfheader", //
    FOOT_FRAME_ID : "pffooter", //
    WORK_FRAME_ID : "pfwork",   //

    SS_DEBUGGER  : "psp.debugger",
    SS_PAGEPARAM : "psp.pageparam",

    // 플러그인 목록 //@see pspsoltn.js
    PLUGIN_LIST: [ ],

    LS_KEY_USER : "psp_user",
    LS_KEY_MENU : "psp_allmenu",
    LS_KEY_MN_F : "psp_favmenu",
    LS_KEY_MN_C : "psp_currmenu",
    LS_KEY_MN_P : "psp_prevmenu",

    // validation 체크할 태그 목록
    VALID_TAGS : [ 'input', 'secret', 'textarea', 'selectbox', 'multiselect', 'checkbox', 'radio', 'autocomplete', 'inputcalendar', 'editor' ],
};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

/**
 * <pre>
 * 화면프로그램ID로 해당 작업XML 경로를 반환
 * (예) psp611m01 ==> "/psp/ui/psp610/PSP611M01.xml"
 *
 * (사용법) getXmlPathByPgmId('psp611m01'), getXmlPathByPgmId('PSP611M01')
 * </pre>
 *
 * @param   prgmId    화면프로그램ID (예) psp611m01, PSP611M01
 * @return  화면XML 경로
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getXmlPathByPgmId = function(prgmId) {
    var xmlpath = psp.CONTEXT_ROOT + "/ui";
    try {
        var pgmid = prgmId.toLowerCase();
        var chr4  = pgmid.charAt(3); // 0-7, a,b,c

        //pspa00, pspb00, pspc00, pspz00, psp100
        xmlpath += "/" + pgmid.substring(0,3);
        xmlpath += chr4; // a,b,c,d,z, 1..7
        xmlpath += isNaN(chr4) ? pgmid.charAt(4) : '0'; //('b'==chr4 || 'c'==chr4 || 'd'==chr4 || 'z'==chr4) ? pgmid.charAt(4) : '0';
        xmlpath += '0';
        xmlpath += "/" + pgmid.toUpperCase() + ".xml"; //PSP611M01.xml

        var chr7  = pgmid.charAt(6); // P or M or F
        if ( (new RegExp(/[P]/gi)).test(chr7) ) { //(팝업이면, 7번째 P) PSPZIPP01
            if ( ! (new RegExp(/[0-9ABCDIGZK]/gi)).test(chr4) || new RegExp(/pspzip/).test(pgmid) ) { //PSP1xxP01, ..., PSP7xxP01, PSPAxxP01, PSPBxxP01 이 아니면, 공통팝업
                xmlpath = psp.CONTEXT_ROOT + "/ui/psppop/" + pgmid.toUpperCase() + ".xml"; // 공통팝업 (예) PSPZIPP01
            }
        }
    }
    catch(e) {
        xmlpath += "/pspcom/pferror.xml";
        _error("[#gxpbpi] 화면ID = [" + prgmId + "], XML경로 = [" + xmlpath + "]");
    }
    _trace("[#gxpbpi] 화면ID = [" + prgmId + "], XML경로 = [" + xmlpath + "]");
    return xmlpath;
};

/**
 * <pre>
 * [ 주PID, 부PID ]를 참조하여 최종적으로 작업영열에 로드할 xml경로를 결정하여 반환
 *
 * (1)주PID 우선 (2)부PID있으면 사용
 * </pre>
 *
 * @param   mPgmId    주화면프로그램ID (예) PSP611M01
 * @param   sPgmId    부화면프로그램ID (예) PSP611M02
 * @return  화면XML 경로
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getXmlPath2Load = function(mPgmId, sPgmId) {
	var mPID = mPgmId.toUpperCase();
	var pageinfo = {
		"viewid": mPID,
		"viewtype": "main",
		"viewpath": "",
	}
	var xmlpath = this.getXmlPathByPgmId(mPID); // scwin.getXmlPathByPrgmId(s);
	pageinfo.viewpath = xmlpath;
	if ( scutilo.isEmpty(sPgmId) || mPID.startsWith("PSP10") ) { //s값이 없거나, m값이 로그인/사용자 화면이면,
		return pageinfo;
	}
	if ( xmlpath.endsWith("pferror.xml") ) { //오류페이지 연결
		return pageinfo;
	}

	var sPgmIdTmp = 2>=sPgmId.length ? mPgmId.substring(0,7) + (1==sPgmId.length ? "0" : "") + sPgmId : sPgmId;
	if ( sPgmIdTmp == mPgmId ) {
		return pageinfo;
	}

	pageinfo.viewpath = this.getXmlPathByPgmId(sPgmIdTmp);
	pageinfo.viewtype = "sub";
	pageinfo.viewid = sPgmIdTmp;
	_trace("[#gxp2l] 화면정보 :", pageinfo);
	return pageinfo;
};

/**
 * <pre>
 * 화면(프로그램)ID로 해당 xml 화면을 작업영역(pfwork)에 로드 처리
 * (참조) PSPLayoutDefault.xml
 *
 * </pre>
 *
 * @param   mPgmId    주화면프로그램ID (예) PSP611M01
 * @param   sPgmId    부화면프로그램ID (예) PSP611M02
 * @param   paramObj  전달할 파라미터(객체)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.load_page = function(mPgmId, sPgmId, paramObj) {
    _trace("[#l_p] <mPID>", mPgmId, "<sPID>", sPgmId, "<param>", paramObj, "");

    var pageinfo = this.getXmlPath2Load(mPgmId, sPgmId); //this.getXmlPathByPgmId(mPgmId); // scwin.getXmlPathByPrgmId(s);
    _trace("[#l_p] <pageinfo>", pageinfo);

    var menuinfo = psp.getMenuInfo(mPgmId); //로드할 메뉴정보
    var menuname = "" + mPgmId;
    var currMenuinfo = psp.ss.get(psp.LS_KEY_MN_C, true); //현재(==바로전) 메뉴정보 //JSON.parse( WebSquare.localStorage.getItem("psp_currmenu") );

    if ( null!=menuinfo ) { //1. 이동할 메뉴 정보가 있음(메뉴 클릭시)
        menuname = menuinfo["menuNm"];

        psp.ss.set(psp.LS_KEY_MN_C, menuinfo); //현재 메뉴(psp_currmenu)에 '로그할 메뉴'로 저장

        if ( null==currMenuinfo || menuinfo.elpMenuSrno == currMenuinfo.elpMenuSrno ) {
        		psp.ss.remove(psp.LS_KEY_MN_P); //이전 메뉴(psp_prevmenu) 정보 삭제
        }
        else {
        		psp.ss.set(psp.LS_KEY_MN_P, currMenuinfo); //이전 메뉴에 '바로전 메뉴'정보 저장
        }
    }
    else { //2. 메뉴정보가 없는 경우
        // (1) 상세페이지로 이동(정상) (2) 잘못된 프로그램ID(오류)
        if ( ! mPgmId.startsWith("PSP1") ) {
        		menuname = "현재 메뉴에 대한 접근 권한이 필요합니다!";
        		pageinfo.viewpath = psp.CONTEXT_ROOT + "/ui/pspcom/pferror.xml";
        }
    }

    pageinfo["viewname"] = menuname;
    var ssparam = psp.ss.get(psp.SS_PAGEPARAM, true);
    var dat = {};

    Object.assign(dat, ssparam, paramObj, pageinfo); //Object.assign(dat, pageinfo, paramObj, ssparam);
    _trace("[#l_p] <pageinfo>", pageinfo);
    _trace("[#l_p] <paramObj>", paramObj);
    _trace("[#l_p] <ssparam>", ssparam);
    _trace("[#l_p] <params>", dat);

    var params = {
        "dataObject": {
            "type" : "json",
            "name" : "wframeParam",
            "data" : dat
        }
    };

    // 전달된 파라미터(m,s)의 값으로 해당 페이지를 '작업영역'에 로드
    $p.top().pfwork.setSrc(pageinfo.viewpath, params); //WORK_FRAME_ID = pfwork

    var divQuickMenu = psp.componentById("grp_quick_menu", "pfright");
    if ( divQuickMenu ) {
        divQuickMenu.setStyle("display", "none");
    }
    else {
        _trace("[#l_p]", "grp_quick_menu 없음!");
    }
};

/**
 * 화면(프로그램)ID로 해당 xml 화면을 work 영역에 로드 처리
 *
 * @param	prgmId		주프로그램ID 또는 부프로그램ID (만약 부프로그램ID라면, 현재 URL의 주프로그램ID 참조됨)
 * @param	paramObj	로드될 페이지로 넘기게될 파라미터객체 (참조: 이 객체는 SS에 저장됨)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.loadPage = function(prgmId, paramObj) {
    _trace("[#loadPage]", "<이동할PID>", prgmId);
    var mn = psp.getMenuInfo(prgmId.toUpperCase());

    var mPgmId = "";
    var currQsParam = WebSquare.net.paramObj; //==psputils.urlparams(); //현재의 쿼리스트링을 그대로 유지

    if ( null==mn || ! mn.hasOwnProperty('m') || scutilo.isEmpty(mn["m"]) ) {
        mPgmId = currQsParam["m"];
        currQsParam["s"] = prgmId; //부프로그램ID
        if ( mPgmId.toUpperCase() == prgmId.toUpperCase() ) {
            delete currQsParam["s"]; //현재의 쿼리스트링에 s값이 있다면 제거
        }
    }
    else {
        mPgmId = prgmId;
        delete currQsParam["s"]; //현재의 쿼리스트링에 s값이 있다면 제거
    }

    if ( prgmId.startsWith("PSP611M") && currQsParam['elpNtcMtrSrno'] ) { // URL파리미터전달 처리 추가 @2024.06.11 @see PspLayoutDefault.xml
        delete currQsParam["elpNtcMtrSrno"]; //현재 화면에 전달되었던 URL파리미터에서 이 값을 제거함
    }

    psp.go_url(mPgmId, currQsParam, paramObj, false);
};

/**
 * 지정한 주프로그램ID 화면으로 이동처리함(현재 기본 DocumentRoot 로 location 이동처리함)
 *
 * @param  mPgmId      주프로그램ID
 * @param  objParam    해당 주프로그램ID에 전달할 정보(객체) (참고) 이 정보는 sessionStorage에 임시 저장
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.10.17.   주인철         [NELS]최초 생성
 * ============= ============ ==========================
 */
 psp.loadPageDefaultPath = function(prgmId, paramObj) {
    _trace("[#loadPage]", "<이동할PID>", prgmId);
    var mn = psp.getMenuInfo(prgmId.toUpperCase());

    var mPgmId = "";
    var queryParam = WebSquare.net.paramObj; //==psputils.urlparams(); //현재의 쿼리스트링을 그대로 유지

    if ( null==mn || ! mn.hasOwnProperty('m') || scutilo.isEmpty(mn["m"]) ) {
        mPgmId = queryParam["m"];
        queryParam["s"] = prgmId; //부프로그램ID
        if ( mPgmId.toUpperCase() == prgmId.toUpperCase() ) {
            delete queryParam["s"]; //현재의 쿼리스트링에 s값이 있다면 제거
        }
    }
    else {
        mPgmId = prgmId;
        delete queryParam["s"]; //현재의 쿼리스트링에 s값이 있다면 제거
    }

    if ( prgmId.startsWith("PSP611M") && queryParam['elpNtcMtrSrno'] ) { // URL파리미터전달 처리 추가 @2024.06.11 @see PspLayoutDefault.xml
        delete queryParam["elpNtcMtrSrno"]; //현재 화면에 전달되었던 URL파리미터에서 이 값을 제거함
    }

	var _url = {}
	if ( null!=queryParam ) {
		for (ky in queryParam) { //쿼리스트링으로 전달할 파라미터의 값이 문자열 'null', 'undefined' 이면 키 자체를 제거함.
			if (queryParam.hasOwnProperty(ky)) {
				let val = queryParam[ky];
				if ( "null"===val || "undefined"===val ) {
					delete queryParam[ky];
				}
			}
		}
		Object.assign(_url, queryParam); //디폴트 현재 쿼리스트링을 이동할 쿼리스트링에 추가
	}
	if ( ! scutilo.isEmpty(mPgmId) ) {
		_url["m"] = mPgmId;
	}
	let keepCurrSsParam = false;
	var _param = {};
	if ( null!=keepCurrSsParam && true==keepCurrSsParam ) {
		var ssdata = psp.ss.get(psp.SS_PAGEPARAM, true); //JSON.parse(window.sessionStorage.getItem(psp.SS_PAGEPARAM));
		Object.assign(_param, ssdata); //현재 페이지로 전달되었던 param 객체를 유지
	}
	if ( null!=paramObj ) {
		Object.assign(_param, paramObj); //전달된 param 객체를 병합
	}
	psp.ss.set(psp.SS_PAGEPARAM, _param); //window.sessionStorage.setItem(psp.SS_PAGEPARAM, JSON.stringify(_param));

	var querystring = psputils.serialize(_url);

	if ( scutilo.isEmpty(querystring) ) {
		psp.ss.remove(psp.SS_PAGEPARAM); //홈으로 이동시 페이지파라미터 제거
	}
    // location.href = "https://"+location.hostname+location.pathname+"?" + (scutilo.isEmpty(querystring) ? "" : "?"+querystring);
    location.href = "/psp/index.on"+(scutilo.isEmpty(querystring) ? "" : "?"+querystring);
};


/**
 * (용도) 업무상세페이지(메뉴에 직접 링크된 페이지 아님)에서,
 * 해당 업무의 메인 화면으로 이동할때 호출
 * (예) m=PSP099M01&s=PSP099M02 (화면 ~099M02/M03 에서 화면 ~099M01로 이동하고자 할때)
 *
 * @param	paramObj	주프로그램ID 페이지로 넘기게될 파라미터객체 (참조: 이 객체는 SS에 저장됨)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.20.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.loadBizMain = function(paramObj) {
    _trace("[#loadBizMain]", "[paramObj]", paramObj);

    var currQsParam = WebSquare.net.paramObj; //(예) m=PSP099M01&s=PSP099M02&c=0101101&no=1111&...
    var mPgmId = currQsParam["m"];
    var sPgmId = currQsParam["s"];

    if ( scutilo.isEmpty(mPgmId) ) {
        psp.go_url(); //메인 홈으로 이동
        return;
    }

    var menuInfo = psp.getMenuInfo(mPgmId.toUpperCase()); //해당 메뉴ID롤 메뉴정보를 참조
    if ( null==menuInfo || ! menuInfo.hasOwnProperty('pgmUrl') || scutilo.isEmpty(menuInfo["pgmUrl"]) ) { //해당 메뉴ID롤 메뉴정보를 참조할수 없음.
        psp.go_url(); //메인 홈으로 이동
        return;
    }

    delete currQsParam["s"]; //현재의 쿼리스트링에 s값이 있다면 제거 //(주의) 이 함수는 해당 메뉴의 기본화면으로 이동하는 기능

    var pgparam = Object.assign({}, menuInfo, paramObj); //조회된 메뉴정보와 전달된 파라미터를 합침

    psp.go_url(mPgmId, currQsParam, pgparam, false);
};

/**
 * 화면ID가 사건확인(PSPA0UM01) 등 서류의 공통화면인 경우,
 * 전달된 서류정보(대분류,중분류등)를 이용하여 이동할 주메뉴아이디(m)를 구한뒤 화면을 로드함
 * (참고) 문서대분류코드(elpEcdocLclCd), 문서중분류코드(elpEcdocMclCd)
 *
 * @param	prgmId		서류의 공통화면 [부]프로그램ID
 * @param	paramObj	로드될 페이지로 넘기게될 파라미터객체 (참조: 이 파라미터내에 문건대분류콛, 문건소분류코드 필요)
 * @see		psp.loadPage()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.20.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.loadDocmtPage = function(pid, oparam) {
	var mid = psp.docmenu.getMid(oparam);

	_debug("[#load.d.p] mid =", mid, "/ pid =", pid, "/ [oparam]", oparam);
	if ( scutilo.isEmpty(mid) ) {
		psp.loadPage(pid, oparam);
		return;
	}

	var menuInfo = psp.getMenuInfo(mid.toUpperCase());
	var qsParam = {};

	if ( scutilo.isNotEmpty(pid) && mid != pid ) {
		qsParam['s'] = pid.toUpperCase();
	}
	psp.go_url(mid, qsParam, oparam, false);
};


/**
 * 웹스퀘어 오브젝트에서 정의된 파라미터(wframeParam)를 구하여 반환
 *
 * @param	wsObj	웹스퀘어 오브젝트
 * @return	정의된 파라미터(wframeParam)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getPageParam = function(wsObj) {
    var wparam = wsObj.getParameter("wframeParam");
    _trace("[#g.p.p] wframeParam :", wparam);
    return wparam;
};

/**
 * 페이지 초기화 처리후
 * 웹스퀘어 파라미터(wframeParam)와 추가 파라미터를 합쳐서 반환
 *
 * @param	wsObj		웹스퀘어 오브젝트
 * @param	addParam	추가 파라미터 객체
 * @return	페이지 파라미터(wframeParam)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getPageInit = function(wsObj, addParam) {
	var frmId = ""; // wsObj == $p
	try {
		frmId = wsObj.getFrame().id; // mf_pfwork (or) mf_pfwork_wfm_csBas (or) mf_pfwork_wfm_csBas_...
	}
	catch(e) {
		frmId = "mf_pfwork";
	}
	_trace("[#g_p_i] frame(id) :", frmId);
	scglblo.setCtxtPath("/psp");

	if ( "mf_pfwork" != frmId ) {
		return psp.getPageParam(wsObj); //하위 프레임이 로드되면, 전달된 파라미터객체만 전달하면 됨.
	}

	//scglblo.setCtxtPath("/psp");
	var _scmain = scutilo.getSCMain();
	if ( null==_scmain.scglblo.getCtxtPath() ) {
		_scmain.scglblo.setCtxtPath("/psp");
	}
	_trace("[#g_p_i] (_scmain) context path : " + _scmain.scglblo.getCtxtPath() + "");
	_trace("[#g_p_i] added param : ", addParam);

	var pageparam = psp.getPageParam(wsObj);
	_trace("[#g_p_i] page param :", pageparam);

	// 모바일웹인 경우 서류화면이동 제한(@2023-12)
	if ( true==psp.env.isMobileWeb() )
	{
		var mWebMsg = psp.getRestrictMenuMessageOnMobWeb(pageparam, null);
		_debug("[#g_p_i] 모바일웹제한메시지 :", mWebMsg);
		if ( scutilo.isNotEmpty(mWebMsg) ) {
			//scutilo.showMsg(scglblo.MSG.INFO, mWebMsg);
			// (참조메시지) C_0104: "모바일앱(App) 설치후 사용할 수 있는 메뉴(화면)입니다.\n앱(App) 설치를 진행하시겠습니까?"
			scutilo.showConfirm(scglblo.MSG.CONFIRM, scutilo.getMsg(pspmsg.PSP.C_0104), function(result) {
				if ( result.clickValue) {
					window.self.location = "mcsscourt://"; //param : 실행시 파라미터를 넘길 경우
					setTimeout(() => {
						alert("추후 앱스토어에 정식 등록되면 설치화면으로 이동."); //설치 URL로 수정 예정 (iOS, android 다름)
						psp.go_url(); //TODO
					}, 200);
				}
				else {
					psp.go_url();
				}
			});
			return false; //서류 화면이동을 처리하지 않음
		}
	}

	//1. 페이지타이틀(id = tbx_pagetitle)의 텍스트를 메뉴명으로 교체
	psp.initPageTitleComponent(pageparam);
	psp.initPageMyMenuComponent(pageparam);
	psp.initPagePrintComponent(pageparam);

	var viewid = null;

	//2. 메뉴경로 표시
	try {
		psp.displayMenuPath(pageparam); //build_screen_path();

		viewid = scutilo.isEmpty(pageparam["viewid"]) ? "" : pageparam["viewid"];

		if ( scutilo.isNotEmpty(viewid) ) {
			var _url = "index.on?s=" + viewid;
			_trace("[#g_p_i] history :", _url);
			//history.pushState({ data: pageparam }, null, _url);
		}
	}
	catch(e) {
		_warn("[#g_p_i]", "build_screen_path() ", e.message);
	}

	//3. 문서메뉴는 다른 좌측 메뉴
	try {
		$p.top().pfmenu.show();
		$p.top().pfright.show();

		if ( scutilo.isNotEmpty(viewid) ) {
			var chr4 = viewid.charAt(3);
//			if ( isNaN(chr4) ) { //문서메뉴인 경우 [A,B,C]
//				$p.top().pfmenu.setSrc(psp.CONTEXT_ROOT + "/ui/pspcom/pfmenudoc.xml", pageparam);
//			}
//			else { //일반메뉴
				$p.top().pfmenu.setSrc(psp.CONTEXT_ROOT + "/ui/pspcom/pfmenu.xml", pageparam);
				_trace("[#getPageInit] 일반메뉴 viewid", viewid);
				if ( viewid.toUpperCase().startsWith("PSP004M") ) { //통합검색일때,
					$p.top().pfmenu.hide();
					$p.top().pfright.hide();
				}
//			}
		}
		else {
			_warn("[#g_p_i] No viewid :", pageparam);
		}
	}
	catch(e) {
		_warn("[#g_p_i] 문서메뉴는 다른 좌측 메뉴", e.message);
	}

	//4. 기타 처리
	try {
		$(".right_menus2").removeClass("active"); //우측 바로가기 감추기
		$(".process_box").hide();
	}
	catch(e) {
		_warn("[#g_p_i] 기타 처리", e.description);
	}
	try { //4.2) 메인(Mxx)에서는 프로그램ID를 헤더에 설정함
		scscrno.setScPgmId(pageparam["viewid"]);
	}
	catch(e) {
		_warn("[#g_p_i] 기타 처리", e.message);
	}

	//5. 추가 처리 (1) QS에 tab=1 이 전달되면, 탭선택
	try {
		var pgmTabIdx =  pageparam["tab"];
		if ( scutilo.isNotEmpty(pgmTabIdx) && wsObj.getComponentById("tabCtrl") ) {
			wsObj.getComponentById("tabCtrl").setSelectedTabIndex(pgmTabIdx);
		}
	}
	catch(e) {
		_warn("[#g_p_i] 추가 처리", e.message);
	}

	return pageparam;
};


/**
 * 서브프레임 페이지 초기화 처리후
 * 웹스퀘어 파라미터(wframeParam)와 추가 파라미터를 합쳐서 반환
 *
 * @param	wsObj		웹스퀘어 오브젝트
 * @param	addParam	추가 파라미터 객체
 * @return	서브프레임 파라미터(wframeParam)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.03.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getSubPageInit = function(wsObj, addParam) {
	var frmId = "";
	try {
		frmId = wsObj.getFrame().id; // mf_pfwork (or) mf_pfwork_wfm_csBas (or) mf_pfwork_wfm_csBas_...
	}
	catch(e) {
		frmId = "";
		_error("[#g.s.p.i] frame 참조 오류!", e.message);
	}

	//전달된 파라미터를 구하고, (subFrameId) 정보를 추가 (예) wfm_csBas, wfm_prpcl 등 서브프레임ID
	var subpageparam = wsObj.getParameter("wframeParam"); // (==)psp.getPageParam(wsObj);
		subpageparam["subFrameId"] = frmId;
	_trace("[#g.s.p.i] sub page param :", subpageparam);

	var pgmId = subpageparam["viewid"];
	//(참고) 서브프레임에서는 (프로그램ID)를 헤더에 설정하지 않음! (필요하다면, 해당 화면 Foo에서 직접 설정하여 사용)
	_trace("[#g.s.p.i] subFrameId = '"+ frmId + "', pgmId = '" + pgmId + "', 파라미터 :", subpageparam);

	return subpageparam;
};

/**
 * sub 타입이 아닌 화면의 페이지타이틀 컴포넌트의 값을 수정
 *
 * @param	pageparam	페이지 파라미터
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.03.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.initPageTitleComponent = function(pageparam) {
	if ( "sub"==pageparam.viewtype ) {
		_debug("[#i_p_t_c] sub 화면은 제목을 조정하지 않음.");
		return;
	}
	var pgTtlComp = psp.componentById("tbx_pagetitle", psp.WORK_FRAME_ID);
	try {
		if (null==pgTtlComp) {
			var comps = psp.componentsBy("textbox", ["title"], $p.top().pfwork); // "dsInb"
			pgTtlComp = comps[0];
		}
		pgTtlComp.setValue(pageparam["viewname"]);
	}
	catch(e) {
		_debug("[#i_p_t_c] 페이지 타이틀 없음!");
	}
};

/**
 * 업무영역 상단의 [나의 메뉴 추가] 버튼 초기화 처리
 *
 * @param	pageparam	페이지 파라미터
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.03.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.initPageMyMenuComponent = function(pageparam) {
	var mmComp = null;
	try {
		var comps = psp.componentsBy("trigger", ["btn_icT_myAdd", "btn_fcm"], $p.top().pfwork);
		mmComp = comps[0];
		mmComp.setValue('나의 메뉴 추가');
		mmComp.setTitle('나의 메뉴 추가');

		var myFavMnLst = psp.ss.get(psp.LS_KEY_MN_F).filter( mn => '01' === mn.elpMenuDvsCd );
		var isInclFavMn = false;

		if ( scutilo.isEmpty(psp.session()) || "sub"==pageparam.viewtype ) {
			mmComp.setDisabled(true);
			return;
		}
		mmComp.setDisabled(false);

		myFavMnLst.forEach(function(menu, index) {
			if ( pageparam.viewid == menu.pgmUrl ) {
				mmComp.setTitle('나의 메뉴 삭제'); mmComp.setValue('나의 메뉴 삭제');
				return false;
			}
		});

		if ( false==mmComp.getDisabled() ) {
			mmComp.bind("onclick", function() {
				WebSquare.layer.showProcessMessage(`나의 메뉴 로드중입니다.`);
				var trxnTyp = this.getValue() == "나의 메뉴 삭제" ? "delete" : "insert";
				_debug("[#i_p_mm_c] my menu", trxnTyp);
				psp.setHeader();

				//진행중사건 -> 나의법원설정 에서 <- 이전페이지가기 클릭시 psp.pageparam 사라짐 현상으로
				// 나의메뉴추가시 오류발생 방지
				if ( "PSP221M01"==pageparam.viewid ) {
					pageparam["elpMenuSrno"] = "150201";
				}

				WebSquare.layer.showProcessMessage(`나의 메뉴 ${"delete"==trxnTyp ? "삭제":"등록"}중입니다.`);
				com.executeAjax({ //
					action: psp.CONTEXT_ROOT + `/pspmenu/${trxnTyp}FavMenu.on`, //"/pspmenu/insertFavMenu.on"
					mode: "asynchronous",
					mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
					requestData: JSON.stringify(Object.assign({'elpMenuDvsCd':'01'}, pageparam)),
					success: function(R) {
						WebSquare.layer.hideProcessMessage();
						var rslt = R.responseJSON.data.dma_result;
						var trnx = rslt["trnx"];
						var favmenu = R.responseJSON.data.dlt_favmenu;
						_debug("[#i_p_mm_c] 즐겨찾기메뉴 처리(결과) :", rslt);
						if ( ! scutilo.isEmpty(trnx) && null!=favmenu ) {
							psp.ss.remove(psp.LS_KEY_MN_F);
							psp.ss.set(psp.LS_KEY_MN_F, favmenu);
							var label = "insert" == trnx ? "나의 메뉴 삭제" : "나의 메뉴 추가";
							mmComp.setTitle(label); mmComp.setValue(label);
							_debug("[#i_p_mm_c] 즐겨찾기메뉴 처리후 개수 :", favmenu.length);
						}
						try {
							( "insert"===trnx ) ? $p.top().pfright.scope.scwin.createFavMenu(pageparam) : $p.top().pfright.scope.scwin.removeFavMenu(pageparam);
						}
						catch (e) {
							_info("[#i_p_mm_c] (cause)", e.message);
						}
					},
				});
			});
		}
	}
	catch(e) {
		_info("[#i_p_mm_c] No MyMenu Component! (cause)", e.message);
	}
};

/**
 * 업무영역 상단의 [출력] 버튼 초기화 처리
 *
 * @param	pageparam	페이지 파라미터
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.03.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.initPagePrintComponent = function(pageparam) {
	var mmComp = null;
	try {
		var comps = psp.componentsBy("trigger", ["btn_icT_print", "btn_fcm"], $p.top().pfwork);
		mmComp = comps[0];
		mmComp.setDisabled(false);
		mmComp.setTitle('출력');
		mmComp.unbind("onclick");
		mmComp.bind("onclick", function() {
			//alert("배율을 조정하여 프린트하시길 바랍니다.\n\n(참고1) [설정더보기] - [배율] 40~60%로 설정\n\n(참조2) 전체 출력 or 업무영역만 출력!\n2. 모두 출력가능 or 로그인된 경우만 출력가능");
			window.print();
		});
	}
	catch(e) {
		_warn("[#ippc_print] '출력' (cause)", e.message);
	}
};

/**
 * (공통화면처리) 업무화면에 화면경로 컴포넌트(id=spn_lvl_n)의 경로텍스트를 메뉴에 맞게 표시한다.
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.displayMenuPath = function(pageparam) {
	var currMenuinfo = scutilo.isEmpty(pageparam["pgmUrl"]) ? psp.ss.get(psp.LS_KEY_MN_C) : psputils.clone(pageparam); //psp_currmenu
	var menulist = psp.hierarchyMenuList(currMenuinfo);
	var menulen = menulist==null ? -1 : menulist.length;

	var currLv1Menu = 0==menulen ? currMenuinfo : menulist[menulen-1];
	var currLv2Menu = 2>menulen ? currMenuinfo : menulist[menulen-2];
	var currLv3Menu = 3>menulen ? null : menulist[menulen-3];

	psp.componentById("spn_lvl_1", "pfpath").setValue( currLv1Menu["menuNm"] );
	psp.componentById("spn_lvl_2", "pfpath").setValue( currLv2Menu["menuNm"] );
	if ( null!=currLv3Menu ) {
		psp.componentById("spn_lvl_3", "pfpath").setValue( currLv3Menu["menuNm"] );
		psp.componentById("li_lvl_3", "pfpath").show();
	}
};

/**
 * 현재 서류화면의 스텝 정보를 좌측메뉴 영역에 생성하여 표시 (메뉴정보는 감춤)
 *
 * @param   pObj      호출한 $p 객체
 * @return  오류메시지
 * @see     pfmenu.xml#createDocSteps()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.08.15.   안종광        [NELS]최초 생성
 *  2024.10.07.   김기석        pStepNm 파라미터 추가
 * ============= ============ ==========================
 */
psp.displayDocSteps = function(pObj,pStepNm) {

	// pStepNm
	// 1.문서작성     - psp.displayDocSteps($p);              -- 기존대로 호출
	// 2.최종문서확인 - psp.displayDocSteps($p,"문서확인");
	// 3.전자서명     - psp.displayDocSteps($p,"서명");
	// 4.소송비용납부 - psp.displayDocSteps($p,"납부");
	// 5.전자제출     - psp.displayDocSteps($p,"제출");


	var errMsg = null;
	var pFrm = null==pObj ? $p.top().pfwork : pObj.getFrame();

	try {
		var thisFrmId = pObj.id; //(ex) 'mf_pfwork_wfm_tab01_'
		var objDma = psp.componentById("dma_docmt"); //pObj.getComponentById("dma_docmt") //pObj.parent().dma_docmt
		var objDlt = psp.componentById("dlt_steps"); //pObj.getComponentById("dlt_steps") //pObj.parent().dlt_steps

		var dmaDocmt = objDma.getJSON();
		var dltSteps = objDlt.getAllJSON();
		if ( null==dmaDocmt || null==dltSteps ) {
			errMsg = "서류 단계정보를 참조할 수 없습니다!";
			_error("[#d_d_s]", errMsg);
			return errMsg;
		}

		var panels = WebSquare.util.getChildren(pFrm, {recursive:true, includePlugin:"panels"}); //$p.top().pfwork
		var pnl0id = (null==panels || 0==panels.length) ? null : panels[0].id; // (ex) mf_pfwork_wfm_tab01_acd_mainDoc_panel_pan_csBasInf (or) mf_pfwork_acd_mainDoc_panel_pnl_csBas

		var tabCtrlObj = null;
		var tabArr = null;
		var tabIdx = -1;
		var tabFrmId = null;

		//if ( scutilo.isNotEmpty(pnl0id) && ( pnl0id.indexOf("wfm_tab")>0 || pnl0id.indexOf("wfmTab")>0 ) ) {
		if ( ! pFrm.id.endsWith("pfwork")  ) {
			//1번째 탭컨트롤 객체
//			tabCtrlObj = WebSquare.util.getChildren(pFrm.getParentFrame(), {recursive:true, includePlugin:"tabControl"})[0]; //$p.top().pfwork 이 맞음
//			if ( "none" == tabCtrlObj.getStyle("display") ) { // (노트) 회생파산서류 - 파산관재인보고서 는 탭컨트롤이 2개임.
//				tabCtrlObj = WebSquare.util.getChildren(pFrm.getParentFrame(), {recursive:true, includePlugin:"tabControl"})[1];
//			}
			tabCtrlObj = pspscrn.getTabControl(pFrm); //엔진 버그가 있어서 회피하는 코드를 추가(2024-01-04)
			tabArr     = tabCtrlObj.tabArr;
			var contArr = tabCtrlObj.contentsArr; //WebSquare.util.getChildren($p.top().pfwork, {recursive:true, includePlugin:"tabControl"})[0].contentsArr[0].xml.childNodes[1].id
			for(var i=0; i<contArr.length; i++) {
				var cNodes = contArr[i].xml.childNodes;
				for(var x=0; x<cNodes.length; x++) {
					if ( "w2:wframe" == cNodes[x].nodeName ) { //nodeType=1
						tabIdx = i;
						tabFrmId = cNodes[x].id;
						break;
					}
				}
				if ( scutilo.isNotEmpty(tabFrmId) ) {
					break;
				}
			}
			_debug(`[#d_d_s] tabArr# = ${tabArr.length}, tabIdx = ${tabIdx}, tabFrmId = '${tabFrmId}'`);
		}
		//$p.top().pfmenu.scope.scwin.createDocSteps(dmaDocmt, dltSteps, panels, pObj);
		$p.top().pfmenu.scope.scwin.createDocStepsWithTab(dmaDocmt, dltSteps, panels, tabArr, tabIdx, tabFrmId, tabCtrlObj, pObj, pStepNm);


	}
	catch(e) {
		errMsg = e.message;
		_error("[#d_d_s]", e.message);
	}
	return errMsg;
};


/**
 * 현재 서류메뉴의 스텝1(문서작성) 리스트 정보를 현재 패널의 표시/감춤여부에 따라 다시 표시한다.
 * (요구사항) 업무화면에서 패널의 표시/감춤이 동적으로 변경된다. 이에 따라 문서작성 단계를 다시 표시하도록 함.
 *
 * @param   delayMillis   지연시각(밀리초)
 * @see     pfmenu.xml#redisplayDocSteps()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.05.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.redisplayDocSteps = function(delayMillis) {
	var millis = undefined==delayMillis || 10>delayMillis || 5000<delayMillis ? 100 : delayMillis;
	setTimeout(function() {
		$p.top().pfmenu.scope.scwin.redisplayDocSteps();
	}, millis);
};

/**
 * 팝업화면을 표시 (레이어팝업)
 * (참조) scutilo.openUrlPopup()
 *
 * (소스히스토리)
 * 1. scutil.openUrlPopup()
 * 2. scutilo 에는 없음.
 * 3. psp.js에 위 scutil.openUrlPopup() 을 참조하여, openPopup()로 수정
 * 4. 이 함수에 대응하는 close() 함수는 com.win.closePopup()임 (소스 commonScope.js)
 * 5. 위 4함수를 사용하지 않고, openPopup의 짝함수로 closePopup() 여기(psp.js)에 두고 사용.
 *
 * @example scutilo.openUrlPopup("~/psp000/PSP000P01.xml", "PSP000P01", "주소정보조회" , {"initData1" : "123", "initData2" : "456"}, 820 , 1650 ,  "scwin.callBackAddrExec");
 * @param   popupId         오픈 팝업아이디 (예) 'PSP000P01' (또는) '/psp/ui/pspcom/PSPLayoutDefault.xml'
 * @param   popupNm         오픈 팝업명 (예) 담당직원지정
 * @param   paramInfo       오픈되는 팝업화면에 넘겨줄 정보
 * @param   popupScrnHght   팝업 높이
 * @param   popupScrnWdth   팝업 넓이
 * @param   callbackFn      팝업창이 닫힐 때 결과를 수신하여 처리할 콜백함수
 * @param   disableClose    [X] 버튼 표시여부. false이면 표시안함
 */
psp.open_popup = function(popupId, popupNm, paramInfo, popupwidth, popupheight, callbackFn, disableClose, classNm) {
    _debug(`[_#o_p] popupId = '${popupId}', popupNm = '${popupNm}'`);
    var baseUrl = ""; //사용안함 // "/psp/ui/pspcom/PSPLayoutDefault.xml"; //"/stg/ui/stgmain/STGMainPSubContainer.xml";
    var hCrtVal = 70; //높이에 대한 보정값
    var pgmUrl = psp.getXmlPathByPgmId(popupId);

    //팝업아이디가 아닌 전체 경로를 전달한 경우이면, 경로에서 역으로 팝업아이디 추출 @2023-09
    if ( 0 <= popupId.indexOf("/ui/") && 0 < popupId.split("/").length ) {
        pgmUrl = popupId;
        let len = popupId.split("/").length;
        popupId = popupId.split("/")[len-1].replace(/.xml/, ''); //
    }
    _debug(`[_#o_p] popupId = '${popupId}', pgmUrl = '${pgmUrl}'`);

    var opt = {};
        opt.id     = popupId;
        opt.width  = popupwidth;
        opt.height = popupheight;
        opt.type   = "wframePopup"; // "browserPopup";
        opt.modal  = true;
        opt.popupName = popupNm + "";
        opt.disableCloseButton = null==disableClose ? false : disableClose;
        opt.className = null==classNm ? "" : classNm;

    var data = {};
    $.extend(data, paramInfo);
    data.callbackFn = callbackFn;
    data.popupId = popupId;

    //dataobject에 추가할 데이터 셋팅
    var moveData = {
        originUrl : pgmUrl,
        title : opt.popupName,
        frame : "main"
    };

    $.extend(data, moveData);

    var _dataObj = {
        type : "json",
        data : data,
        name : "paramData"
    };
    var width = opt.width || 500;
    var height = opt.height || 500;

    try {
        var deviceWidth = parseFloat($("body").css("width"));
        var deviceHeight = parseFloat($("body").css("height"));

        if (!opt.notMinSize) {
            var borderSize = 4;
            if (opt.type != "browserPopup"){
                borderSize = 4
                if (deviceWidth > 0 && width > deviceWidth) {
                    width = deviceWidth - borderSize; // 팝업 border 고려
                }

                if (deviceHeight > 0 && height > deviceHeight) {
                    height = deviceHeight - borderSize; // 팝업 border 고려
                }
            }
            else {
                if (window.screen.availHeight <= height) {
                    height = window.screen.availHeight-10;
                }
            }
        }
    }
    catch (e) {
        _error("[#o_p]", "<ERROR>", e.message);
    }

    opt.type = opt.type || "wframePopup";

    var top = ((document.body.offsetHeight / 2) - ( (com.num.parseInt(height) + hCrtVal ) / 2) + $(document).scrollTop()); // hCrtVal(높이에 대한 보정값)
    try {
        if (top < 0) { // 음수값일 경우 팝업 상단 잘리므로 처리 (24-09-30)
        	top = 0;
        }
    	let windowTopPosition = Number(window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0);
    	if (top < windowTopPosition) { // 현재 윈도우 top 위치보다 작을 경우 팝업 상단 잘리므로 처리 (24-10-02)
    		top = windowTopPosition;
    	}
    } catch (e) {
    	_error("psp.open_popup 최소 top 높이 계산 error");
    	_debug("psp.open_popup 최소 top 높이 계산 error", e.stack);
    }
    var top = top + "px";

    var left = ((document.body.offsetWidth / 2) - (com.num.parseInt(width) / 2) + $(document).scrollLeft()) + "px";

    if (opt.type == "browserPopup") {
        top = Math.floor(((window.screen.availHeight- 50 - com.num.parseInt(height)))/ 2) + (window.screen.availTop|| 0) + "px";
        left = Math.floor((window.screen.availWidth - com.num.parseInt(width)) / 2) + (window.screen.availLeft || 0 ) + "px";
    }
    _trace("[_#o_p] $p.id : " + $p.id + "\n\n- window.$p.getPopupId()=" + window.$p.getPopupId())

    if (typeof _dataObj.data !== "undefined") {
        if (typeof _dataObj.data.callbackFn == "function") {
            var cbFuncIdx = ++gcm.CB_FUNCTION_MANAGER["cbFuncIdx"];
            var idx = "__close_callback_Func__" + new Date().getTime() + "_" + cbFuncIdx;
            gcm.CB_FUNCTION_MANAGER["cbFuncSave"][$p.id + idx] = _dataObj.data.callbackFn;
            _dataObj.data.callbackFn = $p.id + idx;
        }
        else if (typeof _dataObj.data.callbackFn === "undefined") {
            _dataObj.data.callbackFn = "";
        }
        else if (typeof _dataObj.data.callbackFn === "string") {
            _dataObj.data.callbackFn = $p.id + _dataObj.data.callbackFn;
        }
        _trace("[_#o_p] [$p.id + idx] = [" + ($p.id + idx) + "]");
        _trace("[_#o_p] [_dataObj.data.callbackFn] = [" + (_dataObj.data.callbackFn) + "]");
    }

    var paramUrl = "";

    if ((opt.type !== "wframePopup") && (com.util.isEmpty(_dataObj.data) === false)) {
        paramUrl = "&" + _dataObj.name + "=" + WebSquare.text.BASE64Encode(com.str.serialize(_dataObj.data)) ;
        _trace("[_#o_p] paramUrl#0 = " + paramUrl);
    }
    _trace("[_#o_p] paramUrl#1 = " + paramUrl);

    var options = {
            id : opt.id,
            popupName : opt.popupName || "",
            type : opt.type || "wframePopup",
            width : width + "px" || "1600px",
            height : height + "px" || "900px",
            top : opt.top || top || "140px",
            left : opt.left || left || "500px",
            modal : (opt.modal == false) ? false : true,
            dataObject : _dataObj,
            alwaysOnTop : opt.alwaysOnTop || false,
            useModalStack : (opt.useModalStack == false) ? false : true,
            useATagBtn: false, // 수정
            resizable : (opt.resizable == false) ? false : true,
            useMaximize : opt.useMaximize || false,
            className :opt.className || "",
            scrollbars : true,
            disableCloseButton  : opt.disableCloseButton || false,
            //popupUrl : ".."+gcm.STG_CONTEXT_PATH+"/popup"
            accessibility : true, //추가
            useATagTitle : true //추가
        };

	if ( false===options.disableCloseButton ) {
		//(@2024-07-08) 팝업창 [X] 클릭시 처리하는 콜백함수로, 현재 팝업창의 콜백함수가 지정되어 있으면 해당 함수를 호출함.
		options["closeAction"] = function(id, info) {
			//com.win._closePopup(id, _dataObj.data.callbackFn, "{}");
			var cbFuncId = _dataObj.data.callbackFn; //콜백함수아이디
			var cbfunc = gcm.CB_FUNCTION_MANAGER["cbFuncSave"][cbFuncId];
			if (cbfunc) {
				try {
					delete gcm.CB_FUNCTION_MANAGER["cbFuncSave"][cbFuncId];
					cbfunc({}); //완전한 빈객체를 반환 //cbfunc(info); //(참고)info = {"isCloseButtonClick":true}
				}
				catch (e) {
					_error("[_#o_p] closeAction() ", e.message);
				}
			}
			return true;
		};
	}

    if ( ""==paramUrl ) {
        paramUrl = pgmUrl;
    }
    _trace("[_#o_p] options = " + JSON.stringify(options));

    if (options.type !== "wframePopup") {
        var __url = baseUrl + paramUrl;
        _trace("[_#o_p] url = " + __url);
        $p.openPopup(baseUrl + paramUrl, options);
    }
    else {
        var __url = gcm.CONTEXT_PATH + baseUrl + paramUrl;
        _trace("[_#o_p] popup path = " + __url);
        $p.openPopup(__url, options);
    }

};

/**
 * 팝업 초기화 처리
 *
 * @param   opts	옵션 객체
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.08.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.init_popup = function(opts) {
    var retvOpts = {
        recursive: true, //includePlugin: "trigger input selectbox radio checkbox"
        includePlugin: "anchor autocomplete checkbox checkcombobox grid input inputbox inputcalendar multiselect radio searchbox selectbox spinner trigger textarea wframe"
    };
    var compFrst = null;
    var compLast = null;
    var compArr = WebSquare.util.getChildren($p.getFrame(), retvOpts);

    for(let i=0; i<compArr.length; i++) {
        let plgnNm = compArr[i].options.pluginName;
        _debug("[#init_pp] " + plgnNm);
        if ( null!=compFrst ) { compLast = compArr[i]; }
        if ( null==compFrst ) { compFrst = compArr[i]; }
    }

    // 마지막 위치를 잡기 위해 사용하던 로직 이슈 발생으로 일단 제거처리
//    _debug("[#init_pp] ", (null==compFrst ? "팝업1번째 컴포넌트 NULL" : compFrst.id), "/", (null==compLast ? "팝업마지막 컴포넌트 NULL" : compLast.id));
//    if ( null!=compLast && null!=compFrst ) {
//        var postLastCompId = compFrst.id;
//        compLast.setNextTabID(postLastCompId);
//
//        postLastCompId = compFrst.id.split("_wframe_")[0] + '_close'; //WeqSquare 객체가 아님
//        _debug("[#init_pp] 팝업마지막 컴포넌트의 다음 포커스는 ", postLastCompId);
//        compLast.bind('blur', function() {
//        	document.querySelector("#" + postLastCompId).focus();
//        	event.preventDefault();
//        	event.stopImmediatePropagation();
//        });
//    }
};


/**
 * 팝업 탭인덱스 처리를 위한 로직
 *
 * @param   opts    옵션 객체
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.10.08.   우근석        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.init_popupTabIndex = function(opts) {

    psp.init_popup(opts);

//    console.log(`init_popupTabIndex ===========>  ${JSON.stringify(opts)}`);
//    console.log(`init_popupTabIndex ===========>  ${JSON.stringify($p.getFrame().id)}`);
//    var retvOpts = {
//        recursive: true, //includePlugin: "trigger input selectbox radio checkbox"
//        includePlugin: "anchor autocomplete checkbox checkcombobox grid input inputbox inputcalendar multiselect radio searchbox selectbox spinner trigger textarea wframe gridView grid row cell"
//    };
//    var compFrst = null;
//    var compLast = null;
//    //var prefix = $p.getFrame().id.split("_wframe")[0];
//    var prefix = $p.getFrame().id;
//    prefix = prefix.trim();
//    console.log(prefix + "    >>>>>>B    "+$("#"+prefix).attr("tabindex"));
//    if(prefix.endsWith("_wframe")) {
//        prefix = prefix.replace(/_wframe$/, "")
//    }
//
//    $("#"+prefix).attr("tabindex", 10);
//    console.log(prefix + "    >>>>>>A    "+$("#"+prefix).attr("tabindex"));
//
//    var first   = null;
//    var last    = null;
//    var eleMap = new Map();
//    var currentTarget = null;
//
//    // 클릭 시 다음 엘리먼트를 조회한다.
//    var fnGoNext = function(e) {
//        if(e.keyCode == '9') {
//            var eleArrs  =  Array.from(eleMap).map(([name, value]) => (name));
//            console.log(`fnGoNext===========> ST :: ${eleArrs} `);
//            var currId = $(e.target).attr("id");
//            var currIdx = eleArrs.findIndex(x => x == currId);
//            var prevIdx = -1;
//            var nextIdx = -1;
//            var lastIdx = eleArrs.length - 1;
//            var nextEleId = null;
//            console.log(`Current ID ::  ${currId}  || ${currIdx}`);
//            // 처음
//            if(currIdx == 0) {
//                prevIdx = lastIdx;
//                nextIdx = currIdx+1;
//            }
//            // 마지막
//            else if(currIdx == lastIdx) {
//                prevIdx = currIdx-1;
//                nextIdx = 0;
//            }
//            // 그외
//            else {
//                prevIdx = currIdx-1;
//                nextIdx = currIdx+1;
//            }
//
//            if(e.shiftKey) {
//                console.log('back');
//                nextEleId = eleArrs[prevIdx];
//            }
//            else {
//                console.log('next');
//                nextEleId = eleArrs[nextIdx];
//            }
//            console.log(`CURRID :: ${e.target.id}, NEXTID :: ${nextEleId}`);
//            currentTarget = nextEleId;
//            $("#"+nextEleId).focus();
//            e.preventDefault();
//            e.stopImmediatePropagation();
//        }
//    };
//
//    var fnParentId = function (ele, tagName) {
//        console.log(`fnParentId 1 =====> `+ ele +"   , "+tagName);
//        var $curr       = $(ele);
//        var $parent     = $curr.parent();
//        var tagName     = ((tagName != undefined && tagName !== "") ? "_"+tagName:"").toLowerCase();
//        var currTagNm   = $curr.prop("tagName").toLowerCase();
//        if($curr.attr("id") != undefined) {
//            return $curr.attr("id")+tagName;
//        }
//        else if($parent != undefined) {
//            return fnParentId($parent, currTagNm+tagName);
//        }
//        else {
//            return "";
//        }
//    }
//
//    var fnIsHidden = function($ele) {
//        return $ele.css("visibility") == "hidden" || $ele.css('display') == 'none';
//    }
//
//   var fnFindElement = function() {
//       eleMap  = new Map();
//       console.log(`find Element===========> ST :: ${eleMap} `);
//       var prevEle = null;
//       var nextEle = null;
//       $("#"+prefix).find("input,a,button,textarea,select").each((v, ele) => {
//           var $ele = $(ele);
//           var parentHide = $(ele).parentsUntil("#"+prefix).filter( (v, sele) =>  fnIsHidden($(sele))).length > 0;
//
//           // 아이디가 없는 경우 ID를 추가한다.
//           console.log("ST  ==> ELETYPE: "+$ele.prop("tagName"));
//           console.log("ST  ==> ID     : "+$(ele).attr("id"));
//           console.log("ST  ==> DISA   : "+($ele.attr("disabled") != undefined) +", READ : "+( $ele.attr("readonly") != undefined) +", DISP : "+ fnIsHidden($ele)+" ? "+!($ele.css("display") == "block" || $ele.css("display") == "inline-block") +", PANT : "+parentHide);
////           console.log("ST  ==> "+($ele.attr("disabled") != undefined || $ele.attr("readonly") != undefined || !($ele.css("display") == "block" || $ele.css("display") == "inline-block") || parentHide));
//           if(($ele.attr("disabled") != undefined || $ele.attr("readonly") != undefined || fnIsHidden($ele) || parentHide)) {
//               $ele.attr("tabindex", -1);
//           }
//           else {
//               console.log("ST  ==> TABIDX : "+$ele.attr("tabindex"));
//               if($ele.attr("id") == undefined) {
//                   console.log("udefined id =======> "+$ele);
//                   $ele.attr("id", fnParentId(ele));
//               }
//               console.log(ele);
//               if($(ele).attr("tabindex") != undefined) {
//                   $(ele).attr("tabindex", 10);
//               }
//               else {
//                   $(ele).attr("tabindex", 10);
//               }
//               console.log(`each v :: ${v}`);
////               $(ele).data("prev", "");
////               $(ele).data("next", "");
////               $("#"+prefix)
//               eleMap.set(ele.id, v);
//               $("#"+ele.id).on("keydown", fnGoNext);
//           }
//           console.log("ED  ==> "+$(ele).attr("tabindex"));
//       });
//       console.log(`find Element===========> ED :: ${JSON.stringify(eleMap)} `);
//       if(eleMap.size > 0) {
//           console.log(`=======================> ${eleMap.entries().next().value[0]}`);
//           setTimeout(() => {
//               if(currentTarget != undefined) {
//                   $("#"+currentTarget).focus();
//               }
//               else {
//                   $("#"+eleMap.entries().next().value[0]).focus();
//               }
//           }, 50);
//       }
//   };
//   fnFindElement();
//   if(eleMap.size > 0) {
//       setTimeout(() => {
////           $("#"+prefix+"_wframe").on('DOMNodeInserted', function(e) {
////               var tagnm = e.target.tagName;
////               console.log('DOMNodeInserted A:: '+ tagnm.toLowerCase());
////               if(["input", "a", "button", "textarea", "select"].find( v => v === tagnm.toLowerCase())) {
////                   console.log('DOMNodeInserted  :: '+ tagnm);
////                   var eleId = e.target.id;
////                   console.log('DOMNodeInserted find  :: '+ tagnm + " , " + eleId);
////                   if(!eleMap.has(eleId)) {
////                       fnFindElement();
////                   }
////               }
////           });
//           $("#"+prefix).on('DOMSubtreeModified', function(e) {
//               var tagnm = e.target.tagName;
//               console.log('DOMSubtreeModified A:: '+ tagnm);
//
//               var $ele = $(e.target);
//               if($ele.find("input,a,button,textarea,select").length > 0) {
//                   fnFindElement();
//               }
//
////               if(["input", "a", "button", "textarea", "select"].find( v => v === tagnm.toLowerCase())) {
////                   console.log('DOMSubtreeModified  :: '+ tagnm);
////                   var eleId = e.target.id;
////                   console.log('DOMSubtreeModified find  :: '+ tagnm + " , " + eleId);
////                   if(!eleMap.has(eleId)) {
////                       console.log('DOMSubtreeModified find  :: '+ e.target);
////                       fnFindElement();
////                   }
////               }
////               else if(["td", "div"].find( v => v === tagnm.toLowerCase())) {
////                   var $ele = $(e.target);
////                   if($ele.find("input,a,button,textarea,select,checkbox").length > 0) {
////                       fnFindElement();
////                   }
////               }
//           });
//           $("#"+eleMap.entries().next().value[0]).focus();
//       }, 50);
//   }
};


/**
 * <pre>
 * 브라우저 팝업을 오픈
 *
 * (사용예)
 * psp.openUrlPopup("PSPPOPP01", "주소정보조회" , {"initData1" : "123", "initData2" : "456"}, 1024, 600, "scwin.callBackAddrExec", false);
 *
 * @param popupId           오픈 팝업ID (예) PSPPOPP01
 * @param popupNm           오픈 팝업명
 * @param paramInfo         팝업에 넘겨줄 변수 정보
 * @param popupScrnWdth     팝업넓이
 * @param popupScrnHght     팝업높이
 * @param callbackFn        callBack함수명 (주의) 문자열만 허용
 * @param isModal           모달여부 [default: true]
 * @param popupScrnTopCodn  팝업상단위치
 * @param popupScrnLeftCodn 팝업좌측위치
 * </pre>
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  XXXX.XX.XX.   XXX         [NELS]최초 생성
 *  2025.05.27    이정의        [25A-PSP-0035] 반응형 웹 및 모바일 스타일 개선
 * ============= ============ ==========================
 */
psp.openBrowserPopup = function(popupId, popupNm, paramInfo, popupScrnWdth, popupScrnHght, callbackFn, isModal, popupScrnTopCodn, popupScrnLeftCodn ) {
    var baseUrl = $p.top().scwin.BPOP_CNTR; //팝업 컨테이너 //scutilo.getSCMain().$p.top().scwin.PSUB_CONTAINER;
    var opt = {};
    opt.id = popupId;
    opt.width = popupScrnWdth;
    opt.height = popupScrnHght;
    opt.type = "browserPopup"; //브라우저 팝업
    opt.modal = (isModal === false) ? false : true;
    opt.popupName = popupNm + " - 전자소송포털";
    opt.top = popupScrnTopCodn + "px";
    opt.left = popupScrnLeftCodn + "px";
    opt.isLinkOpen = "N";    //opener 가 linke 로 열린 경우 추가
    if ( window.location.pathname.indexOf("link.on")>0 ) {
    	opt.isLinkOpen = "Y";
    }

    var pgmUrl = psp.getXmlPathByPgmId(popupId); //
    var parentInfo = { // 호출하는 frameId, 팝업여부 추가
        parentFrameId: $p.getFrameId(),
        parentPopupId: window.$p.getPopupId(),
        //parentIsPopup: scutilo.isPopup(),
    };
    paramInfo = $.extend({}, parentInfo, paramInfo);

    var data = {"type": opt.type};
    $.extend(data, paramInfo);
    data.callbackFn = callbackFn;

    //dataobject에 추가할 데이터 셋팅
    var moveData = {
        originUrl : pgmUrl,
        title : opt.popupName,
        frame : "main",
        isLinkOpen : opt.isLinkOpen
    };
    $.extend(data, moveData);

    var _dataObj = {
        type : "json",
        data : data,
        name : "paramData"
    };
    var width = opt.width || 1200;
    var height = opt.height || 700;

    try {
        if (!opt.notMinSize) {
            if (window.screen.availHeight <= height) {
                height = window.screen.availHeight-10;
            }
        }
    } catch (ex) {
        console.error(ex);
    }

    var top  = Math.floor(((window.screen.availHeight- 50 - com.num.parseInt(height)))/ 2) + (window.screen.availTop|| 0) + "px";
    var left = Math.floor((window.screen.availWidth - com.num.parseInt(width)) / 2) + (window.screen.availLeft || 0 ) + "px";

    if (typeof _dataObj.data !== "undefined") {
        if (typeof _dataObj.data.callbackFn == "function") {
            var cbFuncIdx = ++gcm.CB_FUNCTION_MANAGER["cbFuncIdx"];
            var idx = "__close_callback_Func__" + new Date().getTime() + "_" + cbFuncIdx;
            gcm.CB_FUNCTION_MANAGER["cbFuncSave"][$p.id + idx] = _dataObj.data.callbackFn;
            _dataObj.data.callbackFn = $p.id + idx;
        } else if (typeof _dataObj.data.callbackFn === "undefined") {
            _dataObj.data.callbackFn = "";
        } else if (typeof _dataObj.data.callbackFn === "string") {
            _dataObj.data.callbackFn = $p.id + _dataObj.data.callbackFn;
        }
    }

    var paramUrl = "&" + _dataObj.name + "=" + WebSquare.text.BASE64Encode(com.str.serialize(_dataObj.data)) ;

    var options = {
        id : opt.id || 'Popup' + String(Math.random()),
        popupName : opt.popupName || "",
        type : opt.type || "browserPopup",
        width : width + "px" || "1600px",
        height : height + "px" || "900px",
        top : opt.top || top || "140px",
        left : opt.left || left || "500px",
        modal : (opt.modal == false) ? false : true,
        dataObject : _dataObj,
        alwaysOnTop : opt.alwaysOnTop || false,
        useModalStack : (opt.useModalStack == false) ? false : true,
        resizable : (opt.resizable == false) ? false : true,
        useMaximize : opt.useMaximize || false,
        className :opt.className || "",
        scrollbars : true,
        disableCloseButton  : opt.disableCloseButton || false
        //popupUrl : ".."+gcm.STG_CONTEXT_PATH+"/popup"
    };
    const beforePopupListLength = $p.getAllPopupWindowList().length;
    $p.openPopup(baseUrl + paramUrl, options);
    if (psp.env.isMobileApp()) {		// [25A-PSP-0035] 모바일인 경우 브라우저팝업 body에 psp_app 클래스 추가
    	const timer = setInterval(()=>{
    		if (beforePopupListLength < $p.getAllPopupWindowList().length) {
    			if ($p.getAllPopupWindowList()[0].document.body.classList.contains('body_popup')) {
    				$p.getAllPopupList().forEach((item, index) => {
    					item.popupWin.document.body.classList.add("psp_app");
    				})
    				clearInterval(timer);
    				console.log("팝업에 psp_app 클래스 추가완료(모바일)");
    			}
    		}
    	}, 50);
    }
};

/**
 * 현재 호출한 화면스코프가 레이어 팝업인치 판단
 *
 * @param  _p	현재 호출한 화면스코프 유틸리티 객체
 * @return 현재 호출한 화면스코프가 레이어 팝업이면 true
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.11.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isLayerPopup = function(_p) {
	return null==_p ? ($p.isPopup() && $p.isWFramePopup()) : (_p.isPopup() && _p.isWFramePopup());
};
psp.isBrowserPopup = function(_p) {
	let __p = _p || $p;
	return __p.isPopup() && ! __p.isWFramePopup() && __p.getPopupUrl().indexOf('PSPBPopCntr')>0; //'/psp/ui/pspcom/PSPBPopCntr.xml'
};
psp.isPopup = function(_p) {
	return psp.isLayerPopup(_p) || psp.isBrowserPopup(_p);
};

/**
 * 팝업화면을 닫는다(레이어팝업, 브라우저팝업)
 *
 * @param callbackFnStr  callBack함수명(문자열)
 * @param callbackParam  팝업응답객체(또는 문자열 가능)
 * @see 	commonScope.js#com.win._closePopup() [#7804~#7837]
 */
psp.close_popup = function(callbackFnStr, callbackParam) {
    _trace("[_#c.p] " + callbackParam);
    var popId  = com.win.getPopupId();
    var rtnStr = com.str.serialize(callbackParam);
    com.win._closePopup(popId, callbackFnStr, rtnStr); //com.win._closePopup(com.win.getPopupId(), callbackFnStr, com.str.serialize(callbackParam));
};


/**
 * 지정한 공통코드 데이트를 정의된( dlt_코드그룹 ) 데이터콜렉션(데이터리스트)로 생성한다. 있으면 해당 데이터리스트 객체를 반환한다.
 *
 * @param  intgGrpCd - 공통코드그룹 문자열(like, CORT_TYP_CD)
 * @return 데이터콜렉션(데이터리스트) 객체
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.get_code_datalist = function(intgGrpCd) {
    if ( scutilo.isEmpty(intgGrpCd) ) {
        _warn("[psp.js#get_code_datalist]","공통코드 =", intgGrpCd, "* 입력한 공통코드값이 없음!"); return null;
    }

    var dc = null
    try {
        var dataListId = "dlt_" + intgGrpCd;
        var scopeObj = $p.getComponentById("mf_pffooter");
//        console.log("[psp.js#get_code_datalist]", null==scopeObj ? "<mf_pffooter 빈객체>" : "<mf_pffooter 정상객체>", "공통코드 =", intgGrpCd, "dataListId =", dataListId);

        dc = scopeObj.scope.$p.getComponentById(dataListId); // dataCollection
        if (undefined!=dc && null!=dc && "datalist"===dc.getObjectType().toLowerCase()) {
//            console.log("[psp.js#get_code_datalist]", intgGrpCd, " 데이터리스트객체ID =", dc.getID(), "<마침>");
            return dc;
        }
        var colInfo = [];
            colInfo.push({id: "systmCd", "name": "시스템코드", dataType: "text"});
            colInfo.push({id: "intgCdOnrIdntId", "name": "통합코드주체식별ID", dataType: "text"});
            colInfo.push({id: "intgGrpCd", "name": "통합그룹코드", dataType: "text"});
            colInfo.push({id: "intgCd", "name": "intgCd", dataType: "text"});
            colInfo.push({id: "intgCdNm", "name": "intgCdNm", dataType: "text"});
            colInfo.push({id: "intgCdOnrDvsCd", "name": "통합코드주체구분코드", dataType: "number"});
            colInfo.push({id: "intgInscrtMtjrCdLstCtt", "name": "통합심급사물관할코드목록내용", dataType: "text"});
            //id="elpNtcMtrSrno" name="소송포털공지사항일련번호" dataType="text"
            //{"systmCd":"STG","intgCdOnrIdntId":"STG","intgGrpCd":"CORT_TYP_CD","intgCd":"10","intgCdNm":"대법원","intgCdOnrDvsCd":1,"intgInscrtMtjrCdLstCtt":null,"fstmIntgCdAddCtt":null,"scntmIntgCdAddCtt":null}

        /*Object.keys(columnInfo).forEach(function(key) {
            colInfo.push(columnInfo[key]);
        })*/

        var option = {
            "type": "dataList",
            "option": { "baseNode": "list", "repeatNode": "map" }
        }
        option.id = dataListId;
        option.columnInfo = colInfo;

        scopeObj.scope.$p.data.create(option);

        var intgCdLst = sccdo.getIntgCdLst(intgGrpCd);

        dc = scopeObj.scope.$p.getComponentById(dataListId);
        dc.setJSON(intgCdLst);

        var dcData = dc.getAllJSON();
        var dcSize = null==dcData ? -1 : dcData.length;
        _info("[psp.js#get_code_datalist]", scopeObj, "공통코드 =", intgGrpCd, "데이터사이즈 =", dcSize);
        _trace("[psp.js#get_code_datalist]", scopeObj, "공통코드 =", intgGrpCd, "데이터JSON--------\n", dcData, "\n-------------------------");
    }
    catch(e) {
        _debug("[psp.js#get_code_datalist]", "catched", e.message);
    }
    return dc;
};

/**
 * 전체메뉴목록을 조회한다. 조회된 목록을 로컬스토리지 'psp_allmenu'에 저장한다.
 *
 * @param  doforcely  무조건 조회하여 설정하려면 true
 * @return 전체메뉴목록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.31.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.get_allmenu_list = function(doforcely) {
	var allmenu = null;
	var allmenustr = null;

	if ( null==doforcely || true!=doforcely ) {
		allmenu = psp.ss.get(psp.LS_KEY_MENU, true);
		if ( null!=allmenu && 'object'== typeof allmenu ) {
			return allmenu;
		}
		//뭔가 오류가 있으면, 메뉴 조회후 반환
	}
	psp.ss.remove(psp.LS_KEY_MENU); //WebSquare.localStorage.removeItem("psp_allmenu");

    com.executeAjax({ //
        action: psp.CONTEXT_ROOT + "/pspmenu/allmenu.on",
        mode: "synchronous",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({'system':'psp'}),
        success: function(_data) {
            allmenu = _data.responseJSON.data.dlt_allmenu;
            psp.ss.set(psp.LS_KEY_MENU, allmenu); //allmenustr = JSON.stringify(allmenu); WebSquare.localStorage.setItem("psp_allmenu", allmenustr);
            _debug("[#get_allmenu_list] 전체 메뉴# :", allmenu.length);
        },
    });
    return allmenu;
};

/**
 * 현재 로그인된 사용자유형을 참조하여, 사용자유형별 메뉴 목록 조회.
 * 조회된 목록을 로컬스토리지 'psp_allmenu'에 저장
 *
 * @param  doforcely  무조건 조회하여 설정하려면 true
 * @return 사용자유형별 메뉴 목록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.06.30.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getUserMenu = function(doforcely) {
	var usermenu = null;
	if ( null==doforcely || true!=doforcely ) {
		usermenu = psp.ls.get(psp.LS_KEY_MENU, true); //(주의) 사용자메뉴지만, 저장키로는 'psp_allmenu' 사용
		if ( null!=usermenu && 'object'== typeof usermenu ) {
			_debug("[#g_u_m] [LS] 사용자 메뉴# :", usermenu.length);
			return usermenu;
		}
	}
	com.executeAjax({ //
		action: psp.CONTEXT_ROOT + "/pspmenu/selectMenuLstByUserTyp.on",
		mode: "synchronous",
		mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
		requestData: JSON.stringify({'system':'psp'}),
		success: function(_data) {
			usermenu = _data.responseJSON.data.dlt_menu;
			psp.ss.set(psp.LS_KEY_MENU, usermenu); //(주의)위참조
			_debug("[#g_u_m] 사용자 메뉴개수 :", usermenu.length);
		},
	});
	psp.getFavMenu('', doforcely);
	return usermenu;
};


/**
 * 현재 로그인한 사용자의 즐겨찾기 메뉴 조회
 *
 * @param   opts	옵션 객체
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.29.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getFavMenu = function(dvsCd, doforcely) {
	var favmenu = null;
	if ( null==doforcely || true!=doforcely ) {
		favmenu = psp.ss.get(psp.LS_KEY_MN_F, true); //'psp_favmenu'
		if ( null!=favmenu && 'object'== typeof favmenu ) {
			_debug("[#g_f_m] [LS] 즐겨찾기 메뉴# :", favmenu.length);
			return scutilo.isEmpty(dvsCd) ? favmenu : favmenu.filter( mn => dvsCd === mn.elpMenuDvsCd );
		}
	}
	com.executeAjax({ //
		action: psp.CONTEXT_ROOT + "/pspmenu/selectFavMenuList.on",
		mode: "synchronous",
		mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
		requestData: JSON.stringify({'elpMenuDvsCd':dvsCd}),
		success: function(R) {
			favmenu = R.responseJSON.data.dlt_favmenu;
			var reqData = JSON.parse(this.requestData);
			if ( "02" != reqData['elpMenuDvsCd'] ) { //시작메뉴를 조회한 경우가 아니면
				psp.ss.set(psp.LS_KEY_MN_F, favmenu);
			}
			_debug("[#g_f_m] 조회된 즐겨찾기 메뉴(size) :", favmenu.length);
		},
		error: function(R) {
			alert("즐겨찾기 메뉴\n\n" + JSON.stringify(R.responseJSON));
		}
	});
	return favmenu;
};


/**
 * 지정한 주프로그램ID 화면으로 이동처리함.
 *
 * @param  mPgmId      주프로그램ID
 * @param  queryParam  URL 쿼리스트링에 포함하여 전달할 정보(객체) (예) { s=주프로그램ID, debugger=디버그모드 켜기/끄기, 기타 }
 * @param  objParam    해당 주프로그램ID에 전달할 정보(객체) (참고) 이 정보는 sessionStorage에 임시 저장 (예) { 공지사항ID, ... 등 }
 * @param  keepCurrSsParam    현재 ss에 저장중인 파라미터 객체를 유지할지 여부 (true여야 유지)
 */
psp.go_url = function(mPgmId, queryParam, objParam, keepCurrSsParam) {
	//var curUrlParam = WebSquare.net.paramObj;
	var _url = {}
	if ( null!=queryParam ) {
		for (ky in queryParam) { //쿼리스트링으로 전달할 파라미터의 값이 문자열 'null', 'undefined' 이면 키 자체를 제거함.
			if (queryParam.hasOwnProperty(ky)) {
				let val = queryParam[ky];
				if ( "null"===val || "undefined"===val ) {
					delete queryParam[ky];
				}
			}
		}
		Object.assign(_url, queryParam); //디폴트 현재 쿼리스트링을 이동할 쿼리스트링에 추가
	}
	if ( ! scutilo.isEmpty(mPgmId) ) {
		_url["m"] = mPgmId;
	}

	var _param = {};
	if ( null!=keepCurrSsParam && true==keepCurrSsParam ) {
		var ssdata = psp.ss.get(psp.SS_PAGEPARAM, true); //JSON.parse(window.sessionStorage.getItem(psp.SS_PAGEPARAM));
		Object.assign(_param, ssdata); //현재 페이지로 전달되었던 param 객체를 유지
	}
	if ( null!=objParam ) {
		Object.assign(_param, objParam); //전달된 param 객체를 병합
	}
	psp.ss.set(psp.SS_PAGEPARAM, _param); //window.sessionStorage.setItem(psp.SS_PAGEPARAM, JSON.stringify(_param));

	var querystring = psputils.serialize(_url);

	if ( scutilo.isEmpty(querystring) ) {
		psp.ss.remove(psp.SS_PAGEPARAM); //홈으로 이동시 페이지파라미터 제거
	}
	var urlStr = "index.on" + (scutilo.isEmpty(querystring) ? "" : "?"+querystring)
	var urlOpt = {spa: false, "replaceHistory" : true, "shortURL" : false};
	//$p.url(urlStr, urlOpt);
	$p.url("index.on" + (scutilo.isEmpty(querystring) ? "" : "?"+querystring));
};


/**
 * 스크린ID(프로그램ID)로 로드된(로컬스토리지) 메뉴정보를 참조하여 해당 URL 경로로 이동
 * (참고) 메뉴에 링크된 중우 주프로그램(m)만 존재함.
 *
 * @param   paramMenuInfo	메뉴정보 객체
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.29.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.onMenuClick = function(paramMenuInfo) {
    var menuObj = null;
    var menuInfo = null;
    var menuInfoObj = null;

    // 중복로그인 체크 - 업무화면내에서 서비스 호출시 체크
    var dupLoginYn = psp.getSession("dupLoginYn");
    _debug("[@_sbm_defCallbackSubmission]", "<dupLoginYn>", dupLoginYn);
    if("Y"==dupLoginYn) {

    	scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0000, "다른 컴퓨터에서 같은 사용자가 로그인 하셨습니다.\n본 컴퓨터는 자동 로그아웃 됩니다."), function() {
    			psp.clearSesn(9); //중복로그인 Redis Key 제거 포함
    			psp.go_url();
    			return;
   		});
    	return;
    } //-------------------------------------------------


    try {
        menuObj = WebSquare.util.getComponentById(this.id); //this == menulink 객체 (ex) $("#mf_pfheader_"+"grp_mn1")[0];
        menuInfo = menuObj.getUserData("menuinfo");
        menuInfoObj = JSON.parse(menuInfo);
        _debug("[#o_m_c]", "<menu element clicked> <this.id>=", this.id);

    }
    catch(e) {
    	// this가 WS객체가 아니면
    	menuInfoObj = paramMenuInfo;
    	if ( null!=paramMenuInfo && 5 > Object.keys(paramMenuInfo).length ) {
    		menuInfoObj = psp.getMenuInfo( paramMenuInfo['pgmUrl'] );
    	}
        _trace("[#o_m_c]", "<menuInfo>", menuInfoObj);
    }

    var mPgmId = menuInfoObj["pgmUrl"];
    var mElpMenuSrno = menuInfoObj["elpMenuSrno"];
    _debug("[#o_m_c]", "<menu info> pgmUrl(m)", mPgmId, ", <info>", menuInfo); // window.location.href, window.location.search

    if ( scutilo.isEmpty(mPgmId) ) { //메뉴정보 없음
        var subCnt = menuInfoObj["subCnt"];
        if ( subCnt>0 ) {
            _debug("[#o_m_c] sub menu exists."); //이동할 메뉴에 프로그램ID(pgmUrl)이 매핑되지 않음 + 하위메뉴있음.
        }
        let child1stMenuList = psp.hierarchyFirstChildMenuList(menuInfoObj, false); //현재 메뉴의 하위중 1첫번째 자식들 목록
        let child1stMenuSize = null==child1stMenuList ? 0 : child1stMenuList.length;

        if ( 0==child1stMenuSize ) {
            var sMenuOpt = menuInfoObj["menuOpt"];
            if ( scutilo.isNotEmpty(sMenuOpt) ) { //연결된 화면이 없지만 내외부링크 정보가 있는 경우
                let menuOpt = JSON.parse(sMenuOpt);
                let linkUrl = menuOpt.url;
                let linkAct = menuOpt.action;
                _debug("[#o_m_c]", "<menuOpt>", menuOpt);
                if ( scutilo.isNotEmpty(linkAct) && linkAct === "location.href" ) {
                    location.href = linkUrl;
                }
                else { // (default)window.open
                    let winOpt = "width="+ window.innerWidth + ", height=" + window.innerHeight + ", directories=yes, location=yes, menubar=yes, scrollbars=yes, status=yes, resizable=yes, toolbar=yes"
                    window.open(linkUrl, "_blank", winOpt);
                }
                return;
            }
            if ( "1414" == mElpMenuSrno ) { //나홀로소송 상단메뉴 클릭시 나홀로소송도움말 GO
            	psp.go_url("PSPJ02M01", null);
            	return;
            }
            var msg = scutilo.getMsg(pspmsg.PSP.E_0032); //E_0032: "현재 선택한 메뉴는 프로그램과 연결되지 않았습니다.",
            scutilo.showMsg(scglblo.MSG.INFO, msg, function() {
                _trace("[#o_m_c]", "<오류메시지>", msg);
                return false;
            });
            return false;
        }
        _debug("[#o_m_c] sub menu selected : size =", child1stMenuSize, " // menu[] :", child1stMenuList);
        menuInfoObj = Object.assign({}, child1stMenuList[child1stMenuSize-1]);
        mPgmId = menuInfoObj["pgmUrl"];


    }


    //메뉴클릭시 현재 로그인타입을 참조하여 접근가능여부를 체크
    //var loginType = psp.getSmplSesn('loginType'); //$p.top().pfheader.scope.scwin.SMA_INFO.loginType : '';
    var loginType = psp.getSession('loginType'); //$p.top().pfheader.scope.scwin.SMA_INFO.loginType : '';
    var isAllowed = true;

    _debug("[#o_m_c]", "<elpMenuAthoTypCd>", menuInfoObj.elpMenuAthoTypCd);

    switch(menuInfoObj.elpMenuAthoTypCd) {
    case '2': isAllowed = scutilo.isNotEmpty(loginType) && 'G' <= loginType; break; //로그인타입에 관계없음(G 이상)
    case '3': isAllowed = scutilo.isNotEmpty(loginType) && 'O' <= loginType; break; //로그인타입이 인증서 로그인(P) 이상
    default:
    	break;
    }
    if ( false===isAllowed ) { //메뉴 접근 불허

    	var oSSMA = Object.assign({}, null);

    	if (scutilo.isEmpty(psp.getSession()) ) { //미로그인 상태

    	    oSSMA["statCode"] = "NEED_INTG_LGN";
    	    psp.open_popup("PSPMAMP01", "로그인 안내", oSSMA, 385, 255, function(rslt) {
    	        if ( null==rslt || scutilo.isEmpty(rslt.loginType) ) { //취소
    	            return false;
    	        }
    	        psp.go_url("PSP101M01", null);
    	        return false;
    	    });
        } else {

            //var msg = ('3'==menuInfoObj.elpMenuAthoTypCd ? '인증서 ':'') + scutilo.getMsg(pspmsg.PSP.E_0000, "로그인후 사용할 수 있습니다.");
            //scutilo.showMsg("로그인 안내", msg, function() {});
    	    oSSMA["statCode"] = "NEED_CERT_LGN";
    	    psp.open_popup("PSPMAMP01", "로그인 안내", oSSMA, 385, 255, function(rslt) {
    	        if ( null==rslt || scutilo.isEmpty(rslt.loginType) ) { //취소
    	            return false;
    	        }
    	        $p.top().pfheader.scope.scwin.certLgnWithSesn();
    	        return false;
    	    });
        }
        return false;
    }

    var qsParam = {}
    if ( "PSP101M01"==mPgmId.toUpperCase() ) { //(참고) 로그인화면으로 이동시, 현재 주/부프로그램 정보를 (n/t)로 전달하여, 로그인 성공후 되돌아옴
        qsParam["n"] = scutilo.isEmpty(WebSquare.net.paramObj["m"]) ? "" :  WebSquare.net.paramObj["m"];
        qsParam["t"] = scutilo.isEmpty(WebSquare.net.paramObj["s"]) ? "" :  WebSquare.net.paramObj["s"];
        if ( "null"===qsParam["t"] || "undefined"===qsParam["t"] ) {
            delete qsParam["t"];
        }
    }

    var sMnOpt = menuInfoObj["menuOpt"];
    var oMnOpt = null;
    try {
        oMnOpt = JSON.parse(sMnOpt);
        if ( oMnOpt["s"] ) {
            qsParam["s"] = oMnOpt["s"];
            Object.assign(menuInfoObj, oMnOpt);//나머지파라미터를 추가로 담아서 화면파라미터로 전달한다
        }
    }
    catch(e) {
        oMnOpt = {};
    }

    //팝업메뉴이면, 화면이동이 아닌 팝업으로 처리 @2023-09
    var isPopMenu = psputils.isPopupPgm(mPgmId);
    if ( true == isPopMenu ) {
        var popparam = {};
        if ( 'PSP006P01'==mPgmId ) { //관할법원찾기
            popparam = {
                "elctnLwstTaskTypCd":"", //소송유형코드
                "csNmCd":"", //사건명코드
                "openPage": "mainMenu" //오픈페이지유형
            }
            psp.openBrowserPopup(mPgmId, menuInfoObj["menuNm"], popparam, 1200, 700);
        }
        else {
            //현재(@2023-09) 이 경우는 없음. 추후 발생시 이 주석 제거
            psp.open_popup(mPgmId, menuInfoObj["menuNm"], menuInfoObj, 1200, 600);
        }
        return;
    } //endof 팝업메뉴

    // 나홀로소송 메뉴일 경우 알림메시지 팝업 ----------------------------
    var arrPgmId = new Array();
    arrPgmId = ["PSPH01M01","PSPH02M01","PSPH03M01","PSPH04M01","PSPH05M01","PSPH06M01","PSPH07M01","PSPH08M01","PSPH09M00","PSPH0BM00"];
    var isMatch = false;

	for(let i=0; i<arrPgmId.length; i++) {
		if ( -1 < mPgmId.indexOf(arrPgmId[i]) ) {
			isMatch = true;
		}
	}
	if (true==isMatch) {

    	var sMsg = "나홀로 소송은 종이서류 작성을 위한 단순 서비스 화면으로 전자제출 기능을 지원하지 않습니다. 해당 서류를 전자로 작성·제출하고자 하는 경우 [서류제출] 화면을 이용해 주시기 바랍니다.</br></br>나홀로 소송 서류작성을 계속하시겠습니까?";

		scutilo.showConfirm(scglblo.MSG.CONFIRM, sMsg, function(result) {
			if ( result.clickValue) {
				psp.go_url(mPgmId, qsParam, menuInfoObj, false); // false==기존 전달된 파라미터 유지안함
			}
			else {
				return;
			}
		});

	} else {
		psp.go_url(mPgmId, qsParam, menuInfoObj, false); // false==기존 전달된 파라미터 유지안함
	}
	//------------------------------------------------------------------


    //psp.go_url(mPgmId, qsParam, menuInfoObj, false); // false==기존 전달된 파라미터 유지안함
};


/**
 * 스크린ID(프로그램ID)로 로드된(로컬스토리지) 메뉴정보를 찾아서 반환
 *
 * @param   screenId	스크린ID(프로그램ID)
 * @return	조회된 메뉴정보
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.29.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getMenuInfo = function(screenId) {
	if ( scutilo.isEmpty(screenId) || "1"==screenId ) {
		return null;
	}
	_debug("[#g_m_i]", "<screenId>", screenId);
	_debug("[#g_m_i]", "<psp.LS_KEY_MENU>", psp.LS_KEY_MENU);

    var menulist = psp.ss.get(psp.LS_KEY_MENU, true); //JSON.parse(allmenustr);
    if ( null==menulist || $.isEmptyObject(menulist) ) {
        //menulist = scutilo.isEmpty(psp.session()) ? psp.get_allmenu_list(true) : psp.getUserMenu(true);  // 20240730 비회원 서류제출
        if(scutilo.isEmpty(psp.session()) || "NotUser" == psp.session()) {
        	_debug("[#g_m_i] null or NotUser");
        	menulist = psp.get_allmenu_list(true);
        } else {
        	_debug("[#g_m_i] User");
        	menulist = psp.getUserMenu(true);
        }

    }
    // (예) { "level":2,"elpMenuSrno":1701,"elpScrnId":61101,"uprElpMenuSrno":17,"menuNm":"공지사항", "pgmUrl":"PSP611M01", ... }
    var objMenuFound = null;
	var _list = [];

	menulist.forEach(function (mnInfo, index) {
		if ( screenId == mnInfo.pgmUrl || screenId == mnInfo.elpMenuSrno ) { //pgmUrl 또는 elpScrnId로도 검색
			_list.push(mnInfo); _trace("[#g_m_i] 메뉴 :", mnInfo);
		}
	});
	var _cnt  = null==_list ? 0 : _list.length;
	if ( 1>_cnt ) {
		_warn("[#g_m_i]", "조회된 메뉴 정보가 없습니다. <screenId>", screenId);
		return null;
	}
	objMenuFound = _list[_cnt-1]; //디폴트(맨마지막)

	var pgparam = psp.ss.get(psp.SS_PAGEPARAM, true);
	if ( null!=pgparam && pgparam.pgmUrl && pgparam.elpMenuSrno ) { //세션파라미터에 메뉴정보가 설정되어 있으면,
		_list.forEach(function (mnInfo, index) {
			if ( pgparam.elpMenuSrno == mnInfo.elpMenuSrno ) {
				objMenuFound = mnInfo;
			}
		});
	}
	return objMenuFound;
};

/**
 * 로드된(웹스토리지) 메뉴정보에서 지정한 메뉴포함한 상위 메뉴를 찾아서 배열로 반환
 *
 * (예) 3레벨 메뉴이면 [3레벨메뉴, 2레벨메뉴, 1레벨메뉴] 길이 3인 배열반환
 * (예) 2레벨 메뉴이면 [2레벨메뉴, 1레벨메뉴] 길이 2인 배열반환
 * (예) 1레벨 메뉴이면 [1레벨메뉴] 길이 1인 배열반환
 *
 * @param   mnInfo	메뉴정보
 * @return	상위 메뉴 목록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.29.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.hierarchyMenuList = function(mnInfo) {
	if ( null==mnInfo ) { return []; }
	var menus = [];
		menus.push(mnInfo);
	var uppers = psp.hierarchyMenuList( psp.getMenuInfo( mnInfo["uprElpMenuSrno"] ) );
	return menus.concat(uppers);
};

/**
 * 지정한 메뉴의 첫번쨰  자식메뉴 목록을 배열로 반환. (참고) hierarchyMenuList 역순
 * (예) '사건유형별 절차안내' 이면 [ [사건유형별 절차안내, ]공통안내, 전자소송안내, 전자소송의 개념 ]
 *
 * @param   mnInfo		메뉴정보
 * @param   selfInclude	해당 메뉴 포함 여부(디폴트 false)
 * @return	첫번째 메뉴 목록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.29.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.hierarchyFirstChildMenuList = function(mnInfo, selfInclude=false) {
	if ( null==mnInfo ) { return []; }
	var arrMenu  = [];
	var prevMnNo = 0;

	for(_m of psp.ss.get(psp.LS_KEY_MENU, true)) {
		if ( _m["level"]==mnInfo["level"] && _m["elpMenuSrno"]==mnInfo["elpMenuSrno"] ) {
			prevMnNo = _m["elpMenuSrno"];
			if ( true===selfInclude ) {
				arrMenu.push(_m);
			}
			continue;
		}
		if ( prevMnNo>0 && prevMnNo == _m["uprElpMenuSrno"] ) {
			prevMnNo = _m["elpMenuSrno"];
			arrMenu.push(_m);
			continue;
		}
		if ( prevMnNo>0 && _m["level"]==mnInfo["level"] ) {
			break;
		}
	}
	return arrMenu;
};

/**
 * 지정한 메뉴의 상위메뉴 목록을 배열로 반환. (참고) hierarchyMenuList 역순
 *
 * @param   mnInfo		메뉴정보
 * @return	상위메뉴 목록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.29.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.uppperMenuList = function(mnInfo) {
	if ( null==mnInfo ) { return []; }
	var menus = psp.hierarchyMenuList(mnInfo);
	if ( null==menus ) { return []; }
	menus.shift();
	return menus; //첫번째 메뉴==mnInfo 는 삭제, 즉, 상위 메뉴들만
};

/**
 * 지정한 메뉴의 자식 메뉴 목록을 배열로 반환
 *
 * @param   mnInfo	메뉴정보
 * @return	자식 메뉴 목록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.29.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.childMenuList = function(mnInfo, targetMenuList) {
	if ( null==mnInfo ) { return []; }
	var childlist = [];
	var started = false;
	var arr = null==targetMenuList || targetMenuList.length<1 ? psp.ss.get(psp.LS_KEY_MENU, true) : psputils.clone(targetMenuList); //(대상)메뉴목록
	_debug("[#c_m_l] 전체(대상)메뉴길이 :", arr.length);

	for(_m of arr) {
		if ( _m["level"]==mnInfo["level"] && _m["elpMenuSrno"]==mnInfo["elpMenuSrno"] ) {
			started = true;
			continue;
		}
		if ( _m["level"]==mnInfo["level"] && true === started ) {
			break;
		}
		if ( true === started ) {
			childlist.push(_m);
		}
	}
	_debug("[#c_m_l] 하위메뉴길이 :", childlist.length);
	return childlist;
};


psp._hideAllSubMenuArea = function() {
    var gnbMnmId = "grp_mnu_gnb";
    var gnbMnmObj = psp.componentById(gnbMnmId);

    var level1menuObjs = WebSquare.util.getChildren(gnbMnmObj);

    for(var i=0; i<level1menuObjs.length; i++) {
        let lvl1mnObj = level1menuObjs[i];
        lvl1mnObj.removeClass("active");
    }
};

/**
 * 전달된 메뉴정보가 모바일웹에서 제한된 메뉴인지를 판단하여 반환 (true에면 모바일웹에서 제한된 메뉴)
 * (참조메시지) C_0104: "모바일앱(App) 설치후 사용할 수 있는 메뉴(화면)입니다.\n앱(App) 설치를 진행하시겠습니까?"
 * @param	objMenuInfo		이동할 메뉴정보
 * @param	nextSubPgmId	이동할 상세 화면ID (예) PSPA0VM01
 * @return	모바일웹에서 제한된 메뉴이면 true
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getRestrictMenuMessageOnMobWeb = function(oMenuInf, nextSubPgmId) {
	var objMenuInfo = Object.assign({}, oMenuInf);
	if (null==objMenuInfo || ! objMenuInfo["elpMenuSrno"] || ! objMenuInfo["menuGrpDvsCd"] || ! objMenuInfo["menuNm"] ) {
		objMenuInfo = psp.ss.get(psp.LS_KEY_MN_C, true);
	}
	if (null==objMenuInfo) {
		return null; //scutilo.getMsg(pspmsg.PSP.W_0000, "전달된 메뉴정보가 없습니다.");
	}
	//{"rn":277,"level":3,"elpMenuSrno":160501,"elpScrnId":2101,"uprElpMenuSrno":1605,"menuNm":"이용약관","menuGrpDvsCd":"19","userYn":"Y","topYn":"N","leftYn":"Y","bgngYn":"N","elpMenuAthoTypCd":"1","elpMenuSortTurn":1,"menuOpt":null,"pgmUrl":"PSP021M01","pgmNm":"이용약관","subCnt":0}
	var menuSn = objMenuInfo["elpMenuSrno"];
	var grpDvs = objMenuInfo["menuGrpDvsCd"]; //메뉴그룹코드=대메뉴코드

	// 나홀로소송(12), 각종신청(13), 나의전자소송(15) 메뉴는 '모바일웹'에서 제한됨
	var isBlocked1Level = [ '12', '13', '15' ].includes(grpDvs);
	if ( true==isBlocked1Level ) {
		return scutilo.getMsg(pspmsg.PSP.W_0000, "모바일웹 환경에서 접속이 제한된 메뉴입니다.");
	}

	var mPid = psputils.urlparams("m"); //현재 페이지의 화면ID
	var sPid = psputils.urlparams("s") || nextSubPgmId; //현재 페이지의 상세화면ID 또는 이동할 상세화면ID
	if ( '11'==grpDvs ) {
		if ( scutilo.isNotEmpty(sPid) ) {
			return scutilo.getMsg(pspmsg.PSP.W_0000, "모바일웹 환경에서 서류 처리는 제한됩니다.\n\nPC에서 접속하거나 모바일앱을 설치한 후 이용하세요.");
		}
	}
	if ( '고객의소리'==objMenuInfo["menuNm"] ) {
		return scutilo.getMsg(pspmsg.PSP.W_0000, "모바일웹 환경에서 접속이 제한된 메뉴입니다. (VOC)");
	}
	return null;
};


/**
 * 컴포넌트 아이디로 컴포넌트를 구하여 반환
 * (참고) WebSquare.util.getComponentById("mf_pfwork_" + compIdInFrame) ==> componentById("ibx_elpUserId", "pfwork");
 *
 * @param	componentId		컴포넌트 아이디
 * @param	frameId			프레임 아이디(선택)
 * @return	모바일웹에서 제한된 메뉴이면 true
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.componentById = function(componentId, frameId) {
	var component = WebSquare.util.getComponentById(componentId); // $p.getComponentById(strId);
	if ( null!=component ) { return component; }

	var frmId = $p.getFrameId();
	var compId = null;

	if ( scutilo.isEmpty(frameId) ) {
		compId = frmId + "_" + componentId;
		component = WebSquare.util.getComponentById(compId);
		if ( null!=component ) { return component; }

		compId = "mf_pfwork_" + componentId;
		component = WebSquare.util.getComponentById(compId);
		if ( null!=component ) { return component; }

		compId = "mf_pfheader_" + componentId;
		component = WebSquare.util.getComponentById(compId);
		if ( null!=component ) { return component; }
	}
	else {
		component = WebSquare.util.getComponentById(frameId + "_" + componentId);
		if ( null!=component ) { return component; }

		frmId = frameId.replace("mf_", ""); // 프레임ID를 'pfwork' 또는 'mf_pfwork' 모두 동작하기위해 처리
		component = WebSquare.util.getComponentById("mf_" + frmId + "_" + componentId);
		if ( null!=component ) { return component; }

		//(예) wfm_csBas --> mf_pfwork_wfm_csBas
		component = WebSquare.util.getComponentById("mf_pfwork_" + frameId + "_" + componentId);
		if ( null!=component ) { return component; }

		frmId = $p.getFrameId();
		component = WebSquare.util.getComponentById(frmId + "_" + componentId);
	}

	/*
	if ( null==component ) {
		if ( scutilo.isEmpty(frameId) ) {
			component = WebSquare.util.getComponentById("mf_pfwork_" + componentId);

			if ( null==component ) {
				component = WebSquare.util.getComponentById("mf_pfheader_" + componentId);
			}
		}
		else { //명시적으로 프레임을 지정한 경우
			var frmid = frameId.replace("mf_", ""); // 프레임ID를 'pfwork' 또는 'mf_pfwork' 모두 동작하기위해 처리
			component = WebSquare.util.getComponentById("mf_" + frmid + "_" + componentId);

			if ( null==component && null!=frameId ) {
				frmid = frameId.replace("mf_pfwork_", ""); // 프레임ID를 'subframeid' 또는 'mf_pfwork_subframeid' 모두 동작하기위해 처리
				component = WebSquare.util.getComponentById("mf_pfwork_" + frmid + "_" + componentId);
			}
		}
	}*/
	return component;
	/*
	//WebSquare.util.getComponentById("mf_pfwork_ibx_elpUserId").getValue();
	// $p.getComponentById(param.data.objId);

	var framepath = scutilo.isEmpty(frameId) ? "mf_pfwork_" : "mf_" + frameId + "_";
	var elem = WebSquare.util.getComponentById("mf_pfwork_" + compIdInFrame);
	return elem;
	*/
};

/**
 * 플러그인명, 클래스명에 부합하는 컴포넌트 목록을 구하여 반환
 *
 * @param	pluginNames		플러그인명
 * @param	classNames		클래스명(배열)
 * @param	objFrame		프레임 지정(선택)
 * @return	컴포넌트 목록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.componentsBy = function(pluginNames, classNames, objFrame) {
	var opts = { recursive:true };
	if ( null!=pluginNames ) {
		opts["includePlugin"] = $.isArray(pluginNames) ? pluginNames.join(" ") : pluginNames;
	}

	var complist = WebSquare.util.getChildren(null==objFrame ? $p.top().pfwork : objFrame, opts); // {recursive:true, includePlugin : "textbox"}
	if (null==complist) { return complist; }

	var _comps = [];
	var clss = (null==classNames) ? null : ($.isArray(classNames) ? classNames : classNames.split(/[, ]/) );

	complist.forEach(function (comp, index) {
		if (null==clss || 1>clss.length) {
			_comps.push(comp);
			return true; //continue
		}
		var compClss = comp.getClass();
		var matched = true;

		for(let i=0; i<clss.length; i++) {
			if ( 0>compClss.indexOf(clss[i]) ) {
				matched = false;
				break;
			}
		}
		if (true==matched) { _comps.push(comp); }
	});
	return _comps;
};


/**
 * 지정한 컴포넌트 한개의 validation을 진행하고 성공시 null 반환
 * 오류가 발생시 해당 컴포넌트 참조하여 오류메시지르 반환
 *
 * 1) input, textarea 는 디폴트로 trim(), clearxss() 처리함 (노트) userData1 : trim, clearxss 처리하지 않을 경우 trim=false,xss=false
 * 2) inputcalendar 는 추가로 년도 범위 체크함(1900 ~ 2120)
 * 3) secret : 커스텀구현할 필요
 * 4) 컴포넌트의 validate항목을 다시 체크함(mandatory, minLength, maxLength, allowChar)
 * 5) 해당 컴포넌트 추가 validate : userData2 에 추가로 검증할 함수명 설정. 함수구현은 psputils.validPasswd(str) 참조
 *
 * @param	component		체크할 컴포넌트 또는 컴포넌트ID
 * @param	subFrameId		pfwork 프레임하위의 컴포넌트ID (디폴트) 'mf_pfwork' (예) wfm_tab1 또는 mf_pfwork_wfm_tab1 둘다 가능
 * @param	doFocely		무조건 체크여부 (디폴트) false (예)컴포넌트가 [readOnly, disabled] 상태이면, 디폴트로 체크하지 않음
 * @return	그룹내 모든 컴포넌트들이 정상이면 null, 오류이면 오류객체 { "errMsg":"오류메시지", "errObj":오류대상객체 }
 * @see		psp.validate(groupId, subFrameId)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.02.           [NELS]최초 생성
 *  2026.07.23.           [26A-PSP-0091] 각종 메시지 내용 및 안내문구 수정
 * ============= ============ ==========================
 */
psp.validone = function(component, subFrameId, doFocely) {
	var _errobj = { "errMsg":null, "errObj":null }; //검증시 오류가 있을 경우, [메시지, 대상객체]를 설정하여 반환

	var compObj = ( 'object' == typeof component ? component : psp.componentById(component, subFrameId));
	var tagName = compObj.options.pluginName.toLocaleLowerCase();

	if ( null==doFocely || false==doFocely ) {
		if ( true==compObj.getAttribute("disabled") || "true"==compObj.getAttribute("disabled") ||
			 true==compObj.getAttribute("readOnly") || "true"==compObj.getAttribute("readOnly") ) {
			_debug("[#valid1] skip validation : ID=", compObj.getID(), ", disabled=", compObj.getAttribute("disabled"), ", readOnly=", compObj.getAttribute("readOnly"));
			return null; //(예)컴포넌트가 [readOnly, disabled] 상태이면, 디폴트로 체크하지 않음
		}
	}

	var compValOrg = null;
	var compVal    = null;
	try {
		compValOrg = compObj.getValue();
		compVal    = compObj.getValue();
	}
	catch(e) {
		if ( "editor"==tagName ) {
			compValOrg = compObj.getHTML();
			compVal    = compObj.getHTML();
		}
	}

	try {
		compVal = compVal.trim();
	}
	catch(e) {
		_debug("[#valid1] [error]", e);
	}
	var compTitle  = null;
	try {
		compTitle  = compObj.getTitle();
		if ( scutilo.isEmpty(compTitle) ) {
			compTitle = compObj.options.title;
		}
	}
	catch(e) {
		compTitle = compObj.getID();
	}
	_trace("[#valid1] component 정보 :: tagName = ["+ tagName +"], title = ["+ compTitle + "], 값 앞뒤공백여부 = " + (compValOrg!=compVal));

	if ( "input"==tagName || "textarea"==tagName ) {
		var doTrim = true; //값을 trim할지 여부
		var doClearXss = true; //값에서 xss 처리할지 여부
		var userData1 = compObj.getUserData("userData1"); //trim=false,xss=false (디폴트)

		try {
			var txobj = psputils.toJsonCommaEqual(userData1);
			doTrim = "true"==txobj["trim"]; //scutilo.isEmpty( txobj["trim"] ) ? true : ("true"==txobj["trim"]);
			doClearXss = "true"==txobj["xss"];
			_trace("[#valid1] JSON.stringify(userData1) ::= " + JSON.stringify(txobj));
		}
		catch(e) {
			doTrim = true;
			doClearXss = true;
			_trace("[#valid1] userData1 옵션없음. 디폴트값 사용. ["+ userData1 +"] (원인)" + e);
		}

		compVal = compObj.getValue(); //다시 원본으로 작업
		if (null==compVal) {
			compVal = "";
		}
		if ( doTrim ) {
			compVal = compVal.trim();
		}
		if ( doClearXss ) {
			//
			compVal = compVal.replace(/</g, '&lt;');
			compVal = compVal.replace(/>/g, '&gt;');
		}
		compObj.setValue(compVal);
	}
	else if ( "editor"==tagName ) {
		//위 참조 //compVal = compObj.getHTML();
	}
	else if ( "inputcalendar"==tagName ) {
		if ( ! scutilo.isEmpty(compVal) ) {
			var dt = scdateo.getDateObj(compVal);
			var yr = dt.getFullYear();
			if ( yr<1900 || yr>2120 ) { //허용년도 = 1900~2120
				_errobj["errObj"] = compObj;
				_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1005, compTitle, yr); //W_1005: "[<%s>] 항목의 데이터로 허용되지 않는 범위(<%s>)입니다.",
				return e_errobj;
			}

			if ( /[eE]nd/.test(compObj.getID()) ) {
				// 예) ipx_endYmd 이면, ipx_bgngYmd 객체
				var bgngObj = psputils.getComponentBgngByEnd(compObj);
				var bgngVal = null==bgngObj ? null : bgngObj.getValue();

				if ( ! scutilo.isEmpty(bgngVal) ) {
					try {
						var ib_ymd = parseInt(bgngVal);
						var ie_ymd = parseInt(compVal);
						if ( ie_ymd<ib_ymd ) {
							_errobj["errObj"] = compObj;
							_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1008, compTitle, bgngObj.options.title); //W_1008: "[<%s>] 날짜는 [<%s>] 날짜보다 미래의 날짜를 선택하세요."
							return _errobj;
						}
					}
					catch(e) {
						_trace("[#valid1] 시작~종료일 체크 오류. ["+ bgngVal +"]~["+ compVal +"] (원인)" + e);
					}
				}
			}
		}
	}
	else if ( "secret"==tagName ) {
		if ( scutilo.isNotEmpty(compVal) ) { //비밀번호 객체 기본검증, 추가적으로 검증해야 함
			//비밀번호 객체 기본검증, 추가적으로 검증해야 함
			/*
			var substr = ""; //debugger
				if ( ""==substr && ( psputils.hasSpace(compVal) || psputils.hasTab(compVal) ) ) { substr = "(공백 문자 제외)"; }
				if ( ""==substr && ! psputils.hasLower(compVal) ) { substr = "(소문자 필요)"; }
				if ( ""==substr && ! psputils.hasUpper(compVal) ) { substr = "(대문자 필요)"; }
				if ( ""==substr && ! psputils.hasSpecial(compVal) ) { substr = "(특수문자 필요)"; }
				if ( ""!=substr ) {
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1006, compTitle, substr); //W_1006: "[<%s>] 항목의 데이터 형식을 확인후 입력하세요. <%s>",
					return _errobj;
				}
			*/
			//var errmsg = psputils.validPasswd(compVal); //debugger
			//@see below userData2
		}
	}

	var valcmdsize = 0;
	try {
		valcmdsize = compObj.validator.commandList.length;
	}
	catch(e) {
		valcmdsize = 0;
	}

	if ( 1 > valcmdsize ) {
		if ( "editor"==tagName ) {
			let isMandatory = false;
			if ( scutilo.isNotEmpty(compObj.options.mandatory) ) {
				isMandatory = eval(compObj.options.mandatory);
			}
			if ( true===isMandatory ) {
				let valWoBrNl = compVal.replace(/\<br\s*\/\>/g, '').replace(/\n/g, '').trim(); //개행만 있는 경우 체크
				if ( scutilo.isEmpty(valWoBrNl) ) {
					if ( scutilo.isEmpty(compTitle) ) {
						compTitle = "HTML 입력";
					}
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1001, ""+ compTitle +""); //W_1001:"[<%s>] 항목은 반드시 입력하세요.",
					return _errobj;
				}
			}
		}
		return null; //검증할 validation 옵션 없음
	}

	for(var valcmd of compObj.validator.commandList) {
		var valcmdtype = valcmd.getType();
		_trace("[#valid1] validator command type =", valcmdtype);

		if ( "mandatory"==valcmdtype ) {
			if ( true==valcmd["mandatory"] && scutilo.isEmpty(compVal) ) {
				_errobj["errObj"] = compObj;
				_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1001, ""+ compTitle +""); //W_1001:"[<%s>] 항목은 반드시 입력하세요.",
				return _errobj;
			}
		}
		else if ( "minLength"==valcmdtype ) {
			var minlen = valcmd["minLength"];
			if ( minlen>0 && minlen > compVal.length ) {
				_errobj["errObj"] = compObj;
				_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1002, ""+ compTitle +"", minlen); //W_1002: "[<%s>] 항목은 최소 <%s>자 이상 입력하세요.",
				return _errobj;
			}
		}
		else if ( "minByteLength"==valcmdtype ) {
			var minbytes  = valcmd["minByteLength"];
			var currbytes = psputils.getByteLength(compVal);
			if ( minbytes>0 && currbytes < minbytes ) {
				_errobj["errObj"] = compObj;
				var tmpMsg = scutilo.getMsg(pspmsg.PSP.W_1010, ""+ compTitle +"", minbytes, currbytes); //W_1010: "[<%s>] 항목은 최대 <%s> 바이트 이하 입력하세요. (참고) 현재  <%s> 바이트 입력됨.",
				_errobj["errMsg"] = tmpMsg.replace("항목은 최대", "항목은 최소").replace("이하로 입력하십시오", "이상 입력하십시오");
				return _errobj;
			}
		}
		else if ( "maxLength"==valcmdtype ) {
			var maxlen = valcmd["maxLength"];
			if ( maxlen>0 && maxlen < compVal.length ) {
				_errobj["errObj"] = compObj;
				_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1003, ""+ compTitle +"", maxlen); //W_1003: "[<%s>] 항목은 최대 <%s>자 이하 입력하세요.",
				return _errobj;
			}
		}
		else if ( "maxByteLength"==valcmdtype ) {
			var maxbytes  = valcmd["maxByteLength"]; // == valcmd.getValue()
			var currbytes = psputils.getByteLength(compVal);
			if ( maxbytes>0 && currbytes > maxbytes ) {
				_errobj["errObj"] = compObj;
				_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1010, ""+ compTitle +"", maxbytes, currbytes); //W_1010: "[<%s>] 항목은 최대 <%s> 바이트 이하 입력하세요. (참고) 현재  <%s> 바이트 입력됨.",
				return _errobj;
			}
		}
		else if ( "allowChar"==valcmdtype ) {
			var allowChar = valcmd["allowChar"]; // (ex) a-zA-Z0-9_.
			var regex = eval("/[" + allowChar + "]/");

			for(var x=0; x<compVal.length; x++) {
				if ( ! regex.test( compVal.charAt(x) ) ) {
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1004, ""+ compTitle +"", compVal.charAt(x)); //W_1004: "[<%s>] 항목의 데이터로 허용되지 않는 문자(<%s>)입니다.",
					return _errobj;
				}
			}
		}
		else if ( "user"==valcmdtype ) {
			if ( null != valcmd.userFunc ) {
				_error("[#valid1] [주의] valcmdtype==user, valcmd.userFunc not null!.");
			}
		}
		else {
			_trace("[#valid1] [주의] validator command type =", valcmdtype);
		}
	}

	var userData2 = compObj.getUserData("userData2"); //추가로 호출함 함수명을 userData2에 설정
	if (scutilo.isNotEmpty(userData2)) {
		try {
			var _func = null;
			if ( userData2.startsWith("scwin.") ) {
				_func = eval('compObj.getScope().scope.' + userData2); //eval('$p.top().pfwork.scope.' + userData2);
			}
			else  {
				_func = eval(userData2);
			}
			if (scutilo.isFunction(_func)) {
				let eMsg =  _func.call(null, compVal);
				if ( ! scutilo.isEmpty(eMsg) ) {
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = eMsg;
					return _errobj; //사용자 구현 함수에서 반환한 문자열이 오류 문자열임
				}
			}
			else {
				_error("[#valid1] [주의] userData2 ::= ", userData2, " (원인) 해당 함수를 참조할 수 없습니다! 다시 한번 확인하세요.");
			}
		}
		catch(e) {
			_error("[#valid1] [오류발생] userData2 ::=", userData2, " (원인)", e);
		}
	}
	return null; //검증 성공시 null을 반환
};

/**
 * 전달한 컴포넌트들의 validation을 진행하고 성공시 null 반환(@since 2023-05-02)
 * 오류가 발생시 해당 컴포넌트 참조하여 오류메시지르 반환
 *
 * @param	components		체크할 컴포넌트 또는 컴포넌트ID 배열
 * @param	subFrameId		pfwork 프레임하위의 컴포넌트ID (디폴트) 'mf_pfwork' (예) wfm_tab1 또는 mf_pfwork_wfm_tab1 둘다 가능
 * @param	doFocely		무조건 체크여부 (디폴트) false (예)컴포넌트가 [readOnly, disabled] 상태이면, 디폴트로 체크하지 않음
 * @return	그룹내 모든 컴포넌트들이 정상이면 null, 오류이면 오류객체 { "errMsg":"오류메시지", "errObj":오류대상객체 }
 * @see		validone(components, subFrameId, doFocely)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.12.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.validn = function(components, subFrameId, doFocely) {
	if ( null==components ) { return null; }

	var _errobj = { "errMsg":null, "errObj":null }; //검증시 오류가 있을 경우, [메시지, 대상객체]를 설정하여 반환

	if ( 'string' == typeof components ) {
		var arrCompId = components.split(",");

		for (var n=0; n<arrCompId.length; n++) {
			var compId = $.trim( arrCompId[n] );
			_errobj = psp.validone(compId, subFrameId, doFocely);
			if ( null!=_errobj ) {
				_info("[#validn] [검증] [오류반환] compId =", compId, "/ subFrameId :", subFrameId);
				return _errobj;
			}
		}
	}
	else if ( 'object' == typeof components && Array.isArray(components) ) {
		for (var i=0; i<components.length; i++) {
			_errobj = psp.validone(components[i], subFrameId, doFocely);
			if ( null!=_errobj ) {
				_info("[#validn] [검증] [오류반환] compId =", components[i]["id"], "/ subFrameId :", subFrameId);
				return _errobj;
			}
		}
	}
};

/**
 * 지정한 영역내의 값을 저당하는 모든 컴포넌트를 순회하면서, validate 조건에 부합하는지 체크함
 * 오류가 발생시 해당 컴포넌트 참조하여 오류메시지 표시후 false 반환
 *
 * 1) input, textarea 는 디폴트로 trim(), clearxss() 처리함 (노트) userData1 : trim, clearxss 처리하지 않을 경우 trim=false,xss=false
 * 2) inputcalendar 는 추가로 년도 범위 체크함(1900 ~ 2120)
 * 3) secret 기본적인 비밀번호 규칙 체크(길이, 대소문자, 특수문자)
 * 4) 컴포넌트의 validate항목을 다시 체크함(mandatory, minLength, maxLength, allowChar)
 * 5) 해당 컴포넌트 추가 validate : userData2 에 추가로 검증할 함수명 설정. 함수구현은 psputils.validPasswd(str) 참조
 *
 * @param	groupId		컴포넌트 검증할 그룹 컴포넌트의 ID문자열
 * @param	subFrameId	pfwork 프레임하위의 컴포넌트ID (예) wfm_tab1 또는 mf_pfwork_wfm_tab1 둘다 가능
 * @param	doFocely	(@2023-06-14추가) 무조건 체크여부 (디폴트) false (예)컴포넌트가 [readOnly, disabled] 상태이면, 디폴트로 체크하지 않음
 * @return	그룹내 모든 컴포넌트들이 정상이면 null, 오류이면 오류객체 { "errMsg":"오류메시지", "errObj":오류대상객체 }
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2022.09.08.           [NELS]최초 생성
 *  2026.07.23.           [26A-PSP-0091] 각종 메시지 내용 및 안내문구 수정
 * ============= ============ ==========================
 */
psp.validate = function(groupId, subFrameId, doFocely) {
	var _errobj = { "errMsg":null, "errObj":null }; //검증시 오류가 있을 경우, [메시지, 대상객체]를 설정하여 반환
	//var elements2check = ['input','secret','textarea','selectbox', 'multiselect', 'checkbox', 'radio', 'autocomplete', 'inputcalendar' ];

	var groupObject = psp.componentById(groupId, subFrameId);

	for(var i=0; i<groupObject.getAllChildren().length; i++) {
		var compObj = groupObject.getAllChildren()[i];
		var tagName = compObj.options.pluginName.toLocaleLowerCase();
		if ( ! psp.VALID_TAGS.includes(tagName) ) {
			_trace("[psp.validate] skip validation on tag :", tagName);
			continue;
		}
		if ( null==doFocely || false==doFocely ) { //(@2023-06-14추가) 무조건 체크여부
			if ( true==compObj.getAttribute("disabled") || "true"==compObj.getAttribute("disabled") ||
				 true==compObj.getAttribute("readOnly") || "true"==compObj.getAttribute("readOnly") ) {
				_debug("[#validate] skip validation : ID=", compObj.getID(), ", disabled=", compObj.getAttribute("disabled"), ", readOnly=", compObj.getAttribute("readOnly"));
				continue; //(예)컴포넌트가 [readOnly, disabled] 상태이면, 디폴트로 체크하지 않음
			}
		}

		var isHide = psputils.isHide(compObj);
		if ( true==isHide ) {
			_debug("[#validate] skip validation : ID=", compObj.getID(), ", isHide =", isHide, "");
			continue;
		}

		var compValOrg = null;
		var compVal    = null;
		try {
			compValOrg = compObj.getValue();
			compVal    = null==compValOrg ? "" : compObj.getValue();
		}
		catch(e) {
			if ( "editor"==tagName ) {
				compValOrg = compObj.getHTML();
				compVal    = compObj.getHTML();
			}
		}

		try {
			compVal = compVal.trim();
		}
		catch(e) {
			_debug("[#validate] [error]", e);
		}
		var compTitle  = null;
		try {
			compTitle  = compObj.getTitle();
			if ( scutilo.isEmpty(compTitle) ) {
				compTitle = compObj.options.title;
			}
		}
		catch(e) {
			compTitle = compObj.getID();
		}
		_trace("[#validate] component 정보 :: tagName = ["+ tagName +"], title = ["+ compTitle + "], 값 앞뒤공백여부 = " + (compValOrg!=compVal));

		if ( "input"==tagName || "textarea"==tagName ) {
			var doTrim = true; //값을 trim할지 여부
			var doClearXss = true; //값에서 xss 처리할지 여부
			var userData1 = compObj.getUserData("userData1"); //trim=false,xss=false (디폴트)

			try {
				var txobj = psputils.toJsonCommaEqual(userData1);
				doTrim = "true"==txobj["trim"]; //scutilo.isEmpty( txobj["trim"] ) ? true : ("true"==txobj["trim"]);
				doClearXss = "true"==txobj["xss"];
				_trace("[psp.validate] JSON.stringify(userData1) ::= " + JSON.stringify(txobj));
			}
			catch(e) {
				doTrim = true;
				doClearXss = true;
				_trace("[psp.validate] userData1 옵션없음. 디폴트값 사용. ["+ userData1 +"] (원인)" + e);
			}

			compVal = compObj.getValue(); //다시 원본으로 작업
			if (null==compVal) {
				compVal = "";
			}
			if ( doTrim ) {
				compVal = compVal.trim();
			}
			if ( doClearXss ) {
				//
				compVal = compVal.replace(/</g, '&lt;');
				compVal = compVal.replace(/>/g, '&gt;');
			}
			compObj.setValue(compVal);
		}
		else if ( "editor"==tagName ) {
			//위 참조 //compVal = compObj.getHTML();
		}
		else if ( "inputcalendar"==tagName ) {
			if ( ! scutilo.isEmpty(compVal) ) {
				var dt = scdateo.getDateObj(compVal);
				var yr = dt.getFullYear();
				if ( yr<1900 || yr>2120 ) { //허용년도 = 1900~2120
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1005, compTitle, yr); //W_1005: "[<%s>] 항목의 데이터로 허용되지 않는 범위(<%s>)입니다.",
					return _errobj;
				}

				if ( /[eE]nd/.test(compObj.getID()) ) {
					// 예) ipx_endYmd 이면, ipx_bgngYmd 객체
					var bgngObj = psputils.getComponentBgngByEnd(compObj);
					var bgngVal = null==bgngObj ? null : bgngObj.getValue();

					if ( ! scutilo.isEmpty(bgngVal) ) {
						try {
							var ib_ymd = parseInt(bgngVal);
							var ie_ymd = parseInt(compVal);
							if ( ie_ymd<ib_ymd ) {
								_errobj["errObj"] = compObj;
								_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1008, compTitle, bgngObj.options.title); //W_1008: "[<%s>] 날짜는 [<%s>] 날짜보다 미래의 날짜를 선택하세요."
								return _errobj;
							}
						}
						catch(e) {
							_trace("[#validate] 시작~종료일 체크 오류. ["+ bgngVal +"]~["+ compVal +"] (원인)" + e);
						}
					}
				}
			}
		}
		else if ( "secret"==tagName ) {
			if ( scutilo.isNotEmpty(compVal) ) { //비밀번호 객체 기본검증, 추가적으로 검증해야 함
				/*
				var substr = ""; //debugger
				if ( ""==substr && ( psputils.hasSpace(compVal) || psputils.hasTab(compVal) ) ) { substr = "(공백 문자 제외)"; }
				if ( ""==substr && ! psputils.hasLower(compVal) ) { substr = "(소문자 필요)"; }
				if ( ""==substr && ! psputils.hasUpper(compVal) ) { substr = "(대문자 필요)"; }
				if ( ""==substr && ! psputils.hasSpecial(compVal) ) { substr = "(특수문자 필요)"; }
				if ( ""!=substr ) {
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1006, compTitle, substr); //W_1006: "[<%s>] 항목의 데이터 형식을 확인후 입력하세요. <%s>",
					return _errobj;
				}
				*/
				//var errmsg = psputils.validPasswd(compVal); //debugger
				//@see below userData2
			}
		}

		var valcmdsize = 0;
		try {
			valcmdsize = compObj.validator.commandList.length;
		}
		catch(e) {
			valcmdsize = 0;
		}

		if ( 1 > valcmdsize ) {
			if ( "editor"==tagName ) {
				let isMandatory = false;
				if ( scutilo.isNotEmpty(compObj.options.mandatory) ) {
					isMandatory = eval(compObj.options.mandatory);
				}
				if ( true===isMandatory ) {
					let valWoBrNl = compVal.replace(/\<br\s*\/\>/g, '').replace(/\n/g, '').trim(); //개행만 있는 경우 체크
					if ( scutilo.isEmpty(valWoBrNl) ) {
						if ( scutilo.isEmpty(compTitle) ) {
							compTitle = "HTML 입력";
						}
						_errobj["errObj"] = compObj;
						_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1001, ""+ compTitle +""); //W_1001:"[<%s>] 항목은 반드시 입력하세요.",
						return _errobj;
					}
				}
			}
			continue;
		}

		for(var valcmd of compObj.validator.commandList) {
			var valcmdtype = valcmd.getType();
			_trace("[#validate] validator command type =", valcmdtype);

			if ( "mandatory"==valcmdtype ) {
				if ( true==valcmd["mandatory"] && scutilo.isEmpty(compVal) ) {
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1001, ""+ compTitle +""); //W_1001:"[<%s>] 항목은 반드시 입력하세요.",
					return _errobj;
				}
			}
			else if ( "minLength"==valcmdtype ) {
				var minlen = valcmd["minLength"];
				if ( minlen>0 && minlen > compVal.length ) {
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1002, ""+ compTitle +"", minlen); //W_1002: "[<%s>] 항목은 최소 <%s>자 이상 입력하세요.",
					return _errobj;
				}
			}
			else if ( "minByteLength"==valcmdtype ) {
				var minbytes  = valcmd["minByteLength"]; // == valcmd.getValue()
				var currbytes = psputils.getByteLength(compVal);
				if ( minbytes>0 && currbytes < minbytes ) {
					_errobj["errObj"] = compObj;
					var tmpMsg = scutilo.getMsg(pspmsg.PSP.W_1010, ""+ compTitle +"", minbytes, currbytes); //W_1010: "[<%s>] 항목은 최대 <%s> 바이트 이하 입력하세요. (참고) 현재  <%s> 바이트 입력됨.",
					_errobj["errMsg"] = tmpMsg.replace("항목은 최대", "항목은 최소").replace("이하로 입력하십시오", "이상 입력하십시오");
					return _errobj;
				}
			}
			else if ( "maxLength"==valcmdtype ) {
				var maxlen = valcmd["maxLength"];
				if ( maxlen>0 && maxlen < compVal.length ) {
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1003, ""+ compTitle +"", maxlen); //W_1003: "[<%s>] 항목은 최대 <%s>자 이하 입력하세요.",
					return _errobj;
				}
			}
			else if ( "maxByteLength"==valcmdtype ) {
				var maxbytes  = valcmd["maxByteLength"]; // == valcmd.getValue()
				var currbytes = psputils.getByteLength(compVal);
				if ( maxbytes>0 && currbytes > maxbytes ) {
					_errobj["errObj"] = compObj;
					_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1010, ""+ compTitle +"", maxbytes, currbytes); //W_1010: "[<%s>] 항목은 최대 <%s> 바이트 이하 입력하세요. (참고) 현재  <%s> 바이트 입력됨.",
					return _errobj;
				}
			}
			else if ( "allowChar"==valcmdtype ) {
				var allowChar = valcmd["allowChar"]; // (ex) a-zA-Z0-9_.
				var regex = eval("/[" + allowChar + "]/");

				for(var x=0; x<compVal.length; x++) {
					if ( ! regex.test( compVal.charAt(x) ) ) {
						_errobj["errObj"] = compObj;
						_errobj["errMsg"] = scutilo.getMsg(pspmsg.PSP.W_1004, ""+ compTitle +"", compVal.charAt(x)); //W_1004: "[<%s>] 항목의 데이터로 허용되지 않는 문자(<%s>)입니다.",
						return _errobj;
					}
				}

			}
			else if ( "user"==valcmdtype ) {
				if ( null != valcmd.userFunc ) {
					_error("[#validate] [주의] valcmdtype==user, valcmd.userFunc not null!.");
				}
			}
			else {
				_trace("[#validate] [주의] validator command type =", valcmdtype);
			}
		}

		var userData2 = compObj.getUserData("userData2"); //추가로 호출함 함수명을 userData2에 설정한다.
		if (scutilo.isNotEmpty(userData2)) {
			try {
				var _func = null;
				if ( userData2.startsWith("scwin.") ) {
					_func = eval('compObj.getScope().scope.' + userData2); // (ex) eval('$p.top().pfwork.scope.' + userData2);
				}
				else  {
					_func = eval(userData2);
				}
				if (scutilo.isFunction(_func)) {
					errMesg =  _func.call(null, compVal);

					if ( null!=errMesg ) {
						_errobj["errObj"] = compObj;
						_errobj["errMsg"] = errMesg; //사용자 구현 함수에서 반환한 문자열이 오류 문자열임
						return _errobj;
					}
				}
				else {
					_error("[#validate] [주의] userData2 ::= ", userData2, " (원인) 해당 함수를 참조할 수 없습니다! 다시 한번 확인하세요.");
				}
			}
			catch(e) {
				_error("[#validate] [오류발생] userData2 ::=", userData2, " (원인)", e);
			}
		}
	}
	return null; //검증 성공시 null을 반환
};

/**
 * 지정한 여러개의 영역(그룹) 전체를 순회하면서 validate 조건에 부합하는지 체크함
 * (참조) psp.validate
 *
 * @param	groupId		그룹 ID문자열(콤마로 그룹ID 분리) (예) "grp1,grp2,grp3"
 * @param	subFrameId	pfwork 프레임하위의 컴포넌트ID (예) wfm_tab1 또는 mf_pfwork_wfm_tab1 둘다 가능
 * @return	여러개의 영역(그룹)내 모든 컴포넌트들이 정상이면 null, 오류이면 오류객체 { "errMsg":"오류메시지", "errObj":오류대상객체 }
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2022.09.08.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.validates = function(groupIds, subFrameId) {
	if (null==groupIds || undefined==groupIds) {
		return false;
	}

	var arrGroupId = [];
	if ( "string" == typeof groupIds ) {
		arrGroupId = groupIds.split(",");
	}
	else if ( $.isArray(groupIds) ) {
		arrGroupId = groupIds;
	}
	else {
		return false;
	}

	var errInfo = null;

	for (var n=0; n<arrGroupId.length; n++) {
		var groupId  = arrGroupId[n];
		errInfo = psp.validate(groupId, subFrameId);
		if ( null!=errInfo ) {
			_info("[psp.validates] [검증] [오류반환] groupId =", groupId, "/ subFrameId :", subFrameId);
			return errInfo;
		}
	}
	return null;
};

/**
 * 오류가 발생한 경우, 오류메시지를 표시하며 결과(false)를 반환. 검증성공이면 true 반환
 *
 * @param	groupId		그룹 ID문자열(콤마로 그룹ID 분리) (예) "grp1,grp2,grp3"
 * @param	subFrameId	pfwork 프레임하위의 컴포넌트ID (예) wfm_tab1 또는 mf_pfwork_wfm_tab1 둘다 가능
 * @return	여러개의 영역(그룹)내 모든 컴포넌트들이 정상이면 null, 오류이면 오류객체 { "errMsg":"오류메시지", "errObj":오류대상객체 }
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2022.09.08.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.validate_wm = function(groupId, doFocely) {
	var errInfo = psp.validate(groupId, null, doFocely); //오류이면 오류객체 { "errMsg":"오류메시지", "errObj":오류대상객체 }

	if ( null==errInfo || scutilo.isEmpty(errInfo["errMsg"]) ) {
		return true
	}

	var errCompId = errInfo["errObj"].getID();
	var cbparam = { popupName: "알림",
					data: { "objId": errCompId, }
				}; //callback param

	com.win.alert(errInfo["errMsg"], //오류메시지
					function(param) {
						//var obj = $p.getComponentById(param.data.objId); //@see callbackParam
						var obj = psp.componentById(param.data.objId);
						obj.focus();
					},
					cbparam);
	return false; //검증 실패
};

/**
 * 컴포넌트의 validation 속성값을 지정함 (예) "mandatory" or "minLength" or "maxByteLength" or "allowChar" 등
 * (참고) "userData2"는 validation 속성이 아님, compObj.setUserData("userData2", null);
 *
 * @param	compObj		지정할 컴포넌트 객체
 * @param	strOptNm	validation 속성명 (예) "mandatory" or "minLength" or "maxByteLength" or "allowChar" 등
 * @param	optVal		validation 속성값 (예) true, 10, 200,
 * @return	값이 설정된 경우, 설정값을 그대로 반환. 설정되지 않으면 null을 반환
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.25.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.setValidOpt = function(compObj, strOptNm, optVal) {
	if ( null==compObj ) { return null; }
	if ( scutilo.isEmpty(strOptNm) ) { return null; }
	if ( "mandatory"==strOptNm.toLowerCase() ) {
		//(주의) compObj.setMandatory(false) 하게 되면, commandList 목록에서 아예 삭제되어 버림. 이 경우 방지하는 코드
		for(var objCmnd of compObj.validator.commandList) {
			var cmndType = objCmnd.getType();
			if ( "mandatory"==cmndType ) {
				objCmnd["mandatory"] = optVal;
				return optVal;
			}
		}
		//현재 컴포넌트에 'mandatory' 옵션이 없는 경우임
	}
	var optValSet = null;
	try {
		switch(strOptNm.toLowerCase()) {
		case "mandatory": compObj.setMandatory(optVal); optValSet = optVal; break; //이 경우는 'mandatory' 설정도 추가해야함.
		case "maxlength": compObj.setMaxLength(optVal); optValSet = optVal; break;
		case "minlength": compObj.setMinLength(optVal); optValSet = optVal; break;
		case "maxbytelength": compObj.setMaxByteLength(optVal); optValSet = optVal; break;
		case "minbytelength": compObj.setMinByteLength(optVal); optValSet = optVal; break;
		default: optValSet = null; break;
		}
	}
	catch(e) {
		optValSet = null;
		_error(`[#s.valid.opt] 옵션명 = '${strOptNm}', 오류 : ${e.message}`);
	}
	return optValSet;
};

/**
 * 컴포넌트의 validation 속성값 조회
 * (주의) 대소문자 가리지 않도록 함.
 *
 * @param	compObj		지정할 컴포넌트 객체
 * @param	strOptNm	조회할 검증 속성명 ( 'mandatory' | 'maxlength' | 'minlength' | 'maxByteLength' | 'minByteLength' )
 * @return	현재 검증 속성값. 없으면 null이 반환된
 * @see		psp.setValidOpts(compObj, validOpts)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.28.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getValidOptVal = function(compObj, strOptNm) {
	if ( null==compObj ) { return null; }
	if ( scutilo.isEmpty(strOptNm) ) { return null; }

	for(var objCmnd of compObj.validator.commandList) {
		var sCmndType = objCmnd.getType(); //"mandatory" or "minLength" ... 등

		if ( strOptNm.toLowerCase() == sCmndType.toLowerCase() ) {
			return objCmnd[sCmndType];
		}
	}
	_warn(`[#g.vld.opt.v] 검증 옵션('${strOptNm}') 없음!`);
	return null;
};

/**
 * 컴포넌트의 validation 속성값들은 조회하여 객체로 반환
 *
 * @param	compObj		지정할 컴포넌트 객체
 * @return	현재 검증 속성값 객체 (주의) validation 속성이 설정되지 않으면, 값이 null로 설정됨
 * @see		psp.getValidOptVal(compObj, strOptNm)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.28.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getValidOptVals = function(compObj) {
	if ( null==compObj ) { return null; }
	//(주의) validation 속성이 설정되지 않으면, 값이 null로 설정됨
	return {
		"mandatory": psp.getValidOptVal(compObj, "mandatory"),
		"maxlength": psp.getValidOptVal(compObj, "maxlength"),
		"minlength": psp.getValidOptVal(compObj, "minlength"),
		"maxByteLength": psp.getValidOptVal(compObj, "maxByteLength"),
		"minByteLength": psp.getValidOptVal(compObj, "minByteLength"),
		"userData2": compObj.getUserData("userData2"), //개발자가 추가로 지정했던 검증함수가 있으면 백업
	};
};

/**
 * 컴포넌트의 validation 속성값을 전체 제거함
 * (관련속성) ( 'mandatory', 'maxlength', 'minlength', 'maxByteLength', 'minByteLength', 'userData2' )
 * (참고) "userData2"의 값도 제거함
 *
 * @param	compObj		지정할 컴포넌트 객체
 * @return	제거된 validation 속성정보 및 userData2 속성
 * @see		psp.setValidOpts(compObj, validOpts)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.25.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.clearValidOpts = function(compObj) {
	if ( null==compObj ) { return null; }
	var currOpts = psp.getValidOptVals(compObj); //

	//젠장한 WS대소문자...API확인/사용시 주의
	if ( null != currOpts['mandatory'] ) { //( null!=currOpts["mandatory"] && false!=currOpts["mandatory"] )
		psp.setValidOpt(compObj, "mandatory", false);
	}
	if ( null != currOpts["maxlength"] && currOpts["maxlength"] > -1 ) { //( null!=currOpts["maxlength"] && currOpts["maxlength"]>-1 )
		psp.setValidOpt(compObj, "maxLength", "");
	}
	if ( null != currOpts["minlength"] && currOpts["minlength"] > -1 ) {
		psp.setValidOpt(compObj, "minLength", "");
	}
	if ( null != currOpts["maxByteLength"] && currOpts["maxByteLength"] > -1 ) {
		psp.setValidOpt(compObj, "maxByteLength", "");
	}
	if ( null != currOpts["minByteLength"] && currOpts["minByteLength"] > -1 ) {
		psp.setValidOpt(compObj, "minByteLength", "");
	}
	if ( null != currOpts["userData2"] ) {
		compObj.setUserData("userData2", null); //개발자가 추가로 지정했던 검증함수가 있으면 백업(반환되는 파라미터 저장후 복원)
	}
	return currOpts;
};

/**
 * 컴포넌트의 validation 속성값을 전체적으로 다시 설정함
 * (참고) "userData2"의 값도 있으면 설정
 *
 * @param	compObj		지정할 컴포넌트 객체
 * @param	validOpts	validation 속성 정보 전체
 * @see		psp.clearValidOpts(compObj)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.25.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.setValidOpts = function(compObj, validOpts) {
	if ( null==compObj || null==validOpts ) { return null; }

	if ( null!=validOpts["mandatory"] ) {
		psp.setValidOpt(compObj, "mandatory", validOpts["mandatory"]);
	}
	if ( null!=validOpts["maxlength"] && validOpts["maxlength"]>-1 ) {
		psp.setValidOpt(compObj, "maxLength", validOpts["maxlength"]);
	}
	if ( null!=validOpts["minlength"] && validOpts["minlength"]>-1 ) {
		psp.setValidOpt(compObj, "minLength", validOpts["minlength"]);
	}
	if ( null!=validOpts["maxByteLength"] && validOpts["minByteLength"]>-1 ) {
		psp.setValidOpt(compObj, "maxByteLength", validOpts["minByteLength"]);
	}
	if ( null!=validOpts["minByteLength"] && validOpts["minByteLength"]>-1 ) {
		psp.setValidOpt(compObj, "minByteLength", validOpts["minByteLength"]);
	}
	if ( scutilo.isNotEmpty(validOpts["userData2"]) ) {
		compObj.setUserData("userData2", validOpts["userData2"]);
	}
	return;
};

/**
 * 현재 세션이 유효한지 판단
 * 1. 로컬저장 세션 확인
 * 2. 필요시 서버 세션 확인
 * @param	withSvr		디폴트 서버세션도 확인(null 또는 true시)
 * @return	유효한 세션이면 true
 * @see		psp.getSession()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.08.11.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isValidSesn = function(withSvr) {
	var isVld = psp.ss.hasData(psp.LS_KEY_USER);
	if ( false==isVld ) {
		_debug("[#ivs] 세션 유효?", isVld);
		return isVld;
	}
	if ( null!=withSvr && false==withSvr ) { //디폴트 서버도 체크
		return isVld;
	}
	var k = "elpUserId"; //,loginType,elpUserTypCd,uprUserId
	var v = psp.getSession(k);
	isVld = ! scutilo.isEmpty(v);
	_debug(`[#ivs] (서버)세션 유효? '${isVld}', '${k}':'${v}'`);
	return isVld;
};

/**
 * 전달된 사용자정보를 클라이언트에 저장
 * 1. 로컬스토리지 이용
 * 2. 필요시 데이터 암호화 기능
 *
 * @param	objUserInfo	저장할 사용자정보(객체 또는 문자열)
 * @return	저장성공시 true
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.07.31.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp._setClntSesn = function(objUserInfo) {
	if ( null==objUserInfo ) {
		return false;
	}
	psp.ss.set(psp.LS_KEY_USER, objUserInfo);
	return true;
};
psp._getClntSesn = function(key) {
	var objUserInfo = psp.ss.get(psp.LS_KEY_USER, true);
	if ( null==objUserInfo ) {
		return null;
	}
	return scutilo.isEmpty(key) ? objUserInfo["elpUserId"] : objUserInfo[key];
};
psp._updtClntSesns = function(objNewUserInfo) {
	var objUserInfo = psp.ss.get(psp.LS_KEY_USER, true);
	if ( null==objUserInfo ) {
		return -2;
	}
	var keys = [];
	for (const [key, value] of Object.entries(objNewUserInfo)) {
		objUserInfo[key] = value; //키의 값을 갱신/또는/추가
//		console.log(`[#_updtClntSesns] '${key}' : '${value}'`);
		keys.push(key);
	}
	psp.ss.set(psp.LS_KEY_USER, objUserInfo);

    //[스토리지공유]동일 도메인의 다른 탭에 로그인 요청(2024-03-26)
    psp.ls.set("UPDATING_CREDENTIALS", psp.ss.get(psp.LS_KEY_USER, true));
    psp.ls.remove("UPDATING_CREDENTIALS");
    _info("[#_updtClntSesns][공유]UPDATING_CREDENTIALS 요청");

	return keys;
};
psp._updtClntSesn = function(key, value) {
	var objUserInfo = psp.ss.get(psp.LS_KEY_USER, true);
	if ( null==objUserInfo ) {
		return -2;
	}
	var result = objUserInfo.hasOwnProperty(key) ? 1 : 0;
	objUserInfo[key] = value; //키의 값을 갱신/또는/추가
//	console.log(`[#_updtClntSesn] '${key}' : '${value}' (반환값:1=키값갱신, 0=키값추가) = '${result}'`);
	psp.ss.set(psp.LS_KEY_USER, objUserInfo);

    //[스토리지공유]동일 도메인의 다른 탭에 로그인 요청(2024-03-26)
    psp.ls.set("UPDATING_CREDENTIALS", psp.ss.get(psp.LS_KEY_USER, true));
    psp.ls.remove("UPDATING_CREDENTIALS");
    _info("[#_updtClntSesn][공유]UPDATING_CREDENTIALS 요청");

	return result; //1=키값갱신, 0=키값추가
};


/**
 * 로그인후 저장된 세션 정보중 원하는 키에 해당하는 값을 반환. 키가 지정되지 않으면, 아이디를 반환
 * (노트) 원인코드가 1이하이면, 로그아웃이후로 전체메뉴 정보를 다시 조회함.
 *
 * @param	causeCode	무효화 원인코드 (0=로그아웃, 1=로그아웃처리오류, 2=세션조회후없음, ...)
 * @return	삭제된 사용자정보
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.14.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp._clearClntSesn = function(causeCode) {
	_debug("[#_c.c.s] 클라이언트 세션 무효화. causeCode =", causeCode);
	var ssInfo = null;
	try {
		ssInfo = psp.ss.get(psp.LS_KEY_USER, true);
		psp.ss.remove(psp.LS_KEY_USER); //psp_user
		psp.ss.remove(psp.LS_KEY_MN_F); //psp_favmenu
		WebSquare.cookie.delCookie("SCOTKN");

		//쿠키제거(2024-03-11) : LAT, TTL, TTI
		if (null!=causeCode && 2>causeCode) {
			_debug("[#_c.c.s] 메뉴 재조회");
			psp.get_allmenu_list(true);
		}
		//중복로그인 Redis Key제거(2024-05-23)
		if (null!=causeCode && 9==causeCode) {
			_debug("[#_c.c.s] 중복로그인 Redis Key제거");
			psp.delSessionUser();
		}

	}
	catch(e) {
		_error("[#_c.c.s]", e.message);
		ssInfo = null;
	}
	return ssInfo;
};


/**
 * 서버측 세션 정보중 모두 조회하여 반환. 콜백함수가 지정되면 async로 호출하고 해당 콜백함수를 호출
 *
 * @param	callback	조회후 호출할 콜백함수(파라미터 1개, json객체)
 * @return	콜백함수가 지정되지 않은 경우 sync로 호출되며 json객체 반환
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.09.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getSessionUser = function(callback) {
    var _mode = "synchronous";
    var ssUsr = null;
    //debugger
    if ( null!=callback && 'function'== typeof callback ) {
        _mode = "asynchronous";
    }
    var param = {
        "dma_ssreq" : {
            "n":psp.session('userRandNo'),
            "e":"true"
        }
    };

	//client 세션값 체크 추가
    if(!psp.ss.hasData(psp.LS_KEY_USER)) {
        psp._clearClntSesn();
        return null;
    }

    try {
        var url = psp.CONTEXT_ROOT + "/psp001/getSessionUser.on";
        com.executeAjax({
            action: url,
            mode: _mode,
            method: 'POST',
            mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
            requestData: JSON.stringify(param),
            success: function(_data) {
                ssUsr = _data.responseJSON.data.dma_ssresp;
                respCode = _data.responseJSON.data.respCode;
                _debug("[#g.s.u]", ssUsr);
                if ( "00"==respCode ) {
                    _debug("[#g.s.u] 조회결과--------------\n- elpUserId = ", ssUsr.elpUserId, "\n - userNm : " + ssUsr.userNm, "\n - loginType : " + ssUsr.loginType);

                }
                else {
                    _error("[#g.s.u] (오류)\n", _data.responseJSON.data);
                    alert(_data.responseJSON.data.respMesg);
                }
                if ( "asynchronous"===_mode ) {
                    callback.call(null, ssUsr);
                }
            },
        });
    }
    catch(e) {
        psp._clearClntSesn();
        ssUsr = null;
    }
    return ssUsr;
};



/**
 * 중복로그인 체크에 의한 이전 사용자의 세션값 삭제
 *
 * @param	callback	조회후 호출할 콜백함수(파라미터 1개, json객체)
 * @return	콜백함수가 지정되지 않은 경우 sync로 호출되며 json객체 반환
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.09.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.delSessionUser = function() {
    var _mode = "synchronous";

    var param = {
        "dma_ssreq" : {
            "n":psp.session('userRandNo'),
            "e":"true"
        }
    };


    try {
        var url = psp.CONTEXT_ROOT + "/psp001/delSessionUser.on";
        com.executeAjax({
            action: url,
            mode: _mode,
            method: 'POST',
            mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
            requestData: JSON.stringify(param),
            success: function(_data) {
                respCode = _data.responseJSON.data.respCode;
                if ( "00"==respCode ) {
                    _debug("[#g.s.u] 정상 삭제");

                }
                else {
                    _error("[#g.s.u] (오류)\n", _data.responseJSON.data);
                }
            },
        });
    }
	catch(e) {
		_error("[#_c.c.s]", e.message);
    }
    return null;
};


/**
 * 서버측 세션에서 지정한 키의 값을 조회하여 반환. 콜백함수가 지정되면 async로 호출하고 해당 콜백함수를 호출
 *
 * @param	key			조회할 키문자열 (예) "elpUserId", "elpUserId,loginType"
 * @param	callback	조회후 호출할 콜백함수(문자열 반환값으로 콤마 구분값)
 * @return	콜백함수가 지정되지 않은 경우 sync로 호출되며 (문자열 반환값으로 콤마 구분값) 반환
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.14.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getSession = function(key, callback) {
    var _mode = "synchronous";
    var val = null;

    if ( null!=callback && 'function'== typeof callback ) {
        _mode = "asynchronous";
    }

	//client 세션값 체크 추가
    if(!psp.ss.hasData(psp.LS_KEY_USER)) {
        psp._clearClntSesn(2);  //세션조회결과 없음
        if ( "asynchronous"===_mode ) {
        		callback.call(null, val);
        }
        return val;
    }

    var param = {
        "dma_ssreq" : {
            "n":psp.session('userRandNo'),
            "k":scutilo.encode(null==key||scutilo.isEmpty("key")?"elpUserId":key)
        }
    }
    try {
        var url = psp.CONTEXT_ROOT + "/psp001/session.on"; //getSession
        com.executeAjax({
            action: url,
            mode: _mode,
            method: 'POST',
            mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
            requestData: JSON.stringify(param),
            success: function(_data) {
                var _dma = _data.responseJSON.data.dma_ssresp;
                respCode = _data.responseJSON.data.dma_ssresp.respCode;
                //_debug("[#gs] (dma_ssresp)", _dma);
                if ( "00"==respCode ) {
                    var k = scutilo.decode( _dma["k"] );
                    val = scutilo.decode( _dma["v"] );
                    //_debug("[#gs] 조회결과 : k = [" + k + "], v = [" + val + "]");
                }
                else {
                    psp._clearClntSesn(2);  //세션조회결과 없음
                    _info("[#gs] (resp data)\n", _data.responseJSON.data);
                }
                if ( "asynchronous"===_mode ) {
                    callback.call(null, val);
                }
            },
        });
    }
    catch(e) {
        //psp._clearClntSesn();
        _error("[#gs] (e오류) ", e);
        val = null;
    }
    return val;
};

/**
 * 서버측 세션을 조회하지 않고, 현재 페이지 로드시 설정된 '간단한' 세션정보를 조회하여 반환
 *
 * @param	key		조회할 키문자열 (주의) 1개의 키만 허용
 * @return	키가 지정되면 해당 값(문자열), 키가 지정되지 않으면 '간단한' 세션정보(객체)로 반환. 없으면 null반환
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getSmplSesn = function(key) {
	var ssObj = null;
	try {
		//client 세션값 체크 추가
		if(!psp.ss.hasData(psp.LS_KEY_USER)) return null;

		if ( pdsv['shared'] && pdsv['shared']['ssi'] ) {
			ssObj = JSON.parse( decodeURIComponent ( atob( pdsv['shared']['ssi'] ) ) );
		}
	}
	catch(e) {
		ssObj = null; _error("[#g.s.s] (오류) ", e.message);
	}
	if (null==ssObj) { return null; }
	if (null==key || scutilo.isEmpty(key)) {
		return ssObj;
	}
	return ssObj[key];
};

/**
 * 쿠키에 SID가 존재하는지 확인
 *
 * 실제로 쿠키에 SID가 존재하는지는 확인하지 못함. (쿠키 httponly 속성으로 인해)
 * 따라서, 업무별로 구현한 세션 확인 함수를 통해 결과값을 리턴한다.
 *
 * @param
 * @return
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.12.13.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.hasSid = function() {
	// 일반 (인증서로그인, 아이디로그인, 임시사용자 등)
	try {
		if (scutilo.isNotEmpty(psp.session())) {
			return true;
		}
	} catch (e) {
		_error("psp.hasSid", "psp.session");
		_debug("psp.hasSid", "psp.session", e.stack);
	}

	// 관리자
	try {
		if (scutilo.isNotEmpty(pspadmin.session())) {
			return true;
		}
	} catch (e) {
		_error("psp.hasSid", "psp.session");
		_debug("psp.hasSid", "psp.session", e.stack);
	}


	// 재판조력자 커뮤니티
	try {
		if (scutilo.isNotEmpty(psp.getHlprSession())) {
			return true;
		}
	} catch (e) {
		_error("psp.hasSid", "psp.getHlprSession");
		_debug("psp.hasSid", "psp.getHlprSession", e.stack);
	}

	return false;
};

/**
 * 로그인후 저장된 세션 정보중 원하는 키에 해당하는 값을 반환. 키가 지정되지 않으면, 아이디를 반환
 *
 * @param	s	원복할 문자열 또는 개체
 * @return	원복된 문자열
 * @see		(asis) du.str.unclearXss
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.09.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.session = function(key) {
	return "scotkn"==key ? psp._getClntSesn('ssoToken') : psp._getClntSesn(key); //return "scotkn"==key ? WebSquare.cookie.getCookie("SCOTKN") : psp._getClntSesn(key);
};

/**
 * 로그인후 저장된 세션 정보중 원하는 키에 해당하는 값을 반환. 키가 지정되지 않으면, 아이디를 반환
 *
 * @param	causeCode	무효화 원인코드 (0=로그아웃, 1=로그아웃처리오류, 2=세션조회후없음, ...)
 * @return	삭제된 사용자정보
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.14.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.clearSesn = function(causeCode) {
	if ( null==causeCode ) { //세션삭제 원인코드가 없는 경우,
		var ssInfo = psp.ss.get(psp.LS_KEY_USER, true);
		if ( ssInfo && "00"==ssInfo.elpUserTypCd ) { //임시사용자 로그인상태일떄는 세션삭제처리 하지 않음.
			return;
		}
	}
	return psp._clearClntSesn(causeCode);
};


/**
 * 서버측 임시세션 정보를 조회하여 반환. 콜백함수가 지정되면 async로 호출하고 해당 콜백함수를 호출
 *
 * @param	callback	조회후 호출할 콜백함수(파라미터 1개, json객체)
 * @return	콜백함수가 지정되지 않은 경우 sync로 호출되며 json객체 반환
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.09.11.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getTmprSession = function(callback) {
    var _mode = "synchronous";
    var tmprUsr = null;
    if ( null!=callback && 'function'== typeof callback ) {
        _mode = "asynchronous";
    }
    try {
        var url = psp.CONTEXT_ROOT + "/pspsess/getTmprSession.on";
        com.executeAjax({
            action: url,
            mode: _mode,
            method: 'POST',
            mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
            requestData: JSON.stringify({}),
            success: function(_data) {
                tmprUsr = _data.responseJSON.data.dma_tmprUser;
                respCode = _data.responseJSON.data.respCode;
                _debug("[#g.tmpr.s]", tmprUsr);
                if ( "00"==respCode ) {
                    _debug("[#g.tmpr.s] 조회결과--------------\n- elpUserId = ", tmprUsr.elpUserId, "\n - userNm : " + tmprUsr.userNm, "\n - loginType : " + tmprUsr.loginType);
                }
                else {
                	_debug("[#g.tmpr.s] (조회결과)\n", _data.responseJSON.data);
                }
                if ( "asynchronous"===_mode ) {
                    callback.call(null, ssUsr);
                }
            },
        });
    }
    catch(e) {
        //psp._clearClntSesn();
        tmprUsr = null;
    }
    return tmprUsr;
};

psp.hasTmprSession = function() {
	var tmprUsr = psp.getTmprSession();
	return null==tmprUsr ? false : tmprUsr.hasTmprSession; // {"hasTmprSession":false,"canTmprSession":true,"respCode":"05","respMesg":"저장된 임시사용자세션 정보가 없습니다."}
};


/**
 * 조력자커뮤니티 로그인후 저장된 HLPR 세션 정보중 원하는 키에 해당하는 값을 반환. 키가 지정되지 않으면, 아이디를 반환
 *
 * @param	callback	조회후 호출할 콜백함수(파라미터 1개, json객체)
 * @return	콜백함수가 지정되지 않은 경우 sync로 호출되며 json객체 반환
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.25.   김기석        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getHlprSession = function(key) {

	var objUserInfo = JSON.parse(window.sessionStorage.getItem("psp_hlpruser"))

	if ( null==objUserInfo ) {
		return null;
	}
	// return scutilo.isEmpty(key) ? objUserInfo["hlprWrtUserId"] : objUserInfo[key]; // TODO 다음 커밋 시 반영
	return scutilo.isEmpty(key) ? objUserInfo["elpUserId"] : objUserInfo[key];
}


/**
 * 재판조력자 커뮤니티 세션 무효화
 *
 * @param	none
 * @return	respCode
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.25.   김기석        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.clearHlprSesn = function() {
	_debug("[#psp.clearHlprSesn] 재판조력자 커뮤니티 세션 무효화. ");
	try {
		window.sessionStorage.removeItem("psp_hlpruser");

		var param = null;
		var respCode = "";
        var url = psp.CONTEXT_ROOT + "/psp801/deleteHlprLogout.on";
        com.executeAjax({
            action: url,
            mode: "asynchronous",
            method: 'POST',
            mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
            requestData: JSON.stringify(param),
            success: function(_data) {
                respCode = _data.responseJSON.data.respCode;
                _debug("[#clearHlprSesn]", respCode);
                if ( "00"==respCode ) {
                    _debug("[#g.s.u] 조회결과 respCode = " + respCode );

                }
                else {
                    _error("[#g.s.u] (오류)\n", respCode);
                    alert(_data.responseJSON.data.respMesg);
                }
            },
        });

	}
	catch(e) {
		_error("[#psp.clearHlprSesn]", e.message);
		respCode = "99";
	}
	return respCode;
};




/**
 * 임시세션 정보가 없으면 초기 페이지로 이동
 *
 * @param
 * @return
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.09.25.   승형우       [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.checkTmprSession = function() {
	var tmprUsr = psp.getTmprSession();

	// 임시사용자 세션이 만료되면 초기 페이지로 이동
	if(!tmprUsr) {
		scutilo.showMsg(scglblo.MSG.INFO, scutilo.getMsg(pspmsg.PSP.I_0410), function(p){
			psp.go_url();
		}); //"세션이 종료되었습니다"
		return false;
	}
	return true;
}

/**
 * 세션이 아이디로그인 유형인지 확인
 *
 * 아이디로그인(G), 간편인증(인증서미포함)(M) 둘중 하나이면 true
 *
 * PspUser.java isIdLoginTypes 참고
 *
 * @param
 * @return {boolean} 아이디로그인 여부
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.01.08.   백인호       [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isIdLoginTypes = function() {
	try {
		let loginType = psp.session("loginType");
		if (["G", "M"].includes(loginType)) {
			return true;
		} else {
			return false;
		}
	} catch(e) {
		_error("psp.isIdLoginTypes");
		_debug("psp.isIdLoginTypes", e.stack);
		return false;
	}
}

/**
 * 세션이 인증서로그인 유형인지 확인
 *
 * 공동인증서로그인(P), 간편인증(인증서포함)(N), 금융인증서로그인(Q) 중 하나이면 true
 *
 * PspUser.java isCertLoginTypes 참고
 *
 * @param
 * @return {boolean} 인증서로그인 여부
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.01.08.   백인호       [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isCertLoginTypes = function() {
	try {
		let loginType = psp.session("loginType");
		if (["P", "N", "Q"].includes(loginType)) {
			return true;
		} else {
			return false;
		}
	} catch(e) {
		_error("psp.isCertLoginTypes");
		_debug("psp.isCertLoginTypes", e.stack);
		return false;
	}
}

/**
 * 현재 URL의 주프로그램 메뉴의 권한유형과 세션정보를 참조하여,
 * 접근가능한 메뉴(OK)인지, 로그인 필요, 인증서 로그인 필요 추가 권한이 필요한지 판단한다.
 *
 * @return	세션정보+권한결과정보 (예) [userNm,elpUserTypNm,loginType,elpUserId, elpMenuAthoTypCd, 코드(statCode), 메시지(statMesg)]
 * @see     psp.getSession(key, callback)
 * @see     pfheader#scwin.processCertLogin()
 * @see     PSPMAMP01.xml
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.07.01.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.verifySesnMenuAtho = function() {

	var oSSMA = Object.assign({}, psp.getSmplSesn());

	var mPid = psputils.urlparams("m");
	var sPid = psputils.urlparams("s");
	oSSMA["m"] = mPid;

	//0) Home
	if ( scutilo.isEmpty(mPid) || 'home'==mPid.toLowerCase() ) {
		oSSMA["statCode"] = "OK";
		oSSMA["statMesg"] = "전자소송포털 홈페이지";
		return oSSMA;
	}

	var menuInfo = psp.getMenuInfo(mPid);
	if ( null==menuInfo ) {
		oSSMA["statCode"] = "NEED_MN_ATHO";
		_debug("[#vsma] statCode :", oSSMA["statCode"]);
		psp.open_popup("PSPMAMP01", "메뉴권한 안내", oSSMA, 385, 255, function(rslt) {
			psp.go_url(); return;
		});
		return oSSMA;
	}

	var mnAthoTyp = menuInfo["elpMenuAthoTypCd"]; //1,2,3,4
	oSSMA["elpMenuAthoTypCd"] = mnAthoTyp;

	//1) 모두가능한 메뉴임. 세션체크 불필요
	if ( "1"===mnAthoTyp ) {
		oSSMA["statCode"] = "OK";
		oSSMA["statMesg"] = "모두 접근가능한 메뉴입니다.";
		return oSSMA;
	}

	var menuOpt = menuInfo["menuOpt"]; //메뉴옵션 (ex) '{"authHandler": true}'
	var needLgnTypNm = "3"===mnAthoTyp ? "인증서" : "4"===mnAthoTyp ? "아이디" : "";
	//var loginType = oSSMA["loginType"];
	var loginType = psp.getSession("loginType");
	var loginTypNm = "Q"==loginType ? "금융인증서" : "P"==loginType ? "인증서" : "N"==loginType ? "간편인증(인증)" : "M"==loginType ? "간편인증(미인증)" : "G"==loginType ? "아이디" : "(X)";

	var opts = {"n":mPid};
	if ( scutilo.isNotEmpty(sPid) ) {
		opts["t"] = sPid;
	}

	//2) 로그인필요 & 세션없음
	//if ( scutilo.isEmpty(loginType) || !psp.ss.hasData(psp.LS_KEY_USER) ) { //미로그인 상태
	if ( scutilo.isEmpty(loginType) || scutilo.isEmpty(psp.getSession()) ) { //미로그인 상태
		oSSMA["statCode"] = "NEED_INTG_LGN";
		_debug("[#vsma] statCode :", oSSMA["statCode"]);

		psp.open_popup("PSPMAMP01", "로그인 안내", oSSMA, 385, 255, function(rslt) {
			if ( null==rslt || scutilo.isEmpty(rslt.loginType) ) { //취소
				psp.go_url(); return;
			}
			psp.go_url("PSP101M01", opts);
		});
		return oSSMA;
	}

	oSSMA["elpUserId"] = psp.getSession();
	//oSSMA["dispUserTypNm"] = psp.getSession("elpUserTypNm"); // 함수 상단에서 정의한 dispUserTypNm 값 그대로 사용
	oSSMA["userNm"] = psp.getSession("userNm");

	//3) 인증서로그인이 필요 & 아이디로 로그인
	if ( "3"===mnAthoTyp && ("G"==loginType || "M"==loginType) ) {
		oSSMA["statCode"] = "NEED_CERT_LGN";
		_debug("[#vsma] statCode :", oSSMA["statCode"]);

		pdtv.shared["CERT_STATE"] = "NEED_CERT_LGN"; //PSP 임시공유변수(@see pspdefault.jsp)

		let isMenuAuthHandler = false;

		if ( scutilo.isNotEmpty(menuOpt) && true===JSON.parse(menuOpt).authHandler ) {
			isMenuAuthHandler = $p.top().pfwork.scope.scwin.dmfn_authHandler && 'function' == typeof $p.top().pfwork.scope.scwin.dmfn_authHandler;
		}

		if ( true===isMenuAuthHandler ) {
			try {
				oSSMA["statCode"] = "OK";
				oSSMA["statMesg"] = loginTypNm + " 로그인 되었습니다. (권한처리자 있음)";
				$p.top().pfwork.scope.scwin.dmfn_authHandler(oSSMA);
			}
			catch(e) {
				_error("[#vsma] pfw.scw..dmfn_authHandler error :", e.message);
				psp.go_url();
			}
		}
		else {
			psp.open_popup("PSPMAMP01", "인증서 안내", oSSMA, 385, 255, function(rslt) { //(rslt) {"loginType":"","cancel":true}
				if ( null==rslt || scutilo.isEmpty(rslt.loginType) ) {
					psp.go_url(); return;
				}
				if ( "P"==rslt.loginType ) {
					try {
						$p.top().pfheader.scope.scwin.certLgnWithSesn();
					}
					catch(e) {
						_error("[#vsma] pfh..certLgnWithSesn error :", e.message());
						psp.go_url();
					}
				}
				else if ( "M"==rslt.loginType ) {
					alert("행자부 간편인증 로그인 처리는 진행예정입니다.");
					psp.go_url();
				}
			});
			return oSSMA;
		}
	}

	//4) 인증서로그인
	oSSMA["statCode"] = "OK";
	oSSMA["statMesg"] = loginTypNm + " 로그인 되었습니다."; //loginType : N(간편인증+등록), P(공동인증서), Q(금융인증서)
	_debug("[#vsma] oSSMA elpUserTypNm :", oSSMA["dispUserTypNm"]);
	return oSSMA;
};

//로그인이 필요한 페이지에서 호출함.
psp.checkSession = function(showErrMsg, okSessCallback, noSessCallback) {
	alert("function deprecated!!!\n\n@2023-08-04(금) 가이드됨");
	return null;
}

/**
 * 세션값 [ ownAtho, ownAthoTxt ]를 기준으로 권한을 가지고 있으면 true 반환
 *
 * @param	athoCd	조회할 권한코드 (예) 10, 20, ..., 70
 * @return	해당 권한이 있으면 true
 * @see		psp.session("ownAtho")
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.14.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.hasAtho = function(athoCd) {
    var ownAtho = psp.session("ownAtho");
    if ( scutilo.isEmpty(athoCd) || scutilo.isEmpty(ownAtho) ) {
        _warn("[권한조회] Login First!");
        return false; //세션없음.
    }
    var _hasAtho = false;
    try {
        var blen = psputils.getByteLength( athoCd.trim() );

        if ( blen < 3 ) { //숫자 10, 20, ..., 50, 60, 70
            var athoval = null;
            try {
                var idx = athoCd.trim().charAt(0) - '1';
                _hasAtho = '1' == ownAtho.charAt(idx) ? true : false;
            }
            catch(e) {
                _hasAtho = false;
                _error("[권한조회 오류]", e.description, "(입력 코드)", athoCd.trim());
            }
        }
        else {
            var ownAthoTxt = psp.session("ownAthoTxt"); //"전자제출=1,송달확인=1,사건정보조회=1,전자납부=1,각종서명=1,당사자조회=0,형사사건조회=0"
            try {
                var idx = ownAthoTxt.indexOf( athoCd.trim() );
                if (idx>0) {
                    var x = ownAthoTxt.indexOf("=", idx) + 1;
                    var y = ownAthoTxt.indexOf(",", idx); if ( y < 0 ) { y = x+1; }
                    var chr = ownAthoTxt.substring(x, y);
                    _hasAtho = "1"==chr ? true : false;
                }
            }
            catch(e) {
                _hasAtho = false;
                _error("[권한조회 오류]", e.description, "(입력 코드)", athoCd.trim());
            }
        }
    }
    catch(e) {
        _hasAtho = false;
        _error("[권한조회 오류]", e.description, "(입력 코드)", athoCd.trim());
    }
    return _hasAtho;
};

/**
 * 인증서 로그인하기위해 이동
 *
 * @param	doCheckAlert			true 이면 메시지창 표시후 이동
 * @param	addParamObj.comp		함수 호출한 웹스퀘어 컴포넌트 (취소 시 focus할 컴포넌트)
 * @param	addParamObj.callback	인증서 로그인 성공 시 호출 할 콜백함수
 * @see		psp.toCertLoginForcely()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.14.   안종광        [NELS]최초 생성
 *  2024.08.12.   백인호        취소 시 focus 기능 추가
 * ============= ============ ==========================
 */
psp.toCertLogin = function(doCheckAlert, addParamObj) {
	let comp = null; // 화면에서 본 함수 호출한 웹스퀘어 컴포넌트
	let callback = null;
	if (addParamObj != null && typeof addParamObj === "object") {
		if (addParamObj["comp"] != null && typeof addParamObj["comp"] === "object") {
			comp = addParamObj["comp"];
		}
		if (addParamObj["callback"] != null && typeof addParamObj["callback"] === "function") {
			callback = addParamObj["callback"];
		}
	}

	var loginType = psp.session("loginType");

    if ( "P"== loginType) {
        _debug("[인증서로그인이동] 이미 인증서 로그인되어 있음");
        scutilo.showMsg(scglblo.MSG.INFO, scutilo.getMsg(pspmsg.PSP.I_0077));
        return; //이미 인증서 로그인됨
    }
    if ( null!=doCheckAlert && true==doCheckAlert ) {

    	var oSSMA = Object.assign({}, null);
	    oSSMA["statCode"] = "NEED_INTG_LGN";

    	if ( "G"==loginType ) {
    		oSSMA["statCode"] = "NEED_CERT_LGN";
    	}

	    psp.open_popup("PSPMAMP01", "로그인 안내", oSSMA, 385, 255, function(rslt) {
	        if ( null==rslt || scutilo.isEmpty(rslt.loginType) ) { //취소
	            return false;
	        }
	        if ( "G"==loginType ) {
	        	$p.top().pfheader.scope.scwin.certLgnWithSesn(callback);
	        } else {
	        	psp.go_url("PSP101M01", null);
	        }

	        return false;
	    });
    }
    else {
        psp.toCertLoginForcely();
    }
};

/**
 * 무조건 인증서 로그인하기위해 이동
 *
 * @see		psp.toCertLogin(doCheckAlert)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.02.14.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.toCertLoginForcely = function() {

    var loginmenu = psp.getMenuInfo("1999");
    var mPid = loginmenu["pgmUrl"];
    var qparam = { "lt":"P" }; //G=ID로그인, P=인증서로그인
    if ( scutilo.isNotEmpty(psputils.urlparams("m")) ) { qparam["n"] = psputils.urlparams("m"); } // 현재 m이 있으면, n으로 전달
    if ( scutilo.isNotEmpty(psputils.urlparams("s")) ) { qparam["t"] = psputils.urlparams("s"); } // 현재 s가 있으면, t으로 전달
    psp.go_url(mPid, qparam, {}, true);

};

/**
 * 인증서(AnySign) 창이 [취소]된 경우 처리
 *
 * @see		anySignOld4PCInterface.js#AnySign_cancelCallback()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.06.22.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.certCanceled = function(certPopName) { //('AnySign')
	var certState = null==pdtv ? null : pdtv.shared["CERT_STATE"]; //PSP 공유변수(@see pspdefault.jsp)
	_debug("[#certcncl] certPopName = ", certPopName, "(pdtv.shared.CERT_STATE)", certState);

	var mPid = psputils.urlparams("m");
	var sPid = psputils.urlparams("s");
	var callbackOk = false;

	try {
		$p.top().pfwork.scope.scwin.dmfn_certCanceled();
		callbackOk = true;
	}
	catch(e) {
		callbackOk = false;
		_warn("[#certcncl] pfwork..dmfn_certCanceled(X), ", e.message);
	}
	_debug("[#certcncl] pfwork..dmfn_certCanceled() ok?", callbackOk);

	if ( false==callbackOk && "NEED_CERT_LGN"==certState ) {
		_debug("[#certcncl] need to login with cert!");
		psp.go_url(); return;
	}
};

/**
 * 레이어 메시지창을 표시하고, 클릭한 결과(true)를 반환
 *
 * (사용법)
 * myFunction = async function() { // async 지정
 *     var msg  =
 *     var rslt = await showMsg(scglblo.MSG.INFO, msg, callback); // await 지정, 콜백함수는 지원하나 비추천
 *     //[확인] 클릭한 경우 처리
 * }
 *
 *
 * (주의1) 동기식으로 사용하기 위해서만 사용
 * (주의2) showMsg()을 사용하는 함수 async 지정, await psp.showMsg 지정
 * (주의3) 콜백함수 지원하지만 비추천 (이유) 콜백과 리턴후의 선후 관계는 보장하지 않음.
 *
 * @param	title	통합공통 메시지 상수 (예) scglblo.MSG.INFO, scglblo.MSG.ERROR
 * @param	message	표시할 메시지
 * @param	cbfn	콜백함수
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.21.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.showMsg = async function(title, message, cbfn) {
	var rslt = null;
	if ( cbfn && 'function'== typeof cbfn) {
		rslt = await psp._showMsg(title, message); //scutilo.showMsg(title, message);
		if (true===rslt) {
			cbfn.call(null, rslt);
		}
	}
	else {
		rslt = await psp._showMsg(title, message);
	}
	return rslt;
};

psp._showMsg = function(title, message) {
    return new Promise((resolve, reject )=>{
        scutilo.showMsg(title, message, (p) => { return resolve(true); });
    });
};

/**
 * 서류공통 서류 외 도움말 클릭 이벤트
 * 서류 외 화면에서 도움말 영역 콘텐츠 설정을 하지 않고 바로 도움말을 팝업시키는 공통함수
 *
 * @param	id      obj id
 * @param	e	    이벤트 객체
 * @param	title	메시지 박스 타이틀
 * @param	contents 표시할 도움말 배열(Array)
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.10.15.   주인철        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.showHelpMsg = function(id, obj, title, contents) {
    var popId = `SCHelpBox${(Math.random() * 16).toString().replace(".", "")}`;
    if(scutilo.isEmpty(title)){
    	title = "도움말";
    }
    com.win.openPopup("/psp/cm/scui/SCHelpBox.xml", {
        id: popId,
        popupName: title,
        width: 600,
        height: 400,
        className: "messagebox"
    }, {
        //        "message"       : psputils.unclearXss(ctt),
        "contents": contents,
        "id": popId,
        "callbackFn": function () {
            if (scutilo.isNotEmpty(id)) {
                $(`#${id}`).focus();
            }
        },
        "obj": obj
    });
}


/**
 * 레이어 메시지 확인창을 표시하고, 클릭한 결과(확인=true, 취소=false)를 반환
 *
 * (사용법)
 * myFunction = async function() { // async 지정
 *     var rslt = await psp.showConfirm(scglblo.MSG.INFO, msg); // await 지정, 콜백함수는 지원하지 않음
 *     if (true===rslt) {
 *         //[확인] 클릭한 경우 처리
 *     }
 *     else {
 *         //[취소] 클릭한 경우 처리
 *     }
 * }
 *
 *
 * (주의1) 동기식으로 사용하기 위해서만 사용
 * (주의2) psp.showConfirm()을 사용하는 함수 async 지정, await psp.showConfirm 지정
 * (주의3) 콜백함수 지원X (이유) 콜백과 리턴후의 선후 관계 복잡
 *
 * @param	title		메시지창의 제목
 * @param	message		메시지 문자열
 * @param	_notuse		미사용파라미터 (참고) scutilo.showConfirm 함수의 매개변수 맞추기위함
 * @param	opts		메시지창에 전달할 옵션 (@since 2023-12)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.21.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.showConfirm = async function(title, message, _notuse, opts) {
	let r = await psp._showConfirm(title, message, _notuse, opts);
	return r;
};

psp._showConfirm = function(title, message, _notuse, opts) {
	var options = Object.assign({}, {
		popupName: title,
		focusBtn: null==opts ? '' : (null==opts.focusBtn ? '' : opts.focusBtn)
	});
	options["data"] = opts; //전달된 옵션이 있다면 'data'에 담아서 전달함.
	return new Promise((resolve, reject )=>{
		com.win.confirm(message, (p) => {
			resolve(p.clickValue);
		}, options);
	});
};

// @see scutilo.showConfirm(t, m, f, opts)
// 위 AA공통함수는 opts를 제거해버려서, 데이터를 전달할 방법이 없음 ==> psp용으로 데이터 전달 필요 @since 2023-12
// opts (예) {"ylabel": "확인합니다", "nlabel": "취소합니다", "clabel": "확인!!!"};
psp.confirm = function(title, message, callback, opts) {
	var options = Object.assign({}, {
		popupName: title,
		focusBtn: null==opts ? '' : (null==opts.focusBtn ? '' : opts.focusBtn)
	});
	options["data"] = opts; //전달된 옵션이 있다면 'data'에 담아서 전달함.
	com.win.confirm(message, callback, options); //@see "/psp/cm/scui/SCMsgBox.xml"
};

/**
 * 전달된 스코프ID와 현재 프레임ID를 참조하여 scope 객체를 반환
 *
 * 1) 전달된 스코프ID 우선
 * 2) 위 1)없으면, 현재 프레임ID를 참조
 * 3) 위 2)없으면, 디폴트(mf_pfwork) 스코프 반환
 *
 * @param	sScopeId	참조할 스코프ID (예) "wfm_csBas" (or) "mf_pfwork_wfm_csBas" (or) "pfwork_wfm_csBas"
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.02.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getScope = function(sScopeId) {
	var scopeObj = null;
	var scopeId = psp.getScopeId(sScopeId);
	//#1. 전달된 스코프ID 우선
	try {
		scopeObj = $p.getComponentById(scopeId).scope;
	}
	catch(e) {
		scopeObj = null;
	}
	//#2. 위 1)없으면, 현재 프레임ID를 참조
	if ( null==scopeObj ) {
		try {
			scopeObj = $p.getFrame().scope;
		}
		catch(e) {
			scopeObj = null;
		}
	}
	//#3. 위 2)없으면, 디폴트(mf_pfwork) 스코프 반환
	if ( null==scopeObj ) {
		scopeObj = $p.getComponentById("mf_pfwork").scope;
	}
	return scopeObj;
};

psp.getScopeId = function(sScopeId) { // (예) "wfm_csBas" (or) "mf_pfwork_wfm_csBas" (or) "pfwork_wfm_csBas"
	var scopeId = null;
	//#1. 전달된 스코프ID 우선
	try {
		if ( scutilo.isNotEmpty(sScopeId) ) {
			if ( sScopeId.startsWith("pf") ) {
				scopeId = "mf_" + sScopeId;
			}
			else if ( sScopeId.startsWith("wfm") ) {
				scopeId = "mf_pfwork_" + sScopeId;
			}
			else {
				scopeId = sScopeId.trim();
			}
		}
	}
	catch(e) {
		scopeId = null;
	}
	//#2. 위 1)없으면, 현재 프레임ID를 참조
	if ( null==scopeId ) {
		try {
			scopeId = $p.getFrame().getID();
		}
		catch(e) {
			scopeId = null;
		}
	}
	//#3. 위 2)없으면, 디폴트(mf_pfwork) 스코프 반환
	if ( null==scopeId ) {
		scopeId = "mf_pfwork";
	}
	return scopeId;
};

/**
 * 지정한 키정보등으로 DataMap 객체를 생성하고 그 생성된 객체(자체)를 반환
 *
 * (데이터맵용 키정보)
 * [
 *     { "id":"column1", "name":"column1", "dataType":"text" },
 *     { "id":"column2", "name":"column2", "dataType":"text" }
 * ]
 *
 *
 * (참고1) DataMap ID가 없으면, "dma_" + [8자리생성문자] 로 정함
 * (참고2) 스코프ID가 없으면, "mf_pfwork"를 지정
 * (주의3)
 *
 * @param	arrKeyInfo	DataMap 객체의 키정보 배열 (예)
 * @param	sDataMapId	DataMap 객체의 ID문자열 (예) "dma_docmt"
 * @param	sScopeId	DataMap 객체의 스코프ID문자열 (예) "mf_pfwork"
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.createDma = function(arrKeyInfo, sDataMapId, sScopeId) {
	if (null==arrKeyInfo) {
		_error("[#createDma] NO key infos for DataMap!");
		return null;
	}
	if ( ! Array.isArray(arrKeyInfo) || 1>arrKeyInfo.length ) {
		_error("[#createDma] Key infos for DataMap is NOT array!");
		return null;
	}

	var dmaId = sDataMapId.trim();
	if ( scutilo.isEmpty(sDataMapId) ) {
		try {
			let uuids = crypto.randomUUID().split("-"); //(예) ['67a37baf', '232d', '4a41', '827b', '9b0a4dbed18a']
			dmaId = "dma_" + uuids[1] + "" + uuids[2]; // (예)  dma_232d4a41
		}
		catch(e) {
			dmaId = "dma_" + new Date().getTime().toString().substring(5); // (예)  dma_901777933 //'1682901777933'
		}
	}

	var option = {
		"id": dmaId,
		"type": "dataMap",
		"option":{
			"baseNode":"map"
		},
		"keyInfo": arrKeyInfo
	};

	var scopeObj = psp.getScope(sScopeId);
		scopeObj.$p.data.create(option); //$p.data.create(option);

	var dmaObj = scopeObj.$p.getComponentById(dmaId);
	_debug("[#createDma] DataMap created. ID = ", dmaObj.getID());

	return dmaObj;
};

/**
 * 지정한 키정보등으로 DataList 객체를 생성하고 그 생성된 생성된 객체(자체)를 반환
 *
 * (DataList용 키정보)
 * [
 *     { "id":"column1", "name":"column1", "dataType":"text" },
 *     { "id":"column2", "name":"column2", "dataType":"text" }
 * ]
 *
 *
 * (참고1) DataList ID가 없으면, "dlt_" + [8자리생성문자] 로 정함
 * (참고2) 스코프ID가 없으면, "mf_pfwork"를 지정
 * (주의3)
 *
 * @param	arrColInfo	DataList 객체의 칼럼정보 배열 (예)
 * @param	sDataListId	DataList 객체의 ID문자열 (예) "dma_docmt"
 * @param	sScopeId	DataList 객체의 스코프ID문자열 (예) "mf_pfwork"
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.createDlt = function(arrColInfo, sDataListId, sScopeId) {
	if (null==arrColInfo) {
		_error("[#createDlt] NO column infos for DataList!");
		return null;
	}
	if ( ! Array.isArray(arrColInfo) || 1>arrColInfo.length ) {
		_error("[#createDlt] column infos for DataList is NOT array!");
		return null;
	}

	var dltId = sDataListId.trim();
	if ( scutilo.isEmpty(sDataListId) ) {
		try {
			let uuids = crypto.randomUUID().split("-"); //(예) ['67a37baf', '232d', '4a41', '827b', '9b0a4dbed18a']
			dltId = "dlt_" + uuids[1] + "" + uuids[2]; // (예)  dlt_232d4a41
		}
		catch(e) {
			dltId = "dlt_" + new Date().getTime().toString().substring(4); // (예)  dlt_901777933 //'1682901777933'
		}
	}

	var option = {
		"id": dltId,
		"type": "dataList",
		"option": { "baseNode": "list", "repeatNode": "map" },
		"columnInfo": arrColInfo
	};

	var scopeObj = psp.getScope(sScopeId);
	/*try {
		scopeObj = scutilo.isString(sScopeId) ? $p.getComponentById(sScopeId) : sScopeId;
	}
	catch(e) {
		scopeObj = $p.getComponentById("mf_pfwork");
	}*/

	scopeObj.$p.data.create(option); //$p.data.create(option);

	var dltObj = scopeObj.$p.getComponentById(dltId);
	_debug("[#createDlt] DataList created. ID = ", dltObj.getID());

	return dltObj;
};


/**
 * Submission 객체를 동적으로 생성한다.
 *
 * (디폴트1) encoding  = "utf-8"
 * (디폴트2) mediatype = "application/json"
 * (디폴트3) mode      = "asynchronous"
 *
 * @param objOpt 서브미션 옵션설정(객체) (옵션사항이며, 지정하지 않으면, 디폴트값으로 설정됨)
 *               {
 *                          "mediatype" : "", //미디어타입지정 (디폴트) "application/json"
 *                          "mode"      : "", //서버와의 통신 방식. (디폴트) "asynchronous" (or) "synchronous"
 *                          "method"    : "", //HTTP메소드.  (디폴트) "post" (or) "get" (or) ...
 *                          "instance"  : "", //instance 지정. (디폴트) "none"
 *                          "processMsg": "", //메시지 문자열 지정. (디폴트) ""(없음)
 *                          "errorHandler" : "", //에러처리 핸들러 함수 지정, (디폴트) 없음
 *                          "submitHandler": "", //submit 핸들러 함수 지정, (디폴트) 없음
 *               }
 * @param sbmId     submission 객체의 ID
 * @param sRef      서버로 보낼(request) DataCollection의 조건 표현식.(조건에 때라 표현식이 복잡하다) 또는 Instance Data의 XPath.
 * @param sTarget   서버로 응답(response) 받은 데이터가 위치 할 DataCollection의 조건 표현식. 또는 Instance Data의 XPath.
 * @param sAction   통신 할 서버 측 URI (예) "/psp/pspLawDocMain/selectDocmtBas.on"
 * @param sScopeId  스코프ID문자열 (예) "mf_pfwork"
 * @param doneHndlr {script type="javascript" ev:event="xforms-submit-done"} 에 대응하는 함수
 *
 * @see   com.createSubmission(options)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.createSbm = function(objOpt, sSbmId, sRef, sTarget, sAction, sScopeId, doneHndlr) {
	var option = Object.assign({}, objOpt);
	var scopeId = psp.getScope(sScopeId); //null==sScopeId ? "mf_pfwork" : (scutilo.isString(sScopeId) ? sScopeId : sScopeId.id);

	if ( scutilo.isNotEmpty(sSbmId)  ) { option["id"]      = sSbmId; }
	if ( scutilo.isNotEmpty(sRef)    ) { option["ref"]     = sRef; }
	if ( scutilo.isNotEmpty(sTarget) ) { option["target"]  = sTarget; }
	if ( scutilo.isNotEmpty(sAction) ) { option["action"]  = sAction; }
	if ( scutilo.isNotEmpty(sScopeId)) { option["scopeId"] = scopeId; } //실제 submission에는 사용하지 않지만 저장해둠

	if ( scutilo.isEmpty(option["mode"])      ) { option["mode"]      = gcm.DEFAULT_OPTIONS_MODE;      }    // "asynchronous"
	if ( scutilo.isEmpty(option["mediatype"]) ) { option["mediatype"] = gcm.DEFAULT_OPTIONS_MEDIATYPE; }    // "application/json"
	if ( scutilo.isEmpty(option["method"])    ) { option["method"]    = "post"; }    //
	if ( scutilo.isEmpty(option["encoding"])  ) { option["encoding"]  = "UTF-8"; }   //
	if ( scutilo.isEmpty(option["instance"])  ) { option["instance"]  = "none"; }   //

	if ( null!=doneHndlr ) {
		var submitDoneHandler = (typeof doneHndlr === "function") ? doneHndlr
								: ((typeof doneHndlr === "string") ? doneHndlr : ""); //$p.id +
		option["submitDoneHandler"] = submitDoneHandler;
	}

	//체크 : [id, action]은 필수설정
	if ( scutilo.isEmpty(option["id"])     ) { _error("[#createSbm] NO object ID!"); return null; }  // 오류시 여기서 반환
	if ( scutilo.isEmpty(option["action"]) ) { _error("[#createSbm] NO action url!"); return null; } // 오류시 여기서 반환

	var scopeObj = psp.getScope(sScopeId);
	/*try {
		scopeObj = $p.getComponentById(scopeId);
	}
	catch(e) {
		scopeObj = $p.getComponentById("mf_pfwork");
	}*/
	scopeObj.$p.createSubmission(option);

	var sbmObj = scopeObj.$p.getComponentById( option["id"] );
	_debug("[#createSbm] submission created. ID = ", sbmObj.id);

	return sbmObj;
};


/**
 * 프로미스이용한 서브미션의 비동기 처리
 * (참고) 사용예는 개발예제화면 참조
 *
 * @param sbmId     submission 객체의 ID
 * @param reqData   executeSubmission의 요청데이터(대부분 사용하지 않음)
 * @param obj       executeSubmission의 객체(대부분 사용하지 않음)
 * @see   $p.executeSubmission(sbmId, reqData, obj)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.19.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.submit = function(sbmId, reqData, obj) { //
	return new Promise(function(resolve) {
		var sub = $p.getSubmission(sbmId);
		if (sub.userEventList === undefined) {
			sub.userEventList = [new WebSquare.Events.XmlEvent("xforms-submit-done", "script", {handler:resolve})];
		}
		else {
			var submitdone = sub.userEventList.find(function(o){return o.name === "xforms-submit-done";});
			submitdone.param.handler = resolve;
		}
		$p.executeSubmission(sbmId, reqData, obj);
	});
};


/**
 * 전달된 '스코프윈도우' 객체를 탐색하여
 * 'viewid'를 포함하는 [프로그램 파라미터] 객체를 구하여 반환한다.
 *
 * (노트) 만약 '컴포넌트' 객체가 없으면 pfheader 기준
 *
 * @param	component	웹스퀘어 컴포넌트 객체 (submission, trigger 등 가능)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.12.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getPgmParam = function(scopeWindow) {
	if (null==scopeWindow) { return null; }
	if (null==scopeWindow.scwin) {
		return null;
	}

	var pgmParam = null;
	//#1. 전달된 스코프ID 우선
	try {
		var arr = Object.entries(scopeWindow.scwin).filter( arr => 'function' != typeof arr[1]).filter( arr => '$w' != arr[0]);
		for(let i=0; i<arr.length; i++) { //arr[0] :: ['pageparam', {…}]
			let varName = arr[i][0]; //string
			let varVal  = arr[i][1]; //object
			if ( null==varVal ) {
				continue;
			}
			if ( varVal['viewid'] && varVal['viewtype'] ) { // viewid, viewname, viewtype, && {menuinfo}
				pgmParam = Object.assign({}, varVal);
				pgmParam['_var_name'] = varName;
				break;
			}
//			$w          : object
//			pageparam   : object
//			smaInfo     : object
//			onpageload  : function
//			dmfn_authed : function
		}
	}
	catch(e) {
		pgmParam = null;
		_warn("[#g.p.p] (cause)", e.message);
	}
	_debug("[#g.p.p] ", (null==pgmParam ? "<NULL>" : pgmParam['_var_name']), pgmParam);
	return pgmParam;
};

/**
 * 전달된 컴포넌트를 기준으로
 * 1. 현재 화면(메인)의 상단에 포함된 scwin.smaInfo
 * 2. 부모 화면의 상단에 포함된 scwin.smaInfo
 * 3. pfheader에 포함된 scwin.SMA_INFO
 * 순으로 객체를 조회하여 반환.
 *
 * (노트) 만약 '컴포넌트' 객체가 없으면 pfheader 기준
 *
 * @param	component	웹스퀘어 컴포넌트 객체 (submission, trigger 등 가능)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.12.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getSmaInfo = function(compOrObj) {
	var objSMA = null;
	try {
		if ( 'submission'==compOrObj._pluginName || scutilo.isNotEmpty(compOrObj._wTagName) ) {
			if ( compOrObj.getScopeWindow().scwin && compOrObj.getScopeWindow().scwin.smaInfo ) {
				objSMA = compOrObj.getScopeWindow().scwin.smaInfo;
				objSMA['_scope'] = 'main';
			}
			else if (compOrObj.getScopeWindow().$p.getParentWindow().scwin && compOrObj.getScopeWindow().$p.getParentWindow().scwin.smaInfo) {
				objSMA = compOrObj.getScopeWindow().$p.getParentWindow().scwin.smaInfo;
				objSMA['_scope'] = 'wframe';
			}
		}
		else {
			if ( 'object' == typeof obj && compOrObj['elpUserId'] ) {
				objSMA = Object.assign({}, compOrObj);
				objSMA['_scope'] = 'itself';
			}
		}
	}
	catch(e) {
		objSMA = null;
		_warn("[#g.sma] (cause)", e.message);
	}
	try {
		if ( null==objSMA ) {
			objSMA = $p.top().pfheader.scope.scwin.SMA_INFO;
			objSMA['_scope'] = 'header';
		}
	}
	catch(e) {
		objSMA = null;
		_warn("[#g.sma] (cause)", e.message);
	}
	return objSMA;
};


/**
 * 헤더에 {사용자ID} 값을 설정
 * (주의사항) 프로그램ID는 여기서 설정하면 적용안됨. 반드시 화면 onload()에서 scscrno.setScPgmId(pid) 설정
 *
 * @param	uidOrComp	지정된 사용자아이디 또는 화면컴포넌트 객체(이경우 세션을 추적하여 사용자아이디 구함)
 * @param	pgmId		프로그램아이디 (예) 'PSP001M01'
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.11.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.setHeader = function(uidOrComp, pgmId) {
	let objSMA = psp.getSmaInfo(uidOrComp);
	let usrid = ""; //scutilo.isNotEmpty(userId) ? userId : psp.session();
	let pgmid = "" || pgmId;
	let src   = null;
	let smaScope = null==objSMA ? "" : objSMA['_scope'];
	let pgmParam = null;

	try {
		if ( objSMA ) {
			usrid = objSMA['elpUserId'];
			src =  "(sma_" + smaScope + ")";
		}
		if ( 'string' == typeof uidOrComp ) {
			usrid = ""+uidOrComp;
			src =  "(param)";
		}
		if ( scutilo.isEmpty(usrid) ) {
			usrid = psp.session();
			src =  "(sesn)";
		}

		if ( scutilo.isEmpty(pgmid) && scutilo.isNotEmpty(smaScope) ) {
			if ( "main"==smaScope || "wframe"==smaScope ) {
				pgmParam = psp.getPgmParam( uidOrComp.getScopeWindow() );
				pgmid = null==pgmParam ? null : pgmParam['viewid'];
				if ( scutilo.isEmpty(pgmid) ) {
					pgmParam = psp.getPgmParam( uidOrComp.getScopeWindow().$p.getParentWindow() );
					pgmid = pgmParam['viewid'];
				}
			}
			if ( scutilo.isEmpty(pgmid) ) {
				pgmid = psputils.urlparams("s");
				if ( scutilo.isEmpty(pgmid) ) {
					pgmid = psputils.urlparams("m");
				}
			}
		}
		if ( scutilo.isEmpty(pgmid) ) {
			_warn("[#s.H] pgmId 없음. scscrno.setScPgmId() 호출 확인 필요함!");
		}
	}
	catch(e) {
		_error("[#s.H]", e.message);
	}

	//관리자인 경우 프로그램ID로 판단해서 사용자아이디 조회. (2024-02-26)
	try {
		var scReqHds = null==uidOrComp ? {} : uidOrComp.getScopeWindow().scscrno.getScRequestHeaders();
		if(scReqHds["SC-Pgmid"] != null && scReqHds["SC-Pgmid"].substr(3,1) == "9") {
			usrid = pspadmin.session();
		}
	} catch(e) {
		_error("[#s.H] (관리자체크)", e.message);
	}

	if ( scutilo.isEmpty(usrid) ) {
		usrid = "anonymous";
	}
	scglblo.setScUserId( usrid );

	var trcid = usrid;
	var headerInfo = {};
		headerInfo["SC-Userid"] = usrid; // psp.C.REQH_KEY_USRID
	if ( scutilo.isNotEmpty(pgmid) ) {
		headerInfo["SC-Pgmid"] = pgmid;
		trcid = `${pgmid}@${usrid}`;
	}
		headerInfo["SC-Traceid"] = trcid;
	_debug('[#s.H] headerInfo :', headerInfo);

	return headerInfo;
};

psp.setMySuitCount = function(cntMyCs) {
	let usrid = psp.session();

	if ( scutilo.isNotEmpty(usrid) ) {
		$p.top().pfright.scope.spn_cntIng.setLabel("<b>" + psputils.putComma(cntMyCs) + "</b> 건");
		psp._updtClntSesn("cntMyCs", cntMyCs);
		_debug('[#s.m.s.c] 사용자아이디 =', usrid, '/ 나의사건건수 =', cntMyCs);
	}
	else {
		$p.top().pfright.scope.spn_cntIng.setLabel("<b>0</b> 건");
	}
};

// psp.js 안내사항
// 개발자가 직접 공통함수를 추가할 경우, 업무관련성을 판단하여 분류된 js 파일에 추가하세요.
// 1. 일반 유틸리티 함수 : psputils.js
// 2. 날짜 시각 관련 함수 : pspdate.js
// 3. 기타 ...(분류가 필요하면 논의하여 추가)
//
// psp.scrnPrntng() ==> psputils.scrnPrntng()
// psp.getInsDay    ==> pspdate.getInsDay
//
//

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

/**
 * 헤더에 {프로그램ID,사용자ID} 값을 설정후,
 * (common.js주석) submission의 공통 설정에서 사용. submisison 통신 직전 호출. return true일 경우 통신 수행, return false일 경우 통신 중단
 *
 * @param    sbmObj    서브미션 객체
 * @see      file:///websquare/config.xml
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.11.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp._sbm_preSubmission = function(sbmObj) {
	let obj = psp.setHeader(sbmObj); //헤더에 {사용자ID} 값을 설정
	let usrid = obj["SC-Userid"];  //psp.C.REQH_KEY_USRID
	let trcid = obj["SC-Traceid"]; //psp.C.REQH_KEY_TRCID

	try {
		if ( null!=sbmObj && 'submission'==sbmObj._pluginName ) {
			var scReqHds = sbmObj.getScopeWindow().scscrno.getScRequestHeaders();
			if ( ! scReqHds["SC-Traceid"] ) {
				if ( trcid==usrid || scutilo.isEmpty(trcid) ) {
					let pgmid = scReqHds["SC-Pgmid"];
					trcid = `${pgmid}@${usrid}`;
				}
				sbmObj.setRequestHeader({"SC-Traceid": trcid});
				_debug("[#_sbm_preSbm] Traceid :", trcid);
			}
		}
//		var arrDataId = psputils.getSbmRefDcIdLst(sbmObj);
	}
	catch(e) {
		_error("[#_sbm_preSbm]", e.message);
	}

	return true;
};

/**
 * (확인) websquare/config.xml
 *
 * 모든 submission의 defaultCallback
 *
 * @param    resObj    responseData 객체
 * @param    sbmObj    서브미션 객체
 * @see      file:////websquare/config.xml
 * @see      file:////cm/websquare/common.js#gcm._sbm_defCallbackSubmission()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.07.21.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp._sbm_defCallbackSubmission = function(resObj, subObj) {
	// gcm._sbm_defCallbackSubmission() 에서 refreshScToken() 호출 의미 없음 --> PSP는 제거
	// @see gcm._sbm_defCallbackSubmission()
	_debug("[#_sbm_def.cb.subms] 응답코드 = ", resObj.responseStatusCode);

	// 중복로그인체크
	try {
		if (resObj.responseBody != null && JSON.parse(resObj.responseBody)?.errors?.errorCode === "PE998") {
			_debug("[#_sbm_def.cb.subms] PE998 중복로그인 경우 세션삭제 후 메인 페이지로 이동 ==================>");
	    	scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0000, "다른 컴퓨터에서 같은 사용자가 로그인 하셨습니다.\n본 컴퓨터는 자동 로그아웃 됩니다."), function() {
				psp.clearSesn(9); //중복로그인 Redis Key 제거 포함
				psp.go_url();
				return;
	   		});
			return;
		}
	} catch (e) {
		_error("psp._sbm_defCallbackSubmission", "중복로그인체크");
		_debug("psp._sbm_defCallbackSubmission", "중복로그인체크", e.stack);
	}


	// 오류시 함수 호출
	if (null==subObj || null==subObj.submitErrorHandler || undefined==subObj.submitErrorHandler || ""==subObj.submitErrorHandler) {
		psp._sbm_comErrorHandler(resObj); //PSP
	}

    /* 중복로그인 체크 - 업무화면내에서 서비스 호출시 체크
    var dupLoginYn = psp.getSession("dupLoginYn");
    _debug("[@_sbm_defCallbackSubmission]", "<dupLoginYn>", dupLoginYn);
    if("Y"==dupLoginYn) {

    	scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0000, "다른 컴퓨터에서 같은 사용자가 로그인 하셨습니다.\n본 컴퓨터는 자동 로그아웃 됩니다."), function() {
    			psp.clearSesn(9); //중복로그인 Redis Key 제거 포함
    			psp.go_url();

   		});
    }*/

	//if (rsJSON && rsJSON.statusFlag) {
	//	scopeCom.resultMsg(rsJSON);
	//}
};

/**
 * (확인) websquare/config.xml
 * submission/ajax중 에러가 발생한 경우 에러 처리 함수
 *
 * @param    resObj    responseData 객체
 * @see      this#_sbm_defCallbackSubmission()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.07.21.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp._sbm_comErrorHandler = function(resObj) {
	if (resObj.responseStatusCode == 200) {
		return;
	}
	_error("[#_sbm_comErr] 응답코드 = " + resObj.responseStatusCode);

	var errorMsg;
	try {
		//{"timestamp":1689905838190,"errors":{"errorMessage":"에러가 발생했습니다. 관리자에게 문의바랍니다.","errorCode":"","referedUrl":"http://localhost/psptst/assert/certLogin.on"},"data":null,"token":null}

		var body = JSON.parse(resObj.responseBody);
		errorMsg = body.errors.errorMessage; //+ "\n\n" + "[PSP] 요청경로 : " + body.errors.referedUrl + "\n"; //+ "서버명 : " + body.errors.serverName;
		var referedUrl = body.errors.referedUrl;

		var loginType = psp.session("loginType");
		if(referedUrl.indexOf("/psp9") >= 0 || referedUrl.indexOf("/admindex") >= 0) loginType = pspadmin.session("loginType");
		var need2intgLogin = errorMsg.indexOf("로그인")>=0 && errorMsg.indexOf("아이디")>=0;
		var need2certLogin = errorMsg.indexOf("로그인")>=0 && errorMsg.indexOf("인증서")>=0;

		_debug("[#_sbm_comErr] responseBody :", body);
		_error("[#_sbm_comErr] referedUrl = " + referedUrl);
		_error("[#_sbm_comErr] loginType = " + loginType);


		// 401, 500 인 경우 로그인 페이지로 이동
		if ( 401 == resObj.responseStatusCode || 500 == resObj.responseStatusCode ) { //401 Unauthorized
			_debug("[#_sbm_comErr] 401, 500 인 경우 로그인 페이지로 이동 ==================>");
			if ( scutilo.isEmpty(loginType) ) { //로그인 되지 않은 경우
				errorMsg += "\n\n로그인 화면으로 이동하시겠습니까?";
				scutilo.showConfirm(scglblo.MSG.ERROR, errorMsg, function(rslt) {
					if ( true==rslt.clickValue) {
						//관리자인 경우에 관리자로그인 화면으로 이동
						if(referedUrl.indexOf("/psp9") >= 0) {

							var mPid = psputils.urlparams("m");
							var sPid = psputils.urlparams("s");
							var opts = {"n":mPid};
							if ( scutilo.isNotEmpty(sPid) ) {
								opts["t"] = sPid;
							}

							pspadmin._sessionNullify();
							pspadmin.go_url("PSP901M01", opts);
						} else {
							psp.go_url("PSP101M01");
						}
					}
				});
				return;
			}

			if ( need2certLogin ) {
				_error("[#_sbm_comErr] 오류메시지 :", errorMsg);
				errorMsg += "\n\n인증서로 로그인하시겠습니까?";
				scutilo.showConfirm(scglblo.MSG.ERROR, errorMsg, function(rslt) {
					if ( true==rslt.clickValue) {
						try {
							$p.top().pfheader.scope.scwin.certLgnWithSesn();
						}
						catch(e) {
							alert("오류가 발생하였습니다.\n\n" + e.message);
						}
					}
				});
				return;
			}

			scutilo.showMsg(scglblo.MSG.ERROR, errorMsg);
			return;
		}
		else {
			scutilo.showMsg(scglblo.MSG.ERROR, errorMsg);
		}
	}
	catch(ex) {
		errorMsg = resObj.responseStatusCode + ' Error' + '\n'
					+ "요청경로 : " + resObj.resourceUri;
	}
	_debug("[#_sbm_comErr] resObj.responseStatusCode ==================> " + resObj.responseStatusCode);
	_error("[#_sbm_comErr] 응답메시지 : " + errorMsg);
	//alert("[PSP오류발생]\n\n" + errorMsg);

	return false; //(노트) gcm._sbm_comErrorHandler()

	// 성공인 경우 하단 toast 메시지 출력
	var rsJSON = resObj.responseJSON || null;
	var message = rsJSON && rsJSON.message ? rsJSON.message : '';
	if (message && resObj.responseStatusCode === 200) {
		com.win.showToastMessage(gcm.MESSAGE_CODE.STATUS_SUCCESS, message);
	}
};

/**
 * 간단한 조회 fetch 처리를 진행하며, 2023현재 개발/테스트용 함수
 *
 * @param	url		서비스URL
 * @param	data	요청PayLoad 데이터객체
 * @param	option	window.fetch의 옵션으로 ['headers', 'body']를 제외한 옵션이 전달되면 적용됨
 * @param	headers	window.fetch의 'headers' 옵션으로 값이 전달되면 'headers'에 적용됨
 * @return	Promise 응답값(json객체)
 * @throw	오류시 psp.PspError 객체를 throw
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.14.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.fetch = async function(url="/psp/pspcom/datetime.on", data={}, option={}, headers) {
	let [pgmid] = url.split(/\//).slice(-1);
	let usrid = psp.session(); usrid = scutilo.isEmpty(usrid) ? "anonymous" : usrid;
	var _headersDefault = {
		"Content-Type": "application/json;charset=UTF-8", // || 'application/x-www-form-urlencoded' application/json;charset=UTF-8
		"SC-Userid": usrid,
		"SC-Pgmid": pgmid,
		"SC-Traceid": `${pgmid}@${usrid}`,
	};
	var _headers = Object.assign(_headersDefault, headers);  //전달된 헤더옵션이 있다면 적용됨 (참조) 'SC-Userid'등이 전달되면 해당 값을 사용함

	var _fetchOptionDefault = {
		method: "POST", // *GET, POST, PUT, DELETE 등
		mode: "cors", // no-cors, *cors, same-origin
		cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
		credentials: "same-origin", // include, *same-origin, omit
		redirect: "follow", // manual, *follow, error
		referrerPolicy: "no-referrer", // no-referrer, *no-referrer-when-downgrade, origin, origin-when-cross-origin, same-origin, strict-origin, strict-origin-when-cross-origin, unsafe-url
		//headers: { "Content-Type": "application/json" }, // 'Content-Type': 'application/x-www-form-urlencoded',
		//body: JSON.stringify(data), // body의 데이터 유형은 반드시 "Content-Type" 헤더와 일치해야 함
	};
	var _fetchOption = Object.assign(_fetchOptionDefault, option); //전달된 옵션이 있다면 적용됨 (제외) body, headers
		_fetchOption['headers'] = _headers;	            // 'headers'에 적용
		_fetchOption['body']    = JSON.stringify(data); //data 파라미터가 'body'에 적욛됨
	var _url = (url.startsWith("/") ? url : "/"+url);
		_url = (_url.startsWith("/psp/") ? _url : "/psp" + _url);

	const response = await fetch(_url, _fetchOption);
	const result   = await response.json();
	_debug("[#p.ftch] ", result);
	WebSquare.layer.hideProcessMessage();

	if ( 200!=result.status ) {
		let errMsg = result.errors.errorMessage;
		let yn = await psp.showMsg(scglblo.MSG.ERROR, "처리중 오류가 발생하였습니다.\n\n" + errMsg);
		throw new psp.PspError(result); //Error(errMsg);
	}
	return result; //(주의) async 선언된 함수로 Promise가 반환됨
};


/**
 * PSP 오류객체
 *
 * @param	objError	오류응답데이터(json객체)
 *          (예) {
 *               "timestamp":1702517474399,
 *               "errors": {
 *                   "errorMessage":"에러가 발생했습니다. 관리자에게 문의바랍니다.",
 *                   "errorCode":"",
 *                   "referedUrl":"http://localhost/pspcom/datetime1.on"
 *               },
 *               "data":null,
 *               "token":null
 *               }
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.12.14.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.PspError = function(objError) {
	this.timestamp = new Date().getTime();
	this.code      = "PE000";
	this.message   = "오류가 발생했습니다.";
//	if ( null==objError || 0===Object.keys(objError).length ) {
//		this.message = "오류가 발생했습니다.";
//	}
	if ( null!=objError ) { // && 0<Object.keys(objError).length
		if ( objError.errors ) {
			this.message = objError.errors.errorMessage;
			this.code    = objError.errors.errorCode;
			this.refered = objError.errors.referedUrl;
			if ( objError.timestamp ) {
				this.timestamp = objError.timestamp;
			}
		}
	}
	_info("[#PspError] ", this);
};

psp.focusAcdPnl = function(pnlId) {
    try {
        var panel_id = $p.parent().acd_mainDoc.getPanelInfoById(pnlId).id; // ex. mf_pfwork_acd_mainDoc_panel_pnl_btprt
        var panel_win = $p.parent().acd_mainDoc.getPanelById(panel_id);
        if (panel_win.getStyle("display") != "none") {
            var location = document.querySelector("#" + panel_id).offsetTop;
            window.scrollTo({ top: location, behavior: 'smooth' });
            $("#" + panel_id + "_title").focus();
        }
    }catch(e){
        return;
    }
};

/**
 * 컴포넌트 포커스 (메시지레이어팝업 콜백에서 사용)
 *
 * 메시지레이어팝업이 닫힌 후 파라미터로 준 컴포넌트에 포커스한다.
 *
 * # 사용예시
 * 기존: errInf.errObj.focus();
 * 변경: psp.focusAfterClose(errInf.errObj);
 *
 * # 참고사항
 * 현재(241119) 팝업 콜백함수 종료 뒤 팝업을 호출한 컴포넌트로 강제 focus 처리된다. (웹접근성 위해 웹스퀘어 엔진에서 처리[accessibility])
 * 따라서, 팝업 콜백에서는 focus가 동작하기 위해 본 함수를 사용해야 한다.
 *
 * @param component 웹스퀘어컴포넌트
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.19.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
/* 실제 사용할지 보류. 사용하기로 결정되면 주석 해제
psp.focusAfterClose = function(component) {
	try {
		// 웹스퀘어 측에 문의하여 제공받은 가이드에 따라 setTimeout으로 처리 (24-11-19 김팔수 부장에 공식적인 가이드 받음)
		$p.setTimeout(function(){component.focus();}, {delay:50});
	} catch (e) {
		_error("psp.focusAfterClose error");
		_debug("psp.focusAfterClose error", e.stack);
	}
}
*/

/**
 * 새창으로 윈도우 팝업을 오픈한다.
 * 단, 모바일일 경우 외부 브라우저로 연결되도록 한다. (웹접근성 고려)
 *
 * @param url 호출url
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.08.   백인호        [NELS]최초 생성
 *  2024.12.02.   김영규        [NELS]분기 추가
 * ============= ============ ==========================
 */
psp.windowOpen = function(url, arg, opts) {
	console.log('#################### [psp.windowOpen :: psp.isMobileApp()] ' + psp.isMobileApp());
    if (psp.isMobileApp() === true) { // 모바일 웹접근성 외부 브라우저 연결 위한 처리
    	// 조건 체크 시 psp.env.isMobile()은 태블릿에 적용이 안되므로 psp.env.isMobileApp()로 변경 (24-11-09)
    	// 조건 체크 시 psp.env.isMobileApp()는 팝업에서 참조에러 발생한다고 하여 psp.isMobileApp으로 변경 (24-11-13)
    	// 이미 열린 팝업에서 팝업을 오픈할 경우 안드로이드,ios 별 팝업오픈 코드 적용
    	console.log('#################### [psp.windowOpen :: psp.isPopupInMobileApp()] ' + psp.isPopupInMobileApp());
    	if (psp.isPopupInMobileApp()) {
    		console.log('#################### [psp.windowOpen :: navigator.userAgentData] ' + navigator.userAgentData);
    		if (navigator.userAgentData) {	// 안드로이드OS인 경우
    			subWebview.openBrowser(url);
    		} else {		// 안드로이드OS가 아닌 경우 (window, ios 등)
    			// 아이폰인 경우
    			console.log('#################### [psp.windowOpen :: navigator.platform] ' + navigator.platform);
    			if (navigator.platform == 'iPhone') {
    				window.webkit.messageHandlers.subWebview.postMessage(url);
    			}
    		}
    	} else {
    		// 모바일 웹접근성 외부 브라우저 연결
    		$h.misc.openBrowser((result) => {
//    			console.log(result)
    		},{"url": url});
    	}


    } else {
    	arg = scutilo.isEmpty(arg) ? '_blank' : '';
    	// 새창 열기
        window.open (url, arg, opts);
    }
}

/**
 * 외부호출팝업여부확인
 *
 * 현재 화면이 외부에서 호출한 팝업화면인지 여부를 확인한다.
 * 외부에서 웹스퀘어 API가 아닌 URL로 window.open 시 "psp/link.on"으로 호출한다.
 *
 *
 * @return {boolean} 외부사이트 통해 호출된 화면인지 여부
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.01.20.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isExtPopup = function() {
	try {
		if (window.location.pathname.includes("link.on")) {
			return true;
		} else {
			return false;
		}
	} catch (e) { // 확인도중 에러 발생 시 false return;
		_debug("psp.isExtPopup 에러 발생", e.message);
		return false;
	}
}

/**
 * 모바일 환경에서 보이는 탭에 대응되는 아코디언 hide 처리
 *
 * 웹스퀘어 엔진에서 동적으로 생성한 탭에 대응되는 아코디언에 대해 hide 처리가 제대로 되지 않아 모바일 오픈 전 임시 조치를 위해 만든 함수.
 * 웹스퀘어 문의 필요.
 * 해당 함수는 임시 방편으로 하드코딩으로 조치할 것이 아니라, 웹스퀘어 엔진에서 hide된 탭에 대해서도 고려하여 아코디언 보이지 않도록 처리가 필요해보임.
 * 인라인 스타일로 display none !important 주더라도 계속해서 인라인 스타일 리프레시 되어 의미가 없음.
 * 그냥 "dsN" 클래스 주더라도 앞에 "w2tabcontrol_contents" 클래스 때문에 "dsN" 클래스가 먹히지 않음.
 * 그래서 "w2tabcontrol_contents" 클래스 제거도 함께 필요.
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.03.09.   백인호       [NELS]최초 생성
 * ============= ============ ==========================
 *
 */
psp.hideTabContentForMobile = function (id) {
    try {
        document.getElementById(id).classList.remove("w2tabcontrol_contents");
        document.getElementById(id).classList.add("dsN");
    } catch(e) {
        _error("psp.hideTabContentForMobile 에러", e.stack);
    }
}

/**
 * 앱 실행여부 체크. (개발환경을 위한 함수)
 * 가능한 해당로직이 아닌 psp.env.isMobileApp() 사용바랍니다.(psputils.js)
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.11.   김영규        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isMobileApp = function() {
	//인스웨이브의 WHybrid App에서 실행했는지 여부
	return navigator.userAgent.includes('whybridscourt');
};

/**
 * 스마트폰 여부 체크 (접속단말기가 스마트폰인 경우 true, 그 외(pc, 태블릿 등) false ) (개발환경을 위한 함수)
 * 가능한 해당로직이 아닌 psp.env.isMobile() 사용바랍니다.(psputils.js)
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.13.   김영규        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isMobile = function() {
	// 스마트폰 OS가 IOS, 안드로이드OS 외 기종인 경우 기능 적용 안됨. 이 경우 추가작업 필요

	if (navigator.userAgentData) {	// 안드로이드OS, 윈도우OS인 경우
		// 안드로이드OS 중 스마트폰인 경우 true, 스마트폰이 아닌 경우(태블릿인 경우) false
		return navigator.userAgentData.mobile ? navigator.userAgentData.mobile : false;
	} else {		// 안드로이드OS가 아닌 경우 (window, ios 등)
		// 아이폰인 경우
		if (navigator.platform == 'iPhone') {
			return true;
		}
	}

	return false;
};

/**
 * 모바일 앱 환경에서 팝업여부체크.
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.12.02.   김영규        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isPopupInMobileApp = function() {
	// 인스웨이브의 WHybrid App에서 실행했는지, 현재창이 팝업인지 여부
	return (navigator.userAgent.includes('whybridscourt') && navigator.userAgent.includes('winpopup'));
};

/**
 * ios 앱인 경우 true
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.12.19.   김영규        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.isIosApp = function() {
	// 모바일앱여부 확인
	if (psp.isMobileApp()) {
		// ios 여부 확인
//		if (navigator.platform == 'iPad' || navigator.platform == 'iPhone') {
		if (psp.env.isIPhone() || psp.env.isIPad()) {
			return true;
		}
	}
	return false;
}


/**
 * 모바일용 임시 인증서로그인 (인증심사 합격 후 제거예정)
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.12.30.   김영규        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.tempMobileCertLogin = function() {
	mf_pfwork_dma_certparam.set("clientTime", "0");
	mf_pfwork_dma_certparam.set("elpUserId", psputils.isProd() ? "ecfstest11a" : "ttest11a");
	mf_pfwork_dma_certparam.set("encVid", scutilo.decode("ZUVlZUlNVnFzSXolMkJjRm5RdE1qTGElMkJPY1cycyUzRA=="));
	mf_pfwork_dma_certparam.set("loginType", "P");
	mf_pfwork_dma_certparam.set("signVal", "MIIJ2gYJKoZIhvcNAQcCoIIJyzCCCccCAQExDzANBglghkgBZQMEAgEFADBGBgkqhkiG9w0BBwGgOQQ3MTRDOUQwNDJGLUFDMjctOTU0NDAxMDIma3NiaXpOb25jZT01RTE0OTM5RkI4QkNERDhGMkNEM6CCCKEwggidMIIHhaADAgECAgMG3PcwDQYJKoZIhvcNAQELBQAwUDELMAkGA1UEBhMCS1IxHDAaBgNVBAoME0dvdmVybm1lbnQgb2YgS29yZWExDTALBgNVBAsMBEdQS0kxFDASBgNVBAMMC0NBOTc0MDAwMDMxMB4XDTIzMDIwMTAwMzQ1MFoXDTI1MDUwMTAwMzQ1MFowczELMAkGA1UEBhMCa3IxHDAaBgNVBAoME0dvdmVybm1lbnQgb2YgS29yZWExEjAQBgNVBAsMCeuMgOuyleybkDEPMA0GA1UECwwGcGVvcGxlMSEwHwYDVQQDDBg3MDDthYzsiqTtirjsgqzrrLTsm5AwMDEwggRVMIIDSAYIKoMajJpEARUwggM6AoIBAQDTokKR9gCx0iH4iVO/nbrIuj4iV7PW1jnyfVcxCsOXOpU7TVHsJZ6eZ/WK59yEYXuZUeLUMEIwU5m3YtOFRE5Ml4JsJkda+7boID34TIhxjHVqr/nof3PpSkZtzEsmwEpUv7Q+2qrepzu2O00gGHv7+lv8k/JQEiKyVab5ehFtv1B+5mATNYQ6P1mYWL7RvSZWQiEj6VWoRfDK4JJxbt8W4mKheSIhHY0BRHKLBSZVAy9qK5f8A09iSs73Ur/cCpyOgwS0E+tvEtCmErxIF/MA+7Mswz6TATVdZiENw4zAXofyqYcZSqTYBRGZ+8z0e9aOUFJnRbtrHx8pCITamnfrAiEAylNEg0a9OOn0KobUyYkgkWPvaSQe+bXnn6u3e9Ap4UkCggEBAIzhSrfr1VSYdjX8qmQSKOcugG3WrVlGXQvaTYuLEB7khiRfvDEM748A+Xt6PGIAIyiwk8mKc8mP7/D+5Bx79gOC7npZj46ONHd7uKvRtRVgj9M7YxaRqSj5Fs07mYjYTGJIAXbyRCcqremOOt0ESJIS2vitNcDUlDIYqVfytAouFRMDGl5ZTWDx+ZKI0xkV7Wm7eStSVfiHpHAX5KekQAmActG584a4fZq4P/nVsT9VbpYMrk6Nl6yf1C0NzyZFD9reSD7rlByuCdApzUwS4dQz2+xgHoiP7O/EAwoU4DiGVbVpekgk5xxXQ8lO14tt0U+qUJTw5yQ48YfIyx/fab4CgeEAheOWYv4aAIc/2zV8A+4fCzQ+5ByvOoWdz8GrvCKRZg12RyWcCuGKxbW+GgTRCX1+H1N96lhm+jkyVa6Qk/Gpm33i73Si0fH7+lFw0pAaoZZ+dBB360+KUpVYGmEgHLRpoPuclxO9wLSNXn6xapCrh9mADaOXTX266wb+wl8//MUAKxnBbz6ygF7yq81OcDgw30Lr24lN4ap4sBHSAUjQimppgii+j55OkBL85kbBikz8Agsc7/M5nefoOsWChhKbR0G+f8kp/zGvBC5w2p8tDp0GyvjNeNvMsGZ9a81psU0wJwQgG46bCw76O4z0uUevfrbwQljA2UrfeAmU1wamw9lxnkwCAwFsIgOCAQUAAoIBACPG/Xvz8z/v1e1bJUf6bxXQDb/yVKfvPywvSMrAK9wEfbcbY3zqVAIdRqBnrysEfjvxvywjWTJ2MgEW/P0d703JzlCULBFQFBj0oZ81v34cyr6FwXP/uiF0D+wIxS9KTAKLd6S23sQvaZgct5cvDg4dB+JzkoWHt/J0joTSCqltaCzMFt2MihJ7hK/i0t7WL11R19NX2LBuiu7dybQTzFbCwBYVcU21Q1+5RMuZ5yqxvOzx23ORFVq4DX4xoMZqqtK2KqTe/P3WJ/eCZ9AKfmbLtzvr+BWtss3r6QTUh6sOUQtPhhAmI/29hCpSCP+4+O4fnLAU3s6A+qrHtJft2lmjggIoMIICJDB5BgNVHSMEcjBwgBT7zjJkjqvEwkrH7PoomMxbqsymwaFUpFIwUDELMAkGA1UEBhMCS1IxHDAaBgNVBAoME0dvdmVybm1lbnQgb2YgS29yZWExDTALBgNVBAsMBEdQS0kxFDASBgNVBAMMC0dQS0lSb290Q0ExggInFzAdBgNVHQ4EFgQUxuCXW/zeM/NFGJfEVkjzs5UK4mwwDgYDVR0PAQH/BAQDAgbAMEsGA1UdIAEB/wRBMD8wPQYJKoMaho0hAgIBMDAwLgYIKwYBBQUHAgEWImh0dHA6Ly9nY2VydC5zY291cnQuZ28ua3IvY3BzLmh0bWwwdwYDVR0RBHAwbqBsBgkqgxqMmkQKAQGgXzBdDBg3MDDthYzsiqTtirjsgqzrrLTsm5AwMDEwQTA/BgoqgxqMmkQKAQEBMDEwCwYJYIZIAWUDBAIBoCIEIBw5X+zzirvcu42789Zximg166GwjAOYEEkmx73/DfuIMCcGA1UdJQQgMB4GCCsGAQUFBwMCBggrBgEFBQcDAwYIKwYBBQUHAwQwgYgGA1UdHwSBgDB+MHygeqB4hnZsZGFwOi8vbGRhcC5zY291cnQuZ28ua3IvQ049ZHAxcDQ0OSxDTj1DQTk3NDAwMDAzMSxPVT1HUEtJLE89R292ZXJubWVudCBvZiBLb3JlYSxDPUtSP2NlcnRpZmljYXRlUmV2b2NhdGlvbmxpc3Q7YmluYXJ5MA0GCSqGSIb3DQEBCwUAA4IBAQBDvdFXAeVjQW/uBciXB4ga28zzvPaKyxUtIYqOjx/87vF38+aRPsY9D89YoPmikrPUOLjd85x3VCZmQJNO8jxcbMoqGByWfMHyPlRK2qnEK4Q9UhBwccfGs0ac+Em8Ag1egESCBmc7zL3Q1G+tXxcAIwtkmErcK4kp4MOCcdxZMS+FzFDvALdMDz85uszk7Ejt9omsR1l1A3mnIbHd8qYJ5ogbSeXnX0YNwovM/sb3Jjh67cs7oHvL0KjY1RvM/DNPfWR7cLfsvkzVM9C6D9WH/wDhlpYGiPEnjAZyqO6rFWU5BwWn6CxCiXufbVQ2DxB7NY1JF9H2dpHBHTBZdbD4MYHDMIHAAgEBMFcwUDELMAkGA1UEBhMCS1IxHDAaBgNVBAoME0dvdmVybm1lbnQgb2YgS29yZWExDTALBgNVBAsMBEdQS0kxFDASBgNVBAMMC0NBOTc0MDAwMDMxAgMG3PcwDQYJYIZIAWUDBAIBBQAwCgYIKoMajJpEARUERzBFAyEAF9jeeWWP/Cl8vWsJV1JkqxUoe0LY81ODlN60C7kj2UkCIDVep9R8DKB/lt4Ysi8fVkgBeGhbPZ+f5LfrDXVvD8Xw");
	mf_pfwork_dma_certparam.set("uuid", scutilo.decode("NEM5RDA0MkYtQUMyNy05NTQ0"));
	com.executeSubmission(mf_pfwork_sbm_certlogin);
}

/**
 * 보안키패드 호출
 * - PC환경이면 npPfsStartup() 호출(nppfs-1.13.0.js) - nProtect
 * - 모바일환경이면 $h.mtranskey.showSecureKeypad() 네이티브 호출 - Raon
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.01.13.   이상엽        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.npPfsStartup = function(form, firewall, securekey, fds, keypad, e2eattr, e2eval) {

	// 모바일
	if (psp.env.isMobileApp()) {

		// nProtect 적용 객체 대상으로 Raon KeyPad 도 적용
		// 적용대상 선청
		var secureKeypadObjs = form.querySelectorAll('[npkencrypt]');
		for (var secureKeypad of secureKeypadObjs) {
			// 상태 확인
			var state = secureKeypad.getAttribute('npkencrypt');
			if (state == 'on') {
				// 대상에 이벤트 핸들러 추가
				if (secureKeypad.classList.contains('click-event-on')) {
					break;
				}
				secureKeypad.classList.add('click-event-on');
				var clickCallback = function(e) {
					var _this = this;
					var callback = function(result) {
						// 대상에 키패드 입력값 설정
						_this.value = result.data.plainData || '';
						_this.blur();
					}
					var options = {
						maxlength: _this.maxLength,
						algorithmType: 0
					};
					if (psp.isIosApp()) {
						// iOS keypad-type 옵션
						options.keypadtype = _this.getAttribute('data-keypad-type') == 'num' ? 1 : 0;
					}
					else {
						// 안드로이드 keypad-type 옵션
						options.keypadtype = _this.getAttribute('data-keypad-type') == 'num' ? 4 : 5;
					}
					// 보안키패드 on
					$h.mtranskey.showSecureKeypad(callback, options);
				};
				secureKeypad.addEventListener('focus', clickCallback);
			}
		}
	}
	// PC
	else {
		npPfsStartup(form, firewall, securekey, fds, keypad, e2eattr, e2eval);

		//  npPfsStartup(document.formtag, false, true, false, true, "npkencrypt", "on");
		//  1. form 양식 : 기본값 DOM Document 상의 첫번째 form
		//  2. 개인방화벽 사용여부 : 기본값 false
		//  3. 키보드보안 사용여부 : 기본값 false  -  제품 설치 확인 관련 옵션  무조건 에이전트가 설치 되어야  사용 가능 ,
		//  4. 단말정보수집 사용여부 : 기본값 false
		//  5. 마우스입력기 사용여부 : 기본값 false
		//  6. 키보드보안 E2E 필드 설정 속성명 : 기본값 "npkencrypt"
		//  7. 키보드보안 E2E 필드 설정 속성값: 기본값 "on"
		// *** 키보드 보안 사용 true 시 프로그램 설치 되어있지 않으면 설치 페이지로 이동하겠냐는 confirm 발생함
	}
}

/**
 * <pre>
 * Opener 또는 Parent의 함수를 호출한다.
 *
 * </pre>
 *
 * @parameter [String] functionName : 서버 경로
 * @parameter [Object] param : 파미터 {aaa : 111, bbb : 222, ccc : 333}
 * @return N/A
 * @see com.win.openPopup
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2024.03.07.   전명호         [NELS] 최초생성
 * 2025.01.24.   김영규         [NELS] 포팅
 * ============= ============ ==========================
 */
psp.callOpenerFunction = function (functionName, param) {
//	console.log("psp.callOpenerFunction functionName = " + functionName);
	if (!functionName.startsWith("mf_")) {
		functionName = "mf_" + functionName;
	}
    var funcArr = functionName.split(".");
    var caller = opener || parent;
    if (caller[funcArr[0]] && typeof caller[funcArr[0]][funcArr[1]] == "function") {
        caller[funcArr[0]][funcArr[1]](param);
    }
    else {
        console.log('Function Name Error : ' + functionName)
    }
};


/**
 * 읽어주기 Callback
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.03.07.   전명호       [NELS]최초 생성
 *  2025.01.24.   김영규       [NELS]포팅
 * ============= ============ ==========================
 */
psp.isTTSIng = false;

psp.startTTS = function(param){
//    console.log('psp.startTTS', JSON.stringify(param));
    if(psp.isMobileApp()){
        scwin.isTTSIng = true;
        // let text = "읽기 기능 테스트중입니다.";
        $h.speech.speakTTS((e)=>{
                console.log('scwin.startTTS done! ' + JSON.stringify(e));
            },
            {"language": "ko", "message" : param.message, "speechSpeed" : 1.0 }
        );

    //     $p.main().scwin[$p.main().scwin.ifmId].text.search({"keyword":".*", "useRegex":true})
    //     .then((o)=>{
    //         console.log(o.results[0].words[0].keyword);
    //         let text = o.results[0].words[0].keyword;
    //         $h.speech.speakTTS(()=>{ console.log('speech done!') },
    //                             {"language": "ko", "message" : text, "speechSpeed" : 1.0 }
    //                         );

    //         })
    //     .catch((v)=>{ console.log(v) })
    //     .finally((v)=>{ console.log(v) });
    }
    else {
        if (scutilo.isNotEmpty(param.message)) {
            console.log("#WEB : " + param.message);
//            scutilo.showMsg(scglblo.MSG.ERROR, pmbmsg.PMB.E_0004 + "\n\n" + param.message);
            scutilo.showMsg(scglblo.MSG.ERROR, "메시지 읽기 실패하였습니다.");
        }
    }
};

/**
 * 읽어주기 중단 Callback
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.03.07.   전명호       [NELS]최초 생성
 *  2025.01.24.   김영규       [NELS]포팅
 * ============= ============ ==========================
 */
psp.stopTTS = function(param){

    console.log('scwin.stopTTS', JSON.stringify(param));
    if(psp.isMobileApp()){
    	psp.isTTSIng = false;
        $h.speech.stopTTS((e)=>{
//                console.log('speech.stopTTS done! ' + JSON.stringify(e));
            },
            {"language": "ko", "message" : "", "speechSpeed" : 1.0 }
        );
    }
};


/**
 * (모바일용) 앱이 딥링크 호출됐을 때 발생이벤트
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.01.31.   김영규       [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.wakeUp = function(param) {
    console.log('wakeUp : '+ param);
    const argument = {data:{parameter:param}};
    WebSquare.layer.showProcessMessage("QR 정보 인식 중");
    psp.getDeepLinkParameterCallbackFn(argument);
}
/**
 * (모바일용) 네이티브 딥링크 콜백함수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.02.02.   김영규       [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.getDeepLinkParameterCallbackFn = function(result) {
	console.log("psp.getDeepLinkParameterCallbackFn");
	WebSquare.layer.hideProcessMessage();
	const param = result.data.parameter;
	if (scutilo.isEmpty(param)) {
		return;
	} else if (param === "csSearch") { // qr 파라미터가 csSearch인 경우 메인화면으로 이동
    	$h.common.resetParameter();
    	// TODO : 현재페이지가 메인페이지면 수행 x
    	psp.go_url();
    } else {
        // 로그인여부 체크 후 로그인 및 발급문서조회
        if (scutilo.isNotEmpty(psp.verifySesnMenuAtho().elpUserId)) {
			$h.common.resetParameter();
            // resetParameter 딥링크 파라미터 초기화
            //위에서 로그인 후 다시 실행하면서 당사자명 입력받고 발급문서조회한다.
            let encDocIssuNo = param;
            let docIssuNo = scutilo.decode(encDocIssuNo);       //
            // 당사자명 입력팝업 호출
            let data = {
                "docIssuNo": docIssuNo,             //문서발급번호
                "btprtNm": "",                      //입력받을 당사자명
                "btprtNmCallback": "docViewer",     //당사자명 입력받고 호출하는 콜백
                "popupId": "PMBbtprtNm"
            }
            let options = {
                    id : "PSPbtprtNm",
                    popupName : "당사자명 입력",
                    modal : true,
                    type : "wframePopup",
                    dataObject: data
            };

            //열려있는 팝업 닫기
        	$p.getPopupList().forEach( function (_o) {
        		$p.closePopup(_o.id);
        	});

            //const href =  !psp.isIosApp() ? location.href.substr(0, location.href.indexOf("psp")+3) : $p.top().scwin.IOS_HREF ? $p.top().scwin.IOS_HREF : '';
            const href = location.href.substr(0, location.href.indexOf("psp")+3);

            setTimeout(function() {
            	//com.win.openPopup(href + "/ui/psppop/PSPbtprtNm.xml", options, data);	// 로컬호스트
            	psp.pspPbtprtNmPopupMove(href + "/ui/psppop/PSPbtprtNm.xml", options, data);
            }, 500);
        } else {        // 로그인 안한 상태 : 로그인화면으로 이동
            psp.go_url("PSP101M01");
        }
    }
}

psp.pspPbtprtNmPopupMove = function(href, options, data) {
	com.win.openPopup(href, options, data);	// 로컬호스트
}

/**
 * (모바일용) 네이티브 앱 버전 최신여부
 * 현재 실행 중인 앱이 최신인 경우 : true / 최신이 아닐 경우 : false
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.02.18.   김영규       [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.storeVersionPromise = function() {
	return new Promise ((resolve, reject) => {
		if (!psp.isMobileApp()) {
			reject();
		}
		$h.common.storeVersion((result)=>{
			if (psp.isIosApp()) {
				result.data.storeVersion;
				result.data.appVersion;
				if (result.data.appVersion.localeCompare(result.data.storeVersion, undefined, {numeric: true}) >= 0) {
					resolve(true);
				} else {
					resolve(false);
				}
			} else {
				resolve(Number(result.data.currentAppVersion) >= result.data.storeVersion);
			}
		});
	});
}

/**
 * (모바일용) 네이티브 앱 토스트 메시지(하단 짧은 알림메시지)
 * param : time(int 정수형 시간에 비례)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2025.02.27.   김영규       [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.toastPromise = function(message, time) {
//	console.log("psp.toastPromise param \n message : " + message + "\n time :" + time);
	return new Promise ((resolve, reject) => {
		if (!psp.isMobileApp()) {
			reject("this is not app");
		}
		if (!$h.view.toast) {
			reject("this app version has no toast function");
		}
		time = time ? time : 0;
		$h.view.toast((result)=>{
			if (result.statusCode === 1000) {
				resolve();
			} else {
				reject("toast function is failed");
			}
		}, {message:message, time:time});
	});
}

/**
 * 개인정보보호 사건여부 조회
 *
 * @param  pCortCd, pCsNo
 * @return 개인정보보호조치사건이면 true
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2026.06.22.               [PDRB]최초 생성
 * ============= ============ ==========================
 */
psp.funPrvcPrtctActn = function(pdata) {
    _debug("[#---------- [funPrvcPrtctActn]-----##------------------", pdata);
    let chkPrvcPrtctYn = false;
    com.executeAjax({
        action: "/psp/pspA01/selectCsBasInf.on",
        requestData: JSON.stringify({dma_csBasInf:pdata}),
        mode: "synchronous",
        mediatype: "application/json",
        method: "POST",
        success: function (_data) {
            let resPrvcPrtctActnCsYn = _data.responseJSON.data.csBasInf.prvcPrtctActnCsYn;
            chkPrvcPrtctYn =  (scutilo.isEmpty(resPrvcPrtctActnCsYn)) ? "" : resPrvcPrtctActnCsYn;
        },
        error: function (e) {
            alert("error code : " + e.responseStatusCode);
        },
    });
    _debug("### funPrvcPrtctActn [chkPrvcPrtctYn] : " + chkPrvcPrtctYn);
    return chkPrvcPrtctYn;
};

/**
 * 미확인 대리인여부 조회
 *
 * @param  pCortCd, pCsNo
 * @return 미확인 대리인이면 true
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2026.06.22.               [PDRB]최초 생성
 * ============= ============ ==========================
 */
psp.funAgntDlgtAprv = function(pdata) {
    let chkAgntDlgtAprv = false;
    _debug("### [psp.funAgntDlgtAprv] 미확인 대리인여부 조회 START------------------------------- " );
    com.executeAjax({
    action: "/psp/pspA04/selectMyCsAgntDlgtAprvStat.on",
        requestData: JSON.stringify(pdata),
        mode: "synchronous",
        mediatype: "application/json",
        method: "POST",
        success: function (_data) {
             chkAgntDlgtAprv =  _data.responseJSON.data.result == "Y" ? true : false;
        },
        error: function (e) {
            alert("error code : " + e.responseStatusCode);
        },
    });
    _debug("### [psp.funAgntDlgtAprv]. chkAgntDlgtAprv : " , chkAgntDlgtAprv);
    return chkAgntDlgtAprv;
};

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

/**
 * 로컬스토리지 get/set/others 래핑 객체
 *
 * (사용법) psp.ls.get(key, parseOrNot)
 * (사용법) psp.ls.hasData(key)
 * (사용법) psp.ls.set(key, val)
 * (사용법) psp.ls.remove(key1, key2, ...)
 *
 * @param	key    키문자열
 * @param	val    값(문자열 또는 기타는 객체)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.07.21.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp["ls"] = { //localStorage
		/**
		 * 로컬스토리지에 해당 키로 값을 설정 (주의) 키 또는 값이 null이면 저장X
		 *
		 * @param	key    키문자열
		 * @param	val    값(문자열 또는 기타는 객체)
		 * ============= ============ ==========================
		 *  Date          Author       Description
		 * ============= ============ ==========================
		 *  2023.07.21.   안종광        [NELS]최초 생성
		 * ============= ============ ==========================
		 */
		set : function(key, val) {
			if ( scutilo.isEmpty(key) || null==val ) {
				return;
			}
			if ( 'string'==typeof val ) {
				WebSquare.localStorage.setItem(key, val);
			}
			else {
				WebSquare.localStorage.setItem(key, JSON.stringify(val));
			}
		}
		,
		/**
		 * 로컬스토리지에 해당 키로 값을 조회하여 반환
		 *
		 * @param	key         조회할 키문자열
		 * @param	parseOrNot  디폴트 true, false이면 무조건 문자열로 반환
		 * @return	해당 키로 값(디폴트 객체이면 객체타입, 문자열이면 문자열타입)
		 * ============= ============ ==========================
		 *  Date          Author       Description
		 * ============= ============ ==========================
		 *  2023.07.21.   안종광        [NELS]최초 생성
		 * ============= ============ ==========================
		 */
		get : function(key, parseOrNot) {
			if ( scutilo.isEmpty(key) ) {
				return null;
			}
			var val = null;
			try {
				val = ( null==parseOrNot || true==parseOrNot )
					? JSON.parse(WebSquare.localStorage.getItem(key))
					: WebSquare.localStorage.getItem(key);
			}
			catch(e) {
				_error("[#ls.get]", e.message);
				val = WebSquare.localStorage.getItem(key); //혹시 파싱오류면 그대로 문자열값으로 반환
			}
			return val;
		}
		,
		/**
		 * 로컬스토리지에 해당 키로 값이 정상적으로 존재하는지 체크
		 *
		 * @param	key         조회할 키문자열
		 * @return	해당 키로 정상적인 데이터가 존재하면 true
		 * ============= ============ ==========================
		 *  Date          Author       Description
		 * ============= ============ ==========================
		 *  2023.08.11.   안종광        [NELS]최초 생성
		 * ============= ============ ==========================
		 */
		hasData : function(key) {
			if ( scutilo.isEmpty(key) ) {
				return null;
			}
			var strData = WebSquare.localStorage.getItem(key);
			if ( scutilo.isEmpty(strData) || "null"==strData || "undefined"==strData ) {
				return false;
			}
			return true; //! ( scutilo.isEmpty(strData) || "null"==strData || "undefined"==strData );
		}
		,
		/**
		 * 로컬스토리지에 전달된 모든 키를 삭제
		 *
		 * @param	args    삭제할 키문자열(가변배열)
		 * ============= ============ ==========================
		 *  Date          Author       Description
		 * ============= ============ ==========================
		 *  2023.07.21.   안종광        [NELS]최초 생성
		 * ============= ============ ==========================
		 */
		remove: function() {
			try {
				for(let i=0; i<arguments.length; i++) {
					WebSquare.localStorage.removeItem(arguments[i]);
				}
			}
			catch(e) {
				_debug("[#ls.rem]", e.message);
			}
		}
};

/**
 * 세션스토리지 get/set/others 래핑 객체
 * (주의) WebSquare.sessionStorage 는 없음
 *
 * (사용법) psp.ss.get(key, parseOrNot)
 * (사용법) psp.ss.hasData(key)
 * (사용법) psp.ss.set(key, val)
 * (사용법) psp.ss.remove(key1, key2, ...)
 *
 * @param	key    키문자열
 * @param	val    값(문자열 또는 기타는 객체)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.07.21.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp["ss"] = { //sessionStorage
		/**
		 * 세션스토리지에 해당 키로 값을 설정 (주의) 키 또는 값이 null이면 저장X
		 *
		 * @param	key    키문자열
		 * @param	val    값(문자열 또는 기타는 객체)
		 * ============= ============ ==========================
		 *  Date          Author       Description
		 * ============= ============ ==========================
		 *  2023.07.21.   안종광        [NELS]최초 생성
		 * ============= ============ ==========================
		 */
		set : function(key, val) {
			if ( scutilo.isEmpty(key) || null==val ) {
				return;
			}

			if ( 'string'==typeof val ) {
				window.sessionStorage.setItem(key, val);
			}
			else {
				window.sessionStorage.setItem(key, JSON.stringify(val));
			}
		}
		,
		/**
		 * 세션스토리지에 해당 키로 값을 조회하여 반환
		 *
		 * @param	key         조회할 키문자열
		 * @param	parseOrNot  디폴트 true, false이면 무조건 문자열로 반환
		 * @return	해당 키로 값(디폴트 객체이면 객체타입, 문자열이면 문자열타입)
		 * ============= ============ ==========================
		 *  Date          Author       Description
		 * ============= ============ ==========================
		 *  2023.07.21.   안종광        [NELS]최초 생성
		 * ============= ============ ==========================
		 */
		get : function(key, parseOrNot) {
			if ( scutilo.isEmpty(key) ) {
				return null;
			}
			var val = null;
			try {
				val = ( null==parseOrNot || true==parseOrNot )
					? JSON.parse(window.sessionStorage.getItem(key))
					: window.sessionStorage.getItem(key);
			}
			catch(e) {
				_debug("[#ss.get]", e.message);
				val = window.sessionStorage.getItem(key); //혹시 파싱오류면 그대로 문자열값으로 반환
			}
			return val;
		}
		,
		/**
		 * 세션스토리지에 해당 키로 값이 정상적으로 존재하는지 체크
		 *
		 * @param	key         조회할 키문자열
		 * @return	해당 키로 정상적인 데이터가 존재하면 true
		 * ============= ============ ==========================
		 *  Date          Author       Description
		 * ============= ============ ==========================
		 *  2023.08.11.   안종광        [NELS]최초 생성
		 * ============= ============ ==========================
		 */
		hasData : function(key) {
			if ( scutilo.isEmpty(key) ) {
				return null;
			}
			var strData = window.sessionStorage.getItem(key);
			if ( scutilo.isEmpty(strData) || "null"==strData || "undefined"==strData ) {
				return false;
			}
			return true; //! ( scutilo.isEmpty(strData) || "null"==strData || "undefined"==strData );
		}
		,
		/**
		 * 세션스토리지에 전달된 모든 키를 삭제
		 *
		 * @param	args    삭제할 키문자열(가변배열)
		 * ============= ============ ==========================
		 *  Date          Author       Description
		 * ============= ============ ==========================
		 *  2023.07.21.   안종광        [NELS]최초 생성
		 * ============= ============ ==========================
		 */
		remove: function() {
			try {
				for(let i=0; i<arguments.length; i++) {
					window.sessionStorage.removeItem(arguments[i]);
				}
			}
			catch(e) {
				_debug("[#ss.rem]", e.message);
			}
		}
};

psp["__"] = { //
	uaid: function() { return navigator.userAgent.toLowerCase().replace(/[^1-9]/g, ""); }
	, dcid: function() { return document.cookie.replace(/[^0-9]/g, ""); }
	, fpid: function() { return psp["__"].uaid() + "." + psp["__"].dcid(); }
};

var pspo = {
	SYSTEM : 'PSPO',
	CTX: '/pspo',
	INDEX_URI: '/index-en.on',

	HEAD_FRAME_ID : "penh", //
	FOOT_FRAME_ID : "penf", //
	WORK_FRAME_ID : "penw", //

	getEnHomeUrl: function() {
		var url = '/pspo/index-en.on';
		if ( false==psputils.isLocal() ) {
			//url = 'https://ntecfse.scourt.go.kr/pspo/index-en.on';
			url = location.protocol + '//' + location.hostname.replace("ecfs", "ecfse") + this.CTX + this.INDEX_URI;
		}

		return url;
	},

	getKoHomeUrl: function() {
		var url = '/psp/index.on';
		if ( false==psputils.isLocal() ) {
			url = location.protocol + '//' + location.hostname.replace("ecfse", "ecfs");
		}
		return url;
	}
};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

function _debugable() {
	if (psp.DEBUGGER && "on"===psputils.urlparams("traceable")) { psp.LOG_LEVEL = 0; }
	if (psp.DEBUGGER && "on"===psputils.urlparams("debugable")) { psp.LOG_LEVEL = 1; }
	if (psp.DEBUGGER && "on"===psputils.urlparams("inforable")) { psp.LOG_LEVEL = 2; }
	return (psp.DEBUGGER && "on"===psputils.urlparams("debugger")) || true===psp.TEMPORARILY_DEBUGGABLE;
}


function _log() {
	var m = "";
	try {
		for(let i=0; i<arguments.length; i++) {
			m += (""==m ? "" : " ");
			if ( "object" ==typeof arguments[i] ) {
				try {
					m += JSON.stringify(arguments[i]);
				}
				catch(e) {
					m += arguments[i].toString();
				}
			}
			else {
				m += arguments[i];
			}
		}
		//if (arguments.callee.caller.caller) { m += " :: caller=@(" + arguments.callee.caller.caller.name + ")"; }
	}
	catch(e) {
		m += "" + e.message;
	}
	if ( 0==psp.LOG_PIPE || 2==psp.LOG_PIPE ) {
		if ( 0==m.indexOf("[error]") ) { console.error(m); }
		else if ( 0==m.indexOf("[warn]") ) { console.warn(m); }
		else { console.log(m); }
	}
	if ( 1==psp.LOG_PIPE || 2==psp.LOG_PIPE ) { $p.log(m); }
}

function _chkLogLvl() {
	try {
		if (psputils.isLocal() || psputils.isDev() || psputils.isStag()) {
			psp.LOG_LEVEL = psp.LOG_LEVEL_DEV;
		}
	} catch (e) {

	}
}

function _trace() {
	_chkLogLvl();
	if (psp.LOG_LEVEL<1) {
		var args0 = Array.from(arguments);
			args0.unshift( "[trace]" );
		_log.apply(null, args0);
	}
}
function _debug() {
	_chkLogLvl();
	if (psp.LOG_LEVEL<2) {
		var args0 = Array.from(arguments);
			args0.unshift( "[debug]" );
		_log.apply(null, args0);
	}
}

function _info() {
	_chkLogLvl();
	if (psp.LOG_LEVEL<3) {
		var args0 = Array.from(arguments);
			args0.unshift( "[info]" );
		_log.apply(null, args0);
	}
}
function _warn() {
	_chkLogLvl();
	if (psp.LOG_LEVEL<4) {
		var args0 = Array.from(arguments);
			args0.unshift( "[warn]" );
		_log.apply(null, args0);
	}
}
function _error() {
	_chkLogLvl();
	if (psp.LOG_LEVEL<5) {
		var args0 = Array.from(arguments);
			args0.unshift( "[error]" );
		_log.apply(null, args0);
	}
}
