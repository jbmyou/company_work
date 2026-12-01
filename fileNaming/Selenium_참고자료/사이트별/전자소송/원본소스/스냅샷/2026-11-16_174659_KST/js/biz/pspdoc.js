/**
 * <pre>
 * 전자소송포털 서류 공통 js
 * </pre>
 *
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.                [NELS]최초 생성
 *  2026.03.12.                [26A-PSP-0032]개인회생절차신청서의 채권자목록 상세주소 입력 개선 - (151)드합 코드 변경
 *  2026.08.27.                [26A-PSP-0104]2025년도 보안컨설팅 취약점진단 결과 시정조치 
 * ============= ============ ==========================
 */
var pspdoc = {
    frames: [
        {
            "pos":0, "id":"wfm_csBas",  "defpgm": "", "save":"scwin.dsfn_save", "title":"사건기본정보"
        },
        {
            "pos":1, "id":"wfm_btprt",  "defpgm": "", "title":"당사자"
        },
        {
            "pos":2, "id":"wfm_agnt",   "defpgm": "", "title":"대리인"
        },
        {
            "pos":3, "id":"wfm_prpcl",  "defpgm": "", "title":"청구취지"
        },
        {
            "pos":4, "id":"wfm_clmCas", "defpgm": "", "title":"청구원인"
        },
        {
            "pos":5, "id":"wfm_prv",    "defpgm": "", "title":"입증서류"
        },
        {
            "pos":6, "id":"wfm_atch",   "defpgm": "", "title":"첨부서류"
        },
    ],
    constants:
        {
          //도움말 관련 전역 변수
          "bfHelpId": "" //이전에 클릭한 도움말 id
        , "allOpenYn": "N" //전체보기 여부
        }

};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

/**
 * 프레임간 데이터를 전달 처리
 *
 * 1. [부모 ▷ 자식]
 * 2. [자식 ▷ 부모]
 * 3. [자식 ▷ 자식]
 *
 * (필요조건) 호출되는 프레임에서는 dmfn_~(또는)dsfn_transData(호출자ID, 데이터) 함수를 구현해 놓아야 함.
 *
 * @param   senderPgmId     호출하는 프레임의 프로그램ID (주의) ~Mnn(=호출자가 부모임), ~Fnn
 * @param   objData         전달하는 데이터객체
 * @param   receiveFrame    수신할 프레임객체(또는 id) (예) wfm_csBas, "wfm_prpcl"
 *                          (참고) [자식 ▷ 부모] 호출할 경우, null 가능
 *                          (참고) 객체로 지정할 경우, $p.top().pfwork.scope.wfm_csBas 이 되어야함.
 *
 * @see     scwin.dmfn_transData(sCallPgmId, objParam)
 * @see     scwin.dsfn_transData(sCallPgmId, objParam)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.transData2Frame = function(senderPgmId, objData, receiveFrame) {
    if ( null==senderPgmId || senderPgmId.trim().length<9) {
        _error("[D데이터전달] 잘못된 발송프로그램ID! ", senderPgmId);
        return null;
    }
    var sPgmId = senderPgmId.trim().toUpperCase();
    var isSenderMain = 'M'==sPgmId.charAt(6); //(주의) M or F
    var transResult = {};
    var receiveFrameObj = null;

    if ( isSenderMain ) { //1) 발송프로그램ID이 M 이면, 무조건 하위 프레임에 데이터 전달
        //wfm_prpcl.scope.scwin.dsfn_transData("PSP099M01", objParam); //(GUIDE▶▶▶) sub [PSP099F02.xml]에 데이터를 전달한다.

        if ( null!=receiveFrame ) {
            if ( 'string' == typeof receiveFrame ) {
                receiveFrameObj = eval("$p.top().pfwork.scope." + receiveFrame.trim() + ""); //+ ".getScopeWindow()" //  getWindow() ? getScopeWindow()
            }
            else {
                receiveFrameObj = receiveFrame;
            }
        }

        try {
            receiveFrameObj.scope.scwin.dsfn_transData(sPgmId, objData);
            transResult = { "isSent":true };
        }
        catch(e) {
            _error("[D데이터전달] 전달 오류 :", e.description);
            transResult = null;
        }
    }
    else { //2) 발송프로그램ID이 F 이면, 부모 또는 형제 프레임에 데이터 전달
        if ( null!=receiveFrame ) {
            if ( 'string' == typeof receiveFrame ) {
                receiveFrameObj = eval("$p.top().pfwork.scope." + receiveFrame.trim() + ""); //+ ".getScopeWindow()" // getWindow() ? getScopeWindow()
            }
            else {
                receiveFrameObj = receiveFrame;
            }
        }

        if ( null==receiveFrameObj ) {
            //$p.parent().scwin.dmfn_transData(sPgmId, dma_csBasInf.getJSON());
            try {
                //$p.parent().scwin.dmfn_transData(sPgmId, objData); //2.1) 부모 프레임에 데이터 전달
                //위 스크립트가 PSP099F01 에서는 잘 동작하나, 공통스크립트로 빼내면 동작하지 않음.
                $p.top().pfwork.scope.scwin.dmfn_transData(sPgmId, objData); //2.1) 부모 프레임에 데이터 전달

                transResult = { "isSent":true };
            }
            catch(e) {
                _error("[D데이터전달] 전달 오류 :", e.description);
                transResult = null;
            }
        }
        else {
            try {
                receiveFrameObj.scope.scwin.dsfn_transData(sPgmId, objData); //2.2) 형제 프레임에 데이터 전달
                transResult = { "isSent":true };
            }
            catch(e) {
                _error("[D데이터전달] 전달 오류 :", e.description);
                transResult = null;
            }
        }
    }
    _debug("[D데이터전달] 발송(" + sPgmId + ") --> 수신(" + (null==receiveFrameObj ? "[부모]" : receiveFrameObj.getID()) + ") :: 결과 :", transResult);
    return transResult;
}


/**
 * 지정한 함수명(프레임 지정가능)의 함수 객체를 반환
 *
 * (사용예)
 * 1. pspdoc.getFuncByNm("scwin.callback1")              === $p.top().pfwork.scope.scwin.callback1()
 * 2. pspdoc.getFuncByNm(      "callback1", "wfm_csBas") === $p.top().pfwork.scope.wfm_csBas.scope.scwin.callback1()
 * 3. pspdoc.getFuncByNm(      "callback1", "wfm_csBas.wfm2_tab1") === $p.top().pfwork.scope.wfm_csBas.scope.wfm2_tab1.scope.scwin.callback1()
 *    pspdoc.getFuncByNm("scwin.callback1", "wfm_csBas/wfm2_tab1") === $p.top().pfwork.scope.wfm_csBas.scope.wfm2_tab1.scope.scwin.callback1()
 *
 * (필요조건) 호출되는 프레임에서는 dmfn_~(또는)dsfn_transData(호출자ID, 데이터) 함수를 구현해 놓아야 함.
 *
 * @param   sFuncNm     참조할 함수명(반드시 문자열)
 * @param   sFrameId    참조할 프레임ID(반드시 문자열) 없으면 pfwork 내에서 참조 (주의) 하위프레임은 반드시 'wfm~'으로 시작
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.18.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.getFuncByNm = function(sFuncNm, sFrameId) {
    var func = null; //반환할 함수객체 //eval("$p.parent()." + (sFuncNm.startsWith("scwin.") ? "" : "scwin.") + sFuncNm);
    //(ex) $p.top().pfwork.scope.scwin.callbackSaveSub0
    //     $p.top().pfwork.scope.wfm_csBas.scope.scwin.dsfn_validate
    if ( scutilo.isNotEmpty(sFrameId) ) {
        sFrameId = sFrameId.replace("mf_pfwork_", ""); // 'mf_pfwork_wfm_tab01' ==> 'wfm_tab01'로 치환하고 처리
    }

    var fid0 = "pfwork";
    if ( scutilo.isNotEmpty(sFrameId) && ( sFrameId.startsWith("pf") || sFrameId.startsWith("mf_pf") ) ) {
        fid0 = sFrameId.replace("mf_", "");
    }
    var funcPrefix = "$p.top()." + fid0 + ".scope."; //(주의) 프레임ID : 빈값, 'pfwork', 'mf_pfwork' 모두 가능

    if ( scutilo.isNotEmpty(sFrameId) && sFrameId.startsWith("wfm") ) {
        var fidList = sFrameId.split(/[\.\/]/);
        for(let i=0; i<fidList.length; i++) {
            funcPrefix += ( fidList[i] + ".scope." ); //(주의) $p.top().pfwork.scope.[wfm_csBas.scope.][wfm_tab1.scope.]
        }
    }

    try {
        func = eval(funcPrefix + (sFuncNm.startsWith("scwin.") ? "" : "scwin.") + sFuncNm);
        if ( null==func ) {
            func = eval(psputils.toScopeString(sFrameId) + "." + (sFuncNm.startsWith("scwin.") ? "" : "scwin.") + sFuncNm);
        }
    }
    catch(e) {
        func = eval(psputils.toScopeString(sFrameId) + "." + (sFuncNm.startsWith("scwin.") ? "" : "scwin.") + sFuncNm);
    }

    return func;
}


/**
 * 지정한 프레임의 소스를 다시 로드함. 대체되는 프로그램에 데이터를 전달
 *
 * (주의) 대체할 프로그램ID로 메인프로그램(~Mnn)은 불가. 서브화면(~Fnn)만 허용.
 *
 * @param   targetFrame     대상 프레임객체(또는 id) (예) wfm_csBas, "wfm_prpcl"
 * @param   targetPgmId     대체할 프로그램ID (주의) ~Mnn(=호출자가 부모임)은 불가하며, ~Fnn 만 허용됨. (예) "PSP099F04"
 * @param   callPgmId       요청한 프로그램ID (필수) (예) "PSP099M01", "PSP099F01"
 * @param   objParam        대체할 프로그램에 전달할 데이터 파라미터 객체
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.loadSubFrame = function(targetFrame, targetPgmId, callPgmId, objParam) {
    if ( null==targetFrame || scutilo.isEmpty(targetFrame) ) {
        _error("[#loadSubFrame] 타켓 프레임정보 없음!");
        return null;
    }
    if ( null==targetPgmId || scutilo.isEmpty(targetPgmId) || targetPgmId.trim().length<9 ) {
        _error("[#loadSubFrame] 대체할 서브프로그램ID 정보 오류! 대상 프로그램ID =", targetPgmId.trim());
        return null;
    }
    if ( null==callPgmId || scutilo.isEmpty(callPgmId) || callPgmId.trim().length<9 ) {
        _error("[#loadSubFrame] 호출한 프로그램ID 정보 오류! 요청한 프로그램ID =", callPgmId.trim());
        return null;
    }
    if ( "F" != targetPgmId.charAt(6).toUpperCase() ) { //"PSP099F04".charAt(6).toUpperCase()
        _error("[#loadSubFrame] 대체할 서브프로그램ID 정보 오류! 서브프로그램(~Fnn)만 허용됨. ", targetPgmId);
        return null;
    }

    var targetFrameObj = null;

    if ( 'string' == typeof targetFrame ) {
        targetFrameObj = eval("$p.top().pfwork.scope." + targetFrame.trim() + ""); //+ ".getScopeWindow()" //  getWindow() ? getScopeWindow()
    }
    else {
        targetFrameObj = targetFrame;
    }

    var param = Object.assign({}, objParam, {"pPgmId": callPgmId.trim()});
    var subFrameParam = {
        "dataObject": {
            "type": "json",
            "name": "wframeParam",
            "data": param //실제 하위 프레임에 전달되는 파라미터 객체
        }
    };

    var uiPath = psp.getXmlPathByPgmId(targetPgmId);
    _debug("[#loadSubFrame] 대체할 서브프로그램ID("+targetPgmId+") : UI path =", uiPath);

    targetFrameObj.setSrc(uiPath, subFrameParam); //페이지로드(by pgrm) 한다면, 파라미터 전달 할 수 있음.

    return param;
}


/**
 * 서류에서 공통적으로 사용하는 'dma_docmt' 데이터맵 객체를 생성하고 반환
 *
 * @param  dmaId   dma객체의 ID문자열 (디폴트) "dma_docmt"
 * @param  scopeId   dma객체의 스코프 (디폴트) "mf_pfwork"
 * @param  initData dma객체에 설정할 디폴트값
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.createDmaDocmt = function(dmaId, scopeId, initData) {
  var sDataMapId = scutilo.isEmpty(dmaId)   ? "dma_docmt" : dmaId;
  var sScopeId   = psp.getScopeId(scopeId); //scutilo.isEmpty(scopeId) ? "mf_pfwork" : scopeId;
  var arrKeyInfo = [
        { "dataType":"text",    "id":"elpEcdocNo",            "name":"전자문서번호" }, // <w2:key id="elpEcdocNo" name="전자문서번호" dataType="text"></w2:key>
        { "dataType":"number",  "id":"wrtStepNo",             "name":"작성단계순번" },
        { "dataType":"text",    "id":"elpEcdocLclCd",         "name":"전자문서대분류코드" },
        { "dataType":"text",    "id":"elpEcdocLclNm",         "name":"전자문서대분류코드명" },
        { "dataType":"text",    "id":"elpEcdocMclCd",         "name":"전자문서중분류코드" },
        { "dataType":"text",    "id":"elpEcdocMclNm",         "name":"전자문서중분류코드명" },
        { "dataType":"text",    "id":"ofdocClCd",             "name":"문건분류코드" },
        { "dataType":"text",    "id":"ofdocClNm",             "name":"문건분류코드명" },
        { "dataType":"text",    "id":"elpEcdocLstSeq",        "name":"전자문서목록순번" },
        { "dataType":"text",    "id":"docNm",                 "name":"문서명" },
        { "dataType":"text",    "id":"ofdocDvsCd",            "name":"문건구분코드" },
        { "dataType":"text",    "id":"elpFrmlNo",             "name":"서식순번" },
        { "dataType":"text",    "id":"elctnLwstTaskTypCd",    "name":"전자소송업무유형코드" },
        { "dataType":"text",    "id":"systmCd",               "name":"시스템코드" },
        { "dataType":"text",    "id":"jdcpcOfcwkTaskTypCd",   "name":"재판사무업무유형코드" },
        { "dataType":"text",    "id":"intgCsNmCd",            "name":"통합사건명코드" },
        { "dataType":"text",    "id":"intgCsNmDtlCd",         "name":"통합사건명상세코드" },
        { "dataType":"text",    "id":"ecdocChrctrDvsCd",      "name":"전자문서성격구분코드" },
        { "dataType":"text",    "id":"ecdocWrtMeansDvsCd",    "name":"전자문서작성방식구분코드" },
        { "dataType":"text",    "id":"ecdocPayTrgtYn",        "name":"전자문서납부대상여부" },
        { "dataType":"text",    "id":"csIdntyNeedYn",         "name":"사건확인필요여부" },
        { "dataType":"text",    "id":"elpEcdocUseYn",         "name":"전자문서사용여부" },
        { "dataType":"text",    "id":"elpFrmlWrtScrnUrl",     "name":"소송포털서식작성화면URL" },
        { "dataType":"text",    "id":"nxtStepScrnUrl",        "name":"다음단계화면URL" },
        { "dataType":"text",    "id":"wrtPsblUserTypCdCtt",   "name":"작성가능사용자유형코드내용" },
        { "dataType":"text",    "id":"elpFrmlWrtCrtrNeedYn",  "name":"서식작성기준필요여부" },
        { "dataType":"text",    "id":"ecdocWrtrDvsCd",        "name":"전자문서작성자구분코드" },
        { "dataType":"text",    "id":"csBasInfYn",            "name":"사건기본정보여부" },
        { "dataType":"text",    "id":"csDvsInqCrtrVal",       "name":"사건구분조회기준값" },
        { "dataType":"text",    "id":"cortCd",                "name":"법원코드" },
        { "dataType":"text",    "id":"csNo",                  "name":"사건번호" },
        { "dataType":"text",    "id":"tmprUserYn",            "name":"임시유저여부" },
        { "dataType":"text",    "id":"ecdocInptStepVal",      "name":"전자문서입력단계값" },
        { "dataType":"text",    "id":"csNm",                  "name":"사건명" },
        // tabInc 처리
        { "dataType":"text",    "id":"bChkCjs",               "name":"법무사여부체크" },
        { "dataType":"text",    "id":"bRgstryFlag",           "name":"등기사항증명서 입증/첨부서류 여부" },
        { "dataType":"text",    "id":"bIsCorpBlgt",           "name":"법인소속직원여부" },
        { "dataType":"text",    "id":"bAtstrRltn",            "name":"증인조사와 관계여부" },
        { "dataType":"text",    "id":"nccsEcdocYn",           "name":"비송신청서유무" },
        { "dataType":"text",    "id":"corpDlgtDocNm",         "name":"법인소속직원의 전자서명 관련 문서명" },
        { "dataType":"text",    "id":"docStatDvs",            "name":"문서상태구분" },
        { "dataType":"text",    "id":"elpEcdocNo",            "name":"전자문서번호" },
        { "dataType":"text",    "id":"bIsFirst",              "name":"화면최초로딩 여부" },
        { "dataType":"text",    "id":"bIsJGDcsnAply",         "name":"당사자 구분 관련변수(집행관련)" },
        { "dataType":"text",    "id":"isKaMyungYn",           "name":"카명여부" },
        { "dataType":"text",    "id":"bIsKsNccsFmrg",         "name":"가족관계등록비송 여부" },
        { "dataType":"text",    "id":"bIsKsNccsNglgf",        "name":"과태료/감치 여부" },
        { "dataType":"text",    "id":"dlvrblDvsCd",           "name":"송달물코드" },
        { "dataType":"text",    "id":"ecdocBndlNo",           "name":"전자문서묶음번호" },
        { "dataType":"text",    "id":"agntSrno",              "name":"대리인 일련번호" },
        { "dataType":"text",    "id":"btprtDvsCd",            "name":"당사자구분코드" },
        { "dataType":"text",    "id":"btprtSrno",             "name":"당사자 일련번호" },
        { "dataType":"text",    "id":"elctnLwstCertNo",       "name":"전자소송인증번호" },
        { "dataType":"text",    "id":"afrmdcSbmsnYn",         "name":"확약서제출관련" },
        { "dataType":"text",    "id":"indvAgntDocNm1",        "name":"개인대리인첨부서류1" },
        { "dataType":"text",    "id":"indvAgntDocNm2",        "name":"개인대리인첨부서류2" },
        { "dataType":"text",    "id":"cjsAgntYn",             "name":"법무사대리인 여부" },
        { "dataType":"text",    "id":"sbmsnCortNmLst",        "name":"제출법원명리스트" },
        { "dataType":"text",    "id":"grnshChkIntgCsNmLst",   "name":"제3채무자 필수입력사건명" },
        { "dataType":"text",    "id":"dcMultiValue",          "name":"지금명령신청 송달료 횟수관련" },
        { "dataType":"text",    "id":"enrrno",                "name":"주민등록번호" },
        { "dataType":"text",    "id":"bzno",                  "name":"사업자등록번호" },
        { "dataType":"text",    "id":"docmtNmnrId",           "name":"서류명의인 ID" },
        { "dataType":"text",    "id":"docmtNmnrNm",           "name":"서류명의인 이름" },
        { "dataType":"text",    "id":"docmtNmnrPrtcpnDvsCd",  "name":"서류명의인 참가인구분코드" },
        { "dataType":"text",    "id":"docmtNmnrAgntDvsCd",    "name":"서류명의인 대리인구분코드" },
        { "dataType":"text",    "id":"docmtNmnrDlvrplDvsCd",  "name":"서류명의인 송달처구분코드" },
        { "dataType":"text",    "id":"docmtNmnrDlvrplDvsNm",  "name":"서류명의인 송달처구분코드명" },
        { "dataType":"text",    "id":"reltDocId",             "name":"관련문서ID" },
        { "dataType":"text",    "id":"rplyElpUserId",         "name":"사실조회회보 관련 Id" },
        { "dataType":"text",    "id":"applApal",              "name":"상고/항고 관련" },
        { "dataType":"text",    "id":"aplfrmKndCd",           "name":"신청서종류코드" },
        { "dataType":"text",    "id":"aplfrmKndCdForCsIdnty", "name":"사건확인용 신청서종류코드" },
        { "dataType":"text",    "id":"dlvrplDvsCd",           "name":"송달처구분코드" },
        { "dataType":"text",    "id":"lwstRltnrYn",           "name":"제3자관련" },
        { "dataType":"text",    "id":"pveIssuYn",             "name":"수동발급여부" },
        { "dataType":"text",    "id":"lwstTaskTypNm",         "name":"소송유형 명" },
        { "dataType":"text",    "id":"wecCsYn",               "name":"전자독촉 서증관련" },
        { "dataType":"text",    "id":"pksMenuCd",             "name":"가사메뉴코드" },
        { "dataType":"text",    "id":"dlvrRgstNo",             "name":"송달등기번호" },
        { "dataType":"text",    "id":"elpCsNmDtlVal",         "name":"소송포털사건명상세값" },
        { "dataType":"text",    "id":"sflsEcdocYn",           "name":"나홀로소송관련여부" },
        { "dataType":"text",    "id":"execTrgtObjctCnt",      "name":"집행대상목적물수" },
        { "dataType":"text",    "id":"realRegYnTg",           "name":"부동산등록여부" },
        { "dataType":"text",    "id":"bGrp",                  "name":"업무그룹 존재여부" },
        { "dataType":"text",    "id":"bIsJaesimsinIntgScrn",  "name":"준재심신청서 통합화면 여부" },
        { "dataType":"text",    "id":"fstmCondCtt",           "name":"첫번째조건내용" },
        { "dataType":"text",    "id":"docmtNmnrDvsCd",        "name":"서류명의인구분코드" },
        { "dataType":"text",    "id":"ntznDvs",               "name":"공증구분" },
        { "dataType":"text",    "id":"eformYn",               "name":"이폼여부" },
        { "dataType":"text",    "id":"thrdptSbmsnYn",         "name":"제삼자제출여부" },
//        { "dataType":"text",    "id":"csNmForTitle",          "name":"타이틀 사건명" },
        { "dataType":"text",    "id":"fctInqRplySeq",         "name":"사실조회회신순번" },
  ];

  var dmaObj = psp.createDma(arrKeyInfo, sDataMapId, sScopeId);

    if ( null!=initData && 'object' == typeof initData ) { //  && 'object' == typeof initData
        if ( initData["elpEcdocNo"]            ) { dmaObj.set("elpEcdocNo",           initData["elpEcdocNo"]);}           //전자문서번호
        if ( initData["wrtStepNo"]             ) { dmaObj.set("wrtStepNo",            initData["wrtStepNo"]);}            //작성단계순번
        if ( initData["elpEcdocLclCd"]         ) { dmaObj.set("elpEcdocLclCd",        initData["elpEcdocLclCd"]);}        //전자문서대분류코드
        if ( initData["elpEcdocLclNm"]         ) { dmaObj.set("elpEcdocLclNm",        initData["elpEcdocLclNm"]);}        //전자문서대분류코드명
        if ( initData["elpEcdocMclCd"]         ) { dmaObj.set("elpEcdocMclCd",        initData["elpEcdocMclCd"]);}        //전자문서중분류코드
        if ( initData["elpEcdocMclNm"]         ) { dmaObj.set("elpEcdocMclNm",        initData["elpEcdocMclNm"]);}        //전자문서중분류코드명
        if ( initData["ofdocClCd"]             ) { dmaObj.set("ofdocClCd",            initData["ofdocClCd"]);}            //문건분류코드
        if ( initData["ofdocClNm"]             ) { dmaObj.set("ofdocClNm",            initData["ofdocClNm"]);}            //문건분류코드명
        if ( initData["elpEcdocLstSeq"]        ) { dmaObj.set("elpEcdocLstSeq",       initData["elpEcdocLstSeq"]);}       //전자문서목록순번
        if ( initData["docNm"]                 ) { dmaObj.set("docNm",                initData["docNm"]);}                //문서명
        if ( initData["ofdocDvsCd"]            ) { dmaObj.set("ofdocDvsCd",           initData["ofdocDvsCd"]);}           //문건구분코드
        if ( initData["elpFrmlNo"]             ) { dmaObj.set("elpFrmlNo",            initData["elpFrmlNo"]);}            //서식순번
        if ( initData["elctnLwstTaskTypCd"]    ) { dmaObj.set("elctnLwstTaskTypCd",   initData["elctnLwstTaskTypCd"]);}   //전자소송업무유형코드
        if ( initData["systmCd"]               ) { dmaObj.set("systmCd",              initData["systmCd"]);}              //시스템코드
        if ( initData["jdcpcOfcwkTaskTypCd"]   ) { dmaObj.set("jdcpcOfcwkTaskTypCd",  initData["jdcpcOfcwkTaskTypCd"]);}  //재판사무업무유형코드
        if ( initData["intgCsNmCd"]            ) { dmaObj.set("intgCsNmCd",           initData["intgCsNmCd"]);}           //통합사건명코드
        if ( initData["intgCsNmDtlCd"]         ) { dmaObj.set("intgCsNmDtlCd",        initData["intgCsNmDtlCd"]);}        //통합사건명상세코드
        if ( initData["ecdocChrctrDvsCd"]      ) { dmaObj.set("ecdocChrctrDvsCd",     initData["ecdocChrctrDvsCd"]);}     //전자문서성격구분코드
        if ( initData["ecdocWrtMeansDvsCd"]    ) { dmaObj.set("ecdocWrtMeansDvsCd",   initData["ecdocWrtMeansDvsCd"]);}   //전자문서작성방식구분코드
        if ( initData["ecdocPayTrgtYn"]        ) { dmaObj.set("ecdocPayTrgtYn",       initData["ecdocPayTrgtYn"]);}       //전자문서납부대상여부
        if ( initData["csIdntyNeedYn"]         ) { dmaObj.set("csIdntyNeedYn",        initData["csIdntyNeedYn"]);}        //사건확인필요여부
        if ( initData["elpEcdocUseYn"]         ) { dmaObj.set("elpEcdocUseYn",        initData["elpEcdocUseYn"]);}        //전자문서사용여부
        if ( initData["elpFrmlWrtScrnUrl"]     ) { dmaObj.set("elpFrmlWrtScrnUrl",    initData["elpFrmlWrtScrnUrl"]);}    //소송포털서식작성화면URL
        if ( initData["nxtStepScrnUrl"]        ) { dmaObj.set("nxtStepScrnUrl",       initData["nxtStepScrnUrl"]);}       //다음단계화면URL
        if ( initData["wrtPsblUserTypCdCtt"]   ) { dmaObj.set("wrtPsblUserTypCdCtt",  initData["wrtPsblUserTypCdCtt"]);}  //작성가능사용자유형코드내용
        if ( initData["elpFrmlWrtCrtrNeedYn"]  ) { dmaObj.set("elpFrmlWrtCrtrNeedYn", initData["elpFrmlWrtCrtrNeedYn"]);} //서식작성기준필요여부
        if ( initData["ecdocWrtrDvsCd"]        ) { dmaObj.set("ecdocWrtrDvsCd",       initData["ecdocWrtrDvsCd"]);}       //전자문서작성자구분코드
        if ( initData["csBasInfYn"]            ) { dmaObj.set("csBasInfYn",           initData["csBasInfYn"]);}           //사건기본정보여부
        if ( initData["csDvsInqCrtrVal"]       ) { dmaObj.set("csDvsInqCrtrVal",      initData["csDvsInqCrtrVal"]);}      //사건구분조회기준값
        if ( initData["cortCd"]                ) { dmaObj.set("cortCd",               initData["cortCd"]);}               //법원코드
        if ( initData["csNo"]                  ) { dmaObj.set("csNo",                 initData["csNo"]);}                 //사건번호
        if ( initData["tmprUserYn"]            ) { dmaObj.set("tmprUserYn",           initData["tmprUserYn"]);}           //임시유저여부
        if ( initData["ecdocInptStepVal"]      ) { dmaObj.set("ecdocInptStepVal",     initData["ecdocInptStepVal"]);}     //전자문서입력단계값
        if ( initData["csNm"]                  ) { dmaObj.set("csNm",                 initData["csNm"]);}                 //사건명
        // tabInc 처리
        if ( initData["bChkCjs"]               ) { dmaObj.set("bChkCjs",              initData["bChkCjs"]);}              //법무사여부체크
        if ( initData["bRgstryFlag"]           ) { dmaObj.set("bRgstryFlag",          initData["bRgstryFlag"]);}          //등기사항증명서 입증/첨부서류 여부
        if ( initData["bIsCorpBlgt"]           ) { dmaObj.set("bIsCorpBlgt",          initData["bIsCorpBlgt"]);}          //법인소속직원여부
        if ( initData["bAtstrRltn"]            ) { dmaObj.set("bAtstrRltn",           initData["bAtstrRltn"]);}           //증인조사와 관계여부
        if ( initData["nccsEcdocYn"]           ) { dmaObj.set("nccsEcdocYn",          initData["nccsEcdocYn"]);}          //비송신청서유무
        if ( initData["corpDlgtDocNm"]         ) { dmaObj.set("corpDlgtDocNm",        initData["corpDlgtDocNm"]);}        //법인소속직원의 전자서명 관련 문서명
        if ( initData["docStatDvs"]            ) { dmaObj.set("docStatDvs",           initData["docStatDvs"]);}           //문서상태구분
        if ( initData["elpEcdocNo"]            ) { dmaObj.set("elpEcdocNo",           initData["elpEcdocNo"]);}           //전자문서번호
        if ( initData["bIsFirst"]              ) { dmaObj.set("bIsFirst",             initData["bIsFirst"]);}             //화면최초로딩 여부
        if ( initData["bIsJGDcsnAply"]         ) { dmaObj.set("bIsJGDcsnAply",        initData["bIsJGDcsnAply"]);}        //당사자 구분 관련변수(집행관련)
        if ( initData["isKaMyungYn"]           ) { dmaObj.set("isKaMyungYn",          initData["isKaMyungYn"]);}          //카명여부
        if ( initData["bIsKsNccsFmrg"]         ) { dmaObj.set("bIsKsNccsFmrg",        initData["bIsKsNccsFmrg"]);}        //가족관계등록비송 여부
        if ( initData["bIsKsNccsNglgf"]        ) { dmaObj.set("bIsKsNccsNglgf",       initData["bIsKsNccsNglgf"]);}       //과태료/감치 여부
        if ( initData["dlvrblDvsCd"]           ) { dmaObj.set("dlvrblDvsCd",          initData["dlvrblDvsCd"]);}          //송달물코드
        if ( initData["ecdocBndlNo"]           ) { dmaObj.set("ecdocBndlNo",          initData["ecdocBndlNo"]);}          //전자문서묶음번호
        if ( initData["agntSrno"]              ) { dmaObj.set("agntSrno",             initData["agntSrno"]);}             //대리인 일련번호
        if ( initData["btprtDvsCd"]            ) { dmaObj.set("btprtDvsCd",           initData["btprtDvsCd"]);}           //당사자구분코드
        if ( initData["btprtSrno"]             ) { dmaObj.set("btprtSrno",            initData["btprtSrno"]);}            //당사자 일련번호
        if ( initData["elctnLwstCertNo"]       ) { dmaObj.set("elctnLwstCertNo",      initData["elctnLwstCertNo"]);}      //전자소송인증번호
        if ( initData["afrmdcSbmsnYn"]         ) { dmaObj.set("afrmdcSbmsnYn",        initData["afrmdcSbmsnYn"]);}        //확약서제출관련
        if ( initData["indvAgntDocNm1"]        ) { dmaObj.set("indvAgntDocNm1",       initData["indvAgntDocNm1"]);}       //개인대리인첨부서류1
        if ( initData["indvAgntDocNm2"]        ) { dmaObj.set("indvAgntDocNm2",       initData["indvAgntDocNm2"]);}       //개인대리인첨부서류2
        if ( initData["cjsAgntYn"]             ) { dmaObj.set("cjsAgntYn",            initData["cjsAgntYn"]);}            //법무사대리인 여부
        if ( initData["sbmsnCortNmLst"]        ) { dmaObj.set("sbmsnCortNmLst",       initData["sbmsnCortNmLst"]);}       //제출법원리스트
        if ( initData["grnshChkIntgCsNmLst"]   ) { dmaObj.set("grnshChkIntgCsNmLst",  initData["grnshChkIntgCsNmLst"]);}  //제3채무자 필수입력사건명
        if ( initData["dcMultiValue"]          ) { dmaObj.set("dcMultiValue",         initData["dcMultiValue"]);}         //지금명령신청 송달료 횟수관련
        if ( initData["enrrno"]                ) { dmaObj.set("enrrno",               initData["enrrno"]);}               //주민등록번호
        if ( initData["bzno"]                  ) { dmaObj.set("bzno",                 initData["bzno"]);}                 //사업자등록번호
        if ( initData["docmtNmnrId"]           ) { dmaObj.set("docmtNmnrId",          initData["docmtNmnrId"]);}          //서류명의인 ID
        if ( initData["docmtNmnrNm"]           ) { dmaObj.set("docmtNmnrNm",          initData["docmtNmnrNm"]);}          //서류명의인 이름
        if ( initData["docmtNmnrPrtcpnDvsCd"]  ) { dmaObj.set("docmtNmnrPrtcpnDvsCd", initData["docmtNmnrPrtcpnDvsCd"]);} //서류명의인 참가인구분코드
        if ( initData["docmtNmnrAgntDvsCd"]    ) { dmaObj.set("docmtNmnrAgntDvsCd",   initData["docmtNmnrAgntDvsCd"]);}   //서류명의인 대리인구분코드
        if ( initData["docmtNmnrDlvrplDvsCd"]  ) { dmaObj.set("docmtNmnrDlvrplDvsCd", initData["docmtNmnrDlvrplDvsCd"]);} //서류명의인 송달처구분코드
        if ( initData["docmtNmnrDlvrplDvsNm"]  ) { dmaObj.set("docmtNmnrDlvrplDvsNm", initData["docmtNmnrDlvrplDvsNm"]);} //서류명의인 송달처구분코드명
        if ( initData["reltDocId"]             ) { dmaObj.set("reltDocId",            initData["reltDocId"]);}            //관련문서ID
        if ( initData["rplyElpUserId"]         ) { dmaObj.set("rplyElpUserId",        initData["rplyElpUserId"]);}        //사실조회회보 관련 Id
        if ( initData["applApal"]              ) { dmaObj.set("applApal",             initData["applApal"]);}             //상고/항고 관련
        if ( initData["aplfrmKndCd"]           ) { dmaObj.set("aplfrmKndCd",          initData["aplfrmKndCd"]);}          //신청서종류코드
        if ( initData["aplfrmKndCdForCsIdnty"] ) { dmaObj.set("aplfrmKndCdForCsIdnty",initData["aplfrmKndCdForCsIdnty"]);}//신청서종류코드(사건확인 화면용)
        if ( initData["dlvrplDvsCd"]           ) { dmaObj.set("dlvrplDvsCd",          initData["dlvrplDvsCd"]);}          //송달처구분코드
        if ( initData["lwstRltnrYn"]           ) { dmaObj.set("lwstRltnrYn",          initData["lwstRltnrYn"]);}          //제3자관련
        if ( initData["pveIssuYn"]             ) { dmaObj.set("pveIssuYn",            initData["pveIssuYn"]);}            //수동발급여부
        if ( initData["lwstTaskTypNm"]         ) { dmaObj.set("lwstTaskTypNm",        initData["lwstTaskTypNm"]);}        //소송유형 명
        if ( initData["wecCsYn"]               ) { dmaObj.set("wecCsYn",              initData["wecCsYn"]);}              //전자독촉 서증관련
        if ( initData["pksMenuCd"]             ) { dmaObj.set("pksMenuCd",            initData["pksMenuCd"]);}            //가사메뉴코드
        if ( initData["dlvrRgstNo"]            ) { dmaObj.set("dlvrRgstNo",           initData["dlvrRgstNo"]);}           //송달등기번호
        if ( initData["elpCsNmDtlVal"]         ) { dmaObj.set("elpCsNmDtlVal",        initData["elpCsNmDtlVal"]);}        //소송포털사건명상세값
        if ( initData["sflsEcdocYn"]           ) { dmaObj.set("sflsEcdocYn",          initData["sflsEcdocYn"]);}          //나홀로소송관련여부
        if ( initData["execTrgtObjctCnt"]      ) { dmaObj.set("execTrgtObjctCnt",     initData["execTrgtObjctCnt"]);}     //집행대상목적물수
        if ( initData["realRegYnTg"]           ) { dmaObj.set("realRegYnTg",          initData["realRegYnTg"]);}          //부동산등록여부
        if ( initData["bGrp"]                  ) { dmaObj.set("bGrp",                 initData["bGrp"]);}                 //업무그룹 존재여부
        if ( initData["bIsJaesimsinIntgScrn"]  ) { dmaObj.set("bIsJaesimsinIntgScrn", initData["bIsJaesimsinIntgScrn"]);} //준재심신청서 통합화면 여부
        if ( initData["fstmCondCtt"]           ) { dmaObj.set("fstmCondCtt",          initData["fstmCondCtt"]);}          //첫번째조건내용
        if ( initData["docmtNmnrDvsCd"]        ) { dmaObj.set("docmtNmnrDvsCd",       initData["docmtNmnrDvsCd"]);}       //서류명의인구분코드
        if ( initData["ntznDvs"]               ) { dmaObj.set("ntznDvs",              initData["ntznDvs"]);}              //공증구분
        if ( initData["eformYn"]               ) { dmaObj.set("eformYn",              initData["eformYn"]);}              //이폼여부
        if ( initData["thrdptSbmsnYn"]         ) { dmaObj.set("thrdptSbmsnYn",        initData["thrdptSbmsnYn"]);}        //제삼자제출여부
//        if ( initData["csNmForTitle"]          ) { dmaObj.set("csNmForTitle",         initData["csNmForTitle"]);}         //타이틀 사건명
        if ( initData["fctInqRplySeq"]         ) { dmaObj.set("fctInqRplySeq",        initData["fctInqRplySeq"]);}        //사실조회회신순번
    }
  return dmaObj;
}
/**
 * 서류에서 공통적으로 사용하는 'dlt_steps' 데이터리스트 객체를 생성하고 반환
 *
 * @param   dltId    dlt객체의 ID문자열 (디폴트) "dlt_steps"
 * @param   scopeId  dlt객체의 스코프 (디폴트) "mf_pfwork"
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.createDltSteps = function(dltId, scopeId) {
    var sDataListId = scutilo.isEmpty(dltId)   ? "dlt_steps" : dltId;
    var sScopeId    = psp.getScopeId(scopeId); //scutilo.isEmpty(scopeId) ? "mf_pfwork" : scopeId;
    var arrColInfo = [
        { "dataType":"number",  "id":"preStep",         "name":"전단계구분" },
        { "dataType":"number",  "id":"stepNo",          "name":"단계순번" },
        { "dataType":"text",    "id":"stepName",        "name":"단계명" },
        { "dataType":"text",    "id":"pgmId",           "name":"프로그램ID" },
        { "dataType":"text",    "id":"stepCmptnYn",     "name":"단계완료여부" }
    ];

    var dltObj = psp.createDlt(arrColInfo, sDataListId, sScopeId)
    return dltObj;
}

/**
 * 서류에서 공통적으로 사용하는 '서류기본정보조회' submission 객체를 동적으로 생성하여 반환
 *
 * (디폴트1) encoding  = "utf-8"
 * (디폴트2) mediatype = "application/json"
 * (디폴트3) mode      = "asynchronous"
 *
 * @param objOpt    서브미션 옵션설정(객체) (참고:psp.createSbm)
 * @param sbmId     submission 객체의 ID (디폴트)
 * @param ref       요청데이터 조건표현식 (디폴트) 'data:json,dma_docmt'
 * @param target    응답데이터 조건표현식 (디폴트) 'data:json,[{"id":"dma_docmt","key":"data.dma_docmt"},{"id":"dlt_steps","key":"data.dlt_steps"}]'
 * @param action    서비스 URI (디폴트) '/psp/pspLawDocMain/selectDocmtBas.on'
 * @param scopeId   스코프ID (디폴트) "mf_pfwork"
 * @param doneHandler  완료처리함수 (디폴트) 'scwin.selectDocmtBasDone' (참고) {script type="javascript" ev:event="xforms-submit-done"} 에 대응하는 함수
 * @see   com.createSubmission(options)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.createSbmDocBas = function(objOpt, sbmId, ref, target, action, scopeId, doneHandler) {
    var sSbmId      = scutilo.isEmpty(sbmId)   ? "sbm_selectDocmtBas" : sbmId;
    var sRef        = scutilo.isEmpty(ref)     ? "data:json,dma_docmt" : ref;
    var sTarget     = scutilo.isEmpty(target)  ? 'data:json,[{"id":"dma_docmt","key":"data.dma_docmt"},{"id":"dlt_steps","key":"data.dlt_steps"}]' : target;
    var sAction     = scutilo.isEmpty(action)  ? "/psp/pspLawDocMain/selectDocmtBas.on" : action;
    var sScopeId    = psp.getScopeId(sScopeId);
    var sDoneHndlr  = null;

    // 완료처리 핸들러가 지정되지 않았고, 옵션에도 없으면 (디폴트) 'scwin.selectDocmtBasDone' 지정함.
    if ( null==doneHandler || scutilo.isEmpty(doneHandler) ) {
        if ( null==objOpt || null==objOpt["submitDoneHandler"] || scutilo.isEmpty(objOpt["submitDoneHandler"]) ) {
            sDoneHndlr  = sSbmId.replace("sbm_", "scwin.") + "Done"; //(예) "scwin.selectDocmtBasDone" ◀ (sbmId) "sbm_selectDocmtBas"
        }
    }

    var sbmObj = psp.createSbm(objOpt, sSbmId, sRef, sTarget, sAction, sScopeId, sDoneHndlr);

    return sbmObj;
}

/**
 * 서류에서 공통적으로 사용하는
 *  1. dma_docmt 객체 생성
 *  2. dlt_steps 객체 생성
 *  3. sbm_selectDocmtBas 객체 생성
 *  4. 위 객체 반환

 *
 * @param oDmaOpt   dma_docmt 객체 생성용 옵션
 * @param oDltOpt   dlt_steps 객체 생성용 옵션
 * @param oSbmOpt   sbm_selectDocmtBas 객체 생성 옵션
 * @return 생선된 객체 { "dma": 객체, "dlt": 객체, "sbm": 객체 }
 * @see    createSbmDocBas(options)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.init_doc_objs = function(oDmaOpt, oDltOpt, oSbmOpt) {
    var dmaId = "dma_docmt";
    var scopeId = null;
    var initData = null;
    if (null!=oDmaOpt && scutilo.isNotEmpty(oDmaOpt["dmaId"])) { dmaId = oDmaOpt["dmaId"]; }
    if (null!=oDmaOpt && scutilo.isNotEmpty(oDmaOpt["scopeId"])) { scopeId = psp.getScopeId(oDmaOpt["scopeId"]); }
    if (null!=oDmaOpt && null!=oDmaOpt["initData"]) { initData = oDmaOpt["initData"]; }

    // #1. dma_docmt 객체 생성
    var dmaDocmt = pspdoc.createDmaDocmt(dmaId, scopeId, initData); //

    // #2. dlt_steps 객체 생성
    var dltId = "dlt_steps";
    if (null!=oDltOpt && scutilo.isNotEmpty(oDltOpt["dltId"])) { dltId = oDltOpt["dltId"]; }
    if (null!=oDltOpt && scutilo.isNotEmpty(oDltOpt["scopeId"])) { scopeId = psp.getScopeId(oDltOpt["scopeId"]); }

    var dltSteps = pspdoc.createDltSteps(dltId, scopeId);

    // #3. sbm_selectDocmtBas 객체 생성
    var sbmId  = null!=oSbmOpt && scutilo.isNotEmpty(oSbmOpt["sbmId"])  ? oSbmOpt["sbmId"]  : null;
    var ref    = null!=oSbmOpt && scutilo.isNotEmpty(oSbmOpt["ref"])    ? oSbmOpt["ref"]    : null;
    var target = null!=oSbmOpt && scutilo.isNotEmpty(oSbmOpt["target"]) ? oSbmOpt["target"] : null;
    var action = null!=oSbmOpt && scutilo.isNotEmpty(oSbmOpt["action"]) ? oSbmOpt["action"] : null;
    var doneHandler = null!=oSbmOpt && null!=oSbmOpt["doneHandler"] ? oSbmOpt["doneHandler"] : null;
    if (null!=oSbmOpt && scutilo.isNotEmpty(oSbmOpt["scopeId"])) { scopeId = psp.getScopeId(oSbmOpt["scopeId"]); }

    // 동기방식으로 변경
    var option = Object.assign({}, oSbmOpt);
    option["mode"] = "synchronous";

    var sbmBas = pspdoc.createSbmDocBas(option, sbmId, ref, target, action, scopeId, doneHandler);

    var objs = {
        "dma": dmaDocmt,
        "dlt": dltSteps,
        "sbm": sbmBas,
    };

    return objs;
}


/**
 * 서류명 세팅 : (형식) [서류시스템명] - [서류제목]
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.01.  손수영       [NELS]최초 생성
 *  2024.11.19.  임병열       [CELS]형사보호서류 메뉴명 로직 추가
 * ============= ============ ==========================
 */
pspdoc.getDocTitle = function(param) {
//  if(param.get("ofdocDvsCd")==psp.C.SINSA) {
//      return param.get("elpEcdocLclNm") + " - " + param.get("csNmForTitle");
//  }
	if (psp.C.SO_KIND_PHB == param.get("elctnLwstTaskTypCd")) {
		return param.get("elpEcdocMclNm") + " - " + param.get("docNm");
	} else {
		return param.get("elpEcdocLclNm") + " - " + param.get("docNm");
	}
}

/**
 * 서류명의인 아코디언 URL 가져오기
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.09.08.  오혜인       [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.getDocmtNmnrUrl = function() {
    var dma_docmt = psp.componentById("dma_docmt", "pfwork");

    //---------------------------
    // # 비회원여부에 따라 서류명의인 또는 제출인 url 정의
    //---------------------------
    var docmtNmnrUrl = "/psp/ui/pspa00/PSPA0FM02.xml";
    if(dma_docmt.get("tmprUserYn") == "N"){
        docmtNmnrUrl = "/psp/ui/pspa00/PSPA0FM01.xml";
    }

    return docmtNmnrUrl;
}



/**
 * 소송포털전자문서번호 채번
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.07.  손수영       [NELS]최초 생성
 *  2023.08.01   이희정       requestData - intgCsNmCd, csNm 추가
 * ============= ============ ==========================
 */
pspdoc.selectElpEcdocNo = function() {
    var elpEcdocNo = null;
    var url = psp.CONTEXT_ROOT + "/pspACom/selectElpEcdocNo.on";
    var dma_docmt = psp.componentById("dma_docmt", "pfwork");

    var pEcdocRegDvsCd = "01"; //전자문서등록구분코드 (01: 직접작성, 02: 나홀로작성)
    var pSflsEcdocYn = "N"; //나홀로소송전자문서여부
    if(dma_docmt.get("sflsEcdocYn") == "Y"){
        pEcdocRegDvsCd = "02";
        pSflsEcdocYn = "Y";
    }

    var dlgtrDvsCtt = "";
    if("" != dma_docmt.get("docmtNmnrNm")) {
        dlgtrDvsCtt = dma_docmt.get("docmtNmnrId")+","+dma_docmt.get("docmtNmnrNm")+","+dma_docmt.get("docmtNmnrPrtcpnDvsCd")+","+dma_docmt.get("docmtNmnrAgntDvsCd")
        +","+dma_docmt.get("docmtNmnrDlvrplDvsCd")+","+dma_docmt.get("docmtNmnrDlvrplDvsNm")+","+dma_docmt.get("afrmdcSbmsnYn")
        // 25-02-27 누락된 위임인팝업에서 넘겨주는 파라미터 추가
        +","+dma_docmt.get("btprtDvsCd")+","+dma_docmt.get("btprtSrno")+","+dma_docmt.get("agntSrno")
        +","+dma_docmt.get("elctnLwstCertNo")+","+dma_docmt.get("enrrno")+","+dma_docmt.get("bzno")
        ;
    }

    com.executeAjax({
        action : url,
        mode : "synchronous",
        mediatype : gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData : JSON.stringify({
            //기본 서류정보 세팅
            elctnLwstTaskTypCd : dma_docmt.get("elctnLwstTaskTypCd"),
            systmCd : dma_docmt.get("systmCd"),
            docNm : dma_docmt.get("docNm"),
            ofdocDvsCd : dma_docmt.get("ofdocDvsCd"),
            elpFrmlNo : dma_docmt.get("elpFrmlNo"),
            ecdocWrtrDvsCd : dma_docmt.get("ecdocWrtrDvsCd"),
            ecdocPayTrgtYn : dma_docmt.get("ecdocPayTrgtYn"),
            ecdocChrctrDvsCd : dma_docmt.get("ecdocChrctrDvsCd"),
            elpEcdocLclCd : dma_docmt.get("elpEcdocLclCd"),
            elpEcdocMclCd : dma_docmt.get("elpEcdocMclCd"),
            ofdocClCd : dma_docmt.get("ofdocClCd"),
            elpEcdocLstSeq : dma_docmt.get("elpEcdocLstSeq"),
            jdcpcOfcwkTaskTypCd : dma_docmt.get("jdcpcOfcwkTaskTypCd"),
            csNo : dma_docmt.get("csNo"),
            cortCd : dma_docmt.get("cortCd"),
            intgCsNmCd : dma_docmt.get("intgCsNmCd"),
            csNm : dma_docmt.get("csNm"),
            dlvrplDvsCd : dma_docmt.get("dlvrplDvsCd"), //송달처구분코드 추가
            dlgtrDvsCtt : dlgtrDvsCtt, //위임인 서류명의인 추가
            //기본 사건정보 세팅
            //cortCd : dma_mainEcdocCaseBaseIf.get("cortCd"),
            //csNo : dma_mainEcdocCaseBaseIf.get("csNo"),
            //csDvsCd : dma_mainEcdocBase.get("csDvsCd"),

            //기본 데이터 세팅
            docStatCd : "1", //작성중
            dlvrRgstNo : dma_docmt.get("dlvrRgstNo"),
            sflsEcdocYn : pSflsEcdocYn,
            nccsEcdocYn : "N",
            pratchExecPrcdTrnsfYn : "N",
            giveOrdAplfrmBtcYn : "N",
            ecdocRegDvsCd : pEcdocRegDvsCd,
            thrdptSbmsnYn : dma_docmt.get("thrdptSbmsnYn"), //제삼자제출여부 추가
            fctInqRplySeq : dma_docmt.get("fctInqRplySeq"), // 사실조회회신순번 추가 (25-03-02)
        }),

        success : function(_data) {
            elpEcdocNo = _data.responseJSON.data.elpEcdocNo;
            if(scutilo.isNotEmpty(elpEcdocNo)) dma_docmt.set("bIsFirst", false);
        },
    });

    return elpEcdocNo;
}

/**
 * 문건코드에 따라서 문서명을 직접 입력해야 하는지 판단한다.
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.10.  손수영         [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.docNmInputYn = function(ofdocDvsCd) {
    var inputSize = psp.C.INPUTYN.length;
      for (var i = 0; i < inputSize; i++) {
        if (psp.C.INPUTYN[i] == ofdocDvsCd) {
          return true;
        }
      }
      return false;
}

/**
 * 자주 찾는 서류 목록 렌더링(서류제출 메뉴 전용)
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.15.   서인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.setBmrkDocList = function(vDlt_ctgDocLst){
    var options = {};
    options.sortIndex = "bmrkIndctTurn";
    options.sortOrder = "1";
    vDlt_ctgDocLst.multisort (options);

    var ctgCnt = vDlt_ctgDocLst.getRowCount();
    var bmrkFlag = false;
    var bmrkAncIdx = 0;

    for(var i=0; i<ctgCnt; i++){

        var rowJSON = vDlt_ctgDocLst.getRowJSON(i);

        var vElpEcdocLclCd      = rowJSON.elpEcdocLclCd;      // 소송포털전자문서대분류코드
        var vElpEcdocMclCd      = rowJSON.elpEcdocMclCd;      // 소송포털전자문서중분류코드
        var vOfdocClCd          = rowJSON.ofdocClCd;          // 문건분류코드
        var vElpEcdocLstSeq     = rowJSON.elpEcdocLstSeq;     // 소송포털전자문서목록순번
        var vNxtStepScrnUrl     = rowJSON.nxtStepScrnUrl;     // 다음단계url
        var vEcdocWrtMeansDvsCd = rowJSON.ecdocWrtMeansDvsCd; // 전자문서작성방식구분코드(01:E-FORM, 02:파일첨부, 03:모두가능)

        // 자주 찾는 서류 목록 렌더링
        if('Y' == rowJSON.bmrkEcdocYn){
            if(!bmrkFlag){
                bmrkFlag = true;
                gen_bmrk.insertChild(); // 자주찾기 박스 생성
                var vSpn_bmrkTitl = gen_bmrk.getChild(0, "spn_bmrkTitl");
                var lastTitlStr = " 서류"
                if(rowJSON.elpEcdocMclNm.endsWith("서류")){
                    lastTitlStr = "";
                }
                vSpn_bmrkTitl.setValue("자주 찾는 " +rowJSON.elpEcdocMclNm+ lastTitlStr); // 자주찾는 **** 서류
            }
            if(bmrkFlag){
                var vGen_bmrkDtl = gen_bmrk.getChild(0, "gen_bmrkDtl");
                bmrkAncIdx = vGen_bmrkDtl.insertChild();
                var vAnc_bmrkAnc = vGen_bmrkDtl.getChild(bmrkAncIdx, "anc_bmrkAnc");
                var vAnc_bmrkAncId = vAnc_bmrkAnc.getID();
                vAnc_bmrkAnc.setAttributeNode("href", "javascript:mvmnNxtStep('"+vElpEcdocLclCd+"','"+vElpEcdocMclCd+"','"+vOfdocClCd+"','"+vElpEcdocLstSeq+"','"+vNxtStepScrnUrl+"','"+vAnc_bmrkAncId+"');");
                var vSpn_bmrk = vGen_bmrkDtl.getChild(bmrkAncIdx, "spn_bmrk");
                vSpn_bmrk.setValue(rowJSON.bmrkDocNm);

                // Eform 아이콘 설정
                var imgEBmrk = vGen_bmrkDtl.getChild(bmrkAncIdx, "img_eBmrk");
                if (imgEBmrk != null && typeof imgEBmrk === "object") {
                    imgEBmrk.hide();
                    if("01" == vEcdocWrtMeansDvsCd || "03" == vEcdocWrtMeansDvsCd){
                        imgEBmrk.show("");
                    }
                }
            }
        }
    }

    // sort 초기화
    vDlt_ctgDocLst.clearSort();
}

/**
 * 서류 목록 렌더링(서류제출 메뉴 전용)
 *
 * @param vDlt_ctgDocLst
 * @param {object} addParamOption
 *                 {
 *                  "searchKeyword": 서류명 검색어 (선택) (띄어쓰기는 무시하고 검색)
 *                 }
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.28.   서인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.setDocList = function(vDlt_ctgDocLst, addParamOption) {


	// 추가옵션 값 세팅
	let searchKeyword = "";
	if (addParamOption != null && typeof addParamOption === "object") {
		if (scutilo.isNotEmpty(addParamOption["searchKeyword"])) {
			searchKeyword = addParamOption["searchKeyword"];
		}
	}

	// 화면 초기화
    if ($p.getComponentById("gen_area") != null && typeof $p.getComponentById("gen_area").removeAll === "function") {
    	$p.getComponentById("gen_area").removeAll();
    }
    if ($p.getComponentById("gen_docDesc") != null && typeof $p.getComponentById("gen_docDesc").removeAll === "function") {
    	$p.getComponentById("gen_docDesc").removeAll();
    }
    if ($p.getComponentById("gen_docDtl") != null && typeof $p.getComponentById("gen_docDtl").removeAll === "function") {
    	$p.getComponentById("gen_docDtl").removeAll();
    }

    var ctgCnt = vDlt_ctgDocLst.getRowCount();
    var ctgCd = ""; // 카테고리(문건분류코드)
    var ctgPos = 0;

    for(var i=0; i<ctgCnt; i++){

        var rowJSON = vDlt_ctgDocLst.getRowJSON(i);

        var vElpEcdocLclCd      = rowJSON.elpEcdocLclCd;      // 소송포털전자문서대분류코드
        var vElpEcdocMclCd      = rowJSON.elpEcdocMclCd;      // 소송포털전자문서중분류코드
        var vOfdocClCd          = rowJSON.ofdocClCd;          // 문건분류코드
        var vElpEcdocLstSeq     = rowJSON.elpEcdocLstSeq;     // 소송포털전자문서목록순번
        var vNxtStepScrnUrl     = rowJSON.nxtStepScrnUrl;     // 사건확인필요여부
        var vEcdocWrtMeansDvsCd = rowJSON.ecdocWrtMeansDvsCd; // 전자문서작성방식구분코드(01:E-FORM, 02:파일첨부, 03:모두가능)
        var vDocNm              = rowJSON.docNm;

        // 서류명검색 필터링
        if (scutilo.isNotEmpty(searchKeyword)) { // 검색어 param이 있는 경우에만 필터링
        	if (!vDocNm.replace(/\s+/g, "").includes(searchKeyword.replace(/\s+/g, ""))) { // 띄어쓰기 무시하고 검색
        		continue;
        	}
        }

        // 서류 목록 렌더링
        if(i==0 || ctgCd != vOfdocClCd)
        {
            ctgCd = vOfdocClCd;
            ctgPos++;
            gen_area.insertChild(); // 카테고리 시작
            var vSpn_docTitle = gen_area.getChild(ctgPos-1, "spn_docTitle"); // 상단 카테고리 명
            vSpn_docTitle.setValue(rowJSON.ofdocClNm);
            if(!scutilo.isEmpty(rowJSON.ecdocClDscrCtt)){
                var vGen_docDesc = gen_area.getChild(ctgPos-1, "gen_docDesc");
                var tmpIdx = vGen_docDesc.insertChild();
                var vSpn_docDesc = vGen_docDesc.getChild(tmpIdx, "spn_docDesc");
                vSpn_docDesc.setValue(rowJSON.ecdocClDscrCtt);
            }
        }
        var vGen_docDtl = gen_area.getChild(ctgPos-1, "gen_docDtl");
        docAncIdx = vGen_docDtl.insertChild();
        var vAnc_docAnc = vGen_docDtl.getChild(docAncIdx, "anc_docAnc");
        var vAnc_docAncId = vAnc_docAnc.getID();
        vAnc_docAnc.setAttributeNode("href", "javascript:mvmnNxtStep('"+vElpEcdocLclCd+"','"+vElpEcdocMclCd+"','"+vOfdocClCd+"','"+vElpEcdocLstSeq+"','"+vNxtStepScrnUrl+"','"+vAnc_docAncId+"');");
        var vSpn_doc = vGen_docDtl.getChild(docAncIdx, "spn_doc");
        vSpn_doc.setValue(rowJSON.docNm);
        //spn_docDesc <- ecdocClDscrCtt

        // Eform 아이콘 설정
        var imgE = vGen_docDtl.getChild(docAncIdx, "img_e");
        if (imgE != null && typeof imgE === "object") {
            imgE.hide();
            if("01" == vEcdocWrtMeansDvsCd || "03" == vEcdocWrtMeansDvsCd){
                imgE.show("");
            }
        }

        // 제증명 수동발급 아이콘 설정
        var imgSu = vGen_docDtl.getChild(docAncIdx, "img_su");
        if (imgSu != null && typeof imgSu === "object") {
            imgSu.hide();
            if (rowJSON["thrtmCondCtt"] === psp.C.THRTM_PVE) {
                imgSu.show("");
            }
        }
    }
    ibx_docmtSrch.setMaxByteLength(100);
    // ibx_docmtSrch.focus(); // TODO 확인 필요
}

/**
 * 문서목록에서 매칭되는 문서정보 반환
 *
 * 조회하지 못할 경우 빈 객체를 return한다.
 *
 * @param {docLstObjArr(문서목록객체배열), elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq}
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.30.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.getMatchedDocInf = function(docLstObjArr, elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq) {
    try {
        if (docLstObjArr == null || typeof docLstObjArr !== 'object') {
            return {};
        }

        // 필수 param 체크
        const mandatoryParams = [elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq];
        for (mandatoryParam of mandatoryParams) {
            if (mandatoryParam == null || String(mandatoryParam).trim() == "") {
                _error("pspdoc.getMatchedDocInf 필수 param 미존재");
                return {};
            }
        }

        // 매칭되는 객체 찾기
        let result = {};
        for (const docLstObj of docLstObjArr) {
            if (docLstObj.elpEcdocLclCd == elpEcdocLclCd
             && docLstObj.elpEcdocMclCd == elpEcdocMclCd
             && docLstObj.ofdocClCd == ofdocClCd
             && docLstObj.elpEcdocLstSeq == elpEcdocLstSeq
            ) {
                result = JSON.parse(JSON.stringify(docLstObj));
                break;
            }
        }

        return result;
    } catch(e) {
    	_error("pspdoc.getMatchedDocInf");
        _debug("pspdoc.getMatchedDocInf", e.stack);
        return {};
    }
}

/**
 * 링크 클릭시 서류작성다음화면 이동(서류제출 메뉴 전용)
 *
 * 해당 메소드 실행 시 dma_docmt를 새로 생성하므로 dma_docmt를 사용하는 화면에서 호출 시에는 주의한다.
 *
 * @param {elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq, nxtStepScrnUrl, addParamObj?}
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.03.   서인호        [NELS]최초 생성
 *  2024.11.20.   백인호        송달처구분코드 추가로 전달
 * ============= ============ ==========================
 */
pspdoc.mvmnNxtStep = async function(elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq, nxtStepScrnUrl, addParamObj) {
    // 필수 param 체크
    const mandatoryParams = [elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq, nxtStepScrnUrl];
    for (mandatoryParam of mandatoryParams) {
        if (mandatoryParam == null || String(mandatoryParam).trim() == "") {
            _error("pspdoc.mvmnNxtStep 필수 param 미존재");
            return true;
        }
    }

    // 추가 param
    if (addParamObj == null || typeof addParamObj !== 'object') addParamObj = {};
    const cortCd = addParamObj?.["cortCd"] ?? "";
    const csNo = addParamObj?.["csNo"] ?? "";
    const dlvrplDvsCd = addParamObj?.["dlvrplDvsCd"] ?? "";
    const pksMenuCd = addParamObj?.["pksMenuCd"] ?? "";
    const intgCsNmDtlCd = addParamObj?.["intgCsNmDtlCd"] ?? "";
    const compId = addParamObj?.["compId"] ?? "";

    // 본 함수 호출한 컴포넌트
    let comp = null;
    try {
        if (scutilo.isNotEmpty(compId)) {
            comp = $p.getComponentById(compId);
        }
    } catch(e) {
        _error("pspdoc.mvmnNxtStep", "본 함수 호출한 컴포넌트");
        _debug("pspdoc.mvmnNxtStep", "본 함수 호출한 컴포넌트", e.stack);
    }


    // 모바일웹인 경우 서류화면이동 제한(@2023-12)
    if ( true==psp.env.isMobileWeb() ) {
        // (참조메시지) C_0104: "모바일앱(App) 설치후 사용할 수 있는 메뉴(화면)입니다.\n앱(App) 설치를 진행하시겠습니까?"
        var mWebMsg = psp.getRestrictMenuMessageOnMobWeb(null, nxtStepScrnUrl);
        _debug("[doc#m.nxt.s] RestrictMenuMessageOnMobWeb :", mWebMsg);
        if ( scutilo.isNotEmpty(mWebMsg) ) {
            scutilo.showMsg(scglblo.MSG.INFO, mWebMsg);
            return false; //서류 화면이동을 처리하지 않음
        }
    }

    // 서류작성화면 이동 validate (메시지 출력)
    try {
        if (!await pspdoc.validateNxtStep(elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq, nxtStepScrnUrl, addParamObj)) {
            return false;
        };
    } catch(e) {
        _error("pspdoc.mvmnNxtStep", "pspdoc.validateNxtStep");
        _debug("pspdoc.mvmnNxtStep", "pspdoc.validateNxtStep", e.stack);
        scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "서류작성화면 유효성 검사"));
        return false;
    }

    // dma_mvmnNxtStep 화면 이동 위한 데이터맵 초기화
    pspdoc.initDmaMvmnNxtStep({
    	elpEcdocLclCd: elpEcdocLclCd,
    	elpEcdocMclCd: elpEcdocMclCd,
    	ofdocClCd: ofdocClCd,
    	elpEcdocLstSeq: elpEcdocLstSeq,
    	nxtStepScrnUrl: nxtStepScrnUrl,
    	cortCd: cortCd,
    	csNo: csNo,
    	dlvrplDvsCd: dlvrplDvsCd,
    	pksMenuCd: pksMenuCd,
    	intgCsNmDtlCd: intgCsNmDtlCd,
    	compId: compId,
    });

    // 화면 이동
    if(psp.C.MCL_CL_CD_RPLYDC == elpEcdocMclCd){ // 회신서등제출 - 비회원용 문서는 로그인체크를 하지 않음
    	pspdoc.loadNxtStepPageByDma();
    } else {
        var uidTyp = psp.getSession("elpUserId,loginType");
        var objIdTp = null;
        let loginType = "";
        try {
            var arr = uidTyp.split(",");
            objIdTp = {"elpUserId":arr[0], "loginType":arr[1]};
            loginType = arr[1];
        }
         catch(e) {
            objIdTp = null;
        }
        _info("[doc#m.nxt.s] IdTp :", objIdTp);

        // toCertLogin 추가 param 설정
        let toCertLoginAddParamObj = {};
        if (comp != null && typeof comp === 'object') {
            toCertLoginAddParamObj["comp"] = comp;
        }

        // (return) 세션이 없는 경우 return false
        if (scutilo.isEmpty(uidTyp)) {
            // 로그인 체크
            psp.toCertLogin(true, toCertLoginAddParamObj);
            return false;
        }

        // 비회원 서류제출 문서 체크 및 세션 종료, 로그인 체크
        var uid = psp.getSession();
        _debug("[doc#m.nxt.s] uid :", uid);
        _debug("[doc#m.nxt.s] elpEcdocLclCd :", elpEcdocLclCd);
        if ("NotUser" == uid && psp.C.MCL_CL_CD_RPLYDC != elpEcdocMclCd) {
            psp._clearClntSesn("9");
            psp.ss.remove(psp.LS_KEY_USER);
            psp.ss.remove(psp.SS_PAGEPARAM);
            // 로그인 체크
            psp.toCertLogin(true, toCertLoginAddParamObj);
            return false;
        }

        // (return) 인증서 로그인이 아닌 아이디 로그인인 경우 return false
        // 기본적으로 서류 작성에는 인증서가 필요하기 때문에 인증서를 사용하지 않은 아이디 로그인의 경우 로그인이 필요하다.
        if (loginType == "G") {
        	// 아이디 -> 인증서 로그인의 경우 콜백 추가
        	toCertLoginAddParamObj["callback"] = function() {return pspdoc.mvmnNxtStep(elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq, nxtStepScrnUrl, addParamObj);};

            // 로그인 체크
            psp.toCertLogin(true, toCertLoginAddParamObj);
            return false;
        }


        // 사건번호 param 존재한다면 추가 컴포넌트 생성 후 사건확인자동수행가능문서여부 확인
        let isCsIdntyAutoEcdoc = false; // 사건확인자동수행가능문서여부
        if (scutilo.isNotEmpty(cortCd) || scutilo.isNotEmpty(csNo)) { // 법원코드 또는 사건번호가 있는 경우에만 조회한다. (사건확인 생략 관련해서 사용하는데 사건번호가 없으면 사용할 일이 아예 없다.
            // dma_docmt 조회
            if ($p.getComponentById("dma_docmt") != null) {
                $p.data.remove("dma_docmt");
            }
            const initDocParam = {
                    elpEcdocLclCd:elpEcdocLclCd,     //소송포털전자문서대분류코드
                    elpEcdocMclCd:elpEcdocMclCd,     //소송포털전자문서중분류코드
                    ofdocClCd:ofdocClCd,             //문건분류코드
                    elpEcdocLstSeq:elpEcdocLstSeq,   //소송포털전자문서목록순번
                    cortCd:cortCd,
                    csNo:csNo,
                    dlvrplDvsCd:dlvrplDvsCd,
            };
            const objs = pspdoc.init_doc_objs({"initData":initDocParam}, null);
            com.executeSubmission( objs["sbm"] );

            // dma_cs_compVal 사건확인 관련 컴포넌트 값 데이터맵 (!!!PSPA0UM01.xml의 컴포넌트 값에 대응된다.)
            pspdoc.initDmaCsCompVal();

            // dma_cs_scwin 사건확인 관련 상태변수 데이터맵 초기화 (!!!PSPA0UM01.xml의 scwin 상태값에 대응된다.)
            pspdoc.initDmaCsScwin();

            // 사건확인자동수행가능문서여부 확인
            try {
                // 사건확인자동수행가능문서여부 확인
                isCsIdntyAutoEcdoc = pspdoc.checkCsIdntyAutoEcdoc();
            } catch(e) { // 예상치 못한 에러 발생 시 사건확인자동수행가능문서여부는 false로 하고 넘어간다.
                isCsIdntyAutoEcdoc = false;
                _error("pspdoc.mvmnNxtStep", "pspdoc.checkCsIdntyAutoEcdoc");
                _debug("pspdoc.mvmnNxtStep", "pspdoc.checkCsIdntyAutoEcdoc", e.stack);
            }
        }

        // 사건확인자동수행가능문서여부에 따른 분기 처리
        if (isCsIdntyAutoEcdoc) {
            try {
                // 사건번호에대한제출가능문서여부 확인
                if (!await pspdoc.vaildateCsNoForNxtStep()) { // (asis) fnIsContainsSagbnCd
                    isCsIdntyAutoEcdoc = false;
                    // confirm - 해당 사건으로 제출 불가능한 문서이니 다른 사건으로 계속 진행할지 묻기
                    if ( await psp.showConfirm(scglblo.MSG.CONFIRM, scutilo.getMsg(pspmsg.PSP.C_0444, pspdoc.userCsNo(csNo))) ) { // C_0444: "선택하신 서류는 해당 사건(<%s>)으로 제출이 불가능합니다. 다른 사건으로 선택하신 서류를 계속 진행하시겠습니까?"
                        // "예": 사건번호 값 초기화 후 다음 단계 화면 이동
                        isCsIdntyAutoEcdoc = false;
                        dma_mvmnNxtStep.set("cortCd", "");
                        dma_mvmnNxtStep.set("csNo", "");
                        pspdoc.loadNxtStepPageByDma();
                        return true;
                    } else {
                        return false;
                    }
                }

                // 사건확인 자동 수행
                await pspdoc.fnConfirmCsIdnty();
                return true;

            } catch (e) { // 예상치 못한 에러 발생 시 다음 단계 화면 이동
                _error("pspdoc.mvmnNxtStep", "pspdoc.fnConfirmCsIdnty");
                _debug("pspdoc.mvmnNxtStep", "pspdoc.fnConfirmCsIdnty", e.stack);
                // 다음 단계 화면 이동
                pspdoc.loadNxtStepPageByDma();
                return true;
            }

        } else {
            // 다음 단계 화면 이동
            pspdoc.loadNxtStepPageByDma();
            return true;
        }
    }
}

/**
 * 사건확인 관련 dma_mvmnNxtStep 초기화
 *
 *
 * @param {}
 * @return {}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.12.09.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.initDmaMvmnNxtStep = function(param) {
    if ($p.getComponentById("dma_mvmnNxtStep") != null) {
        $p.data.remove("dma_mvmnNxtStep");
    }
    psp.createDma([
        { "dataType":"text", "id":"elpEcdocLclCd" , "name":"소송포털전자문서대분류코드"},
        { "dataType":"text", "id":"elpEcdocMclCd" , "name":"소송포털전자문서중분류코드"},
        { "dataType":"text", "id":"ofdocClCd" , "name":"문건분류코드"},
        { "dataType":"text", "id":"elpEcdocLstSeq" , "name":"소송포털전자문서목록순번"},
        { "dataType":"text", "id":"nxtStepScrnUrl" , "name":"다음단계화면URL"},
        { "dataType":"text", "id":"cortCd" , "name":"법원코드"},
        { "dataType":"text", "id":"csNo" , "name":"사건번호"},
        { "dataType":"text", "id":"dlvrplDvsCd" , "name":"송달처구분코드"},
        { "dataType":"text", "id":"pksMenuCd" , "name":"가사메뉴코드"},
        { "dataType":"text", "id":"intgCsNmDtlCd" , "name":"통합사건명상세코드"},
        { "dataType":"text", "id":"compId" , "name":"호출컴포넌트ID"}, // 메시지창 출력 후 focus 위해 추가 2024.08.12
        ], "dma_mvmnNxtStep", $p.getFrameId());
    dma_mvmnNxtStep.set("elpEcdocLclCd", param.elpEcdocLclCd ?? "");
    dma_mvmnNxtStep.set("elpEcdocMclCd", param.elpEcdocMclCd ?? "");
    dma_mvmnNxtStep.set("ofdocClCd", param.ofdocClCd ?? "");
    dma_mvmnNxtStep.set("elpEcdocLstSeq", param.elpEcdocLstSeq ?? "");
    dma_mvmnNxtStep.set("cortCd", param.cortCd ?? "");
    dma_mvmnNxtStep.set("csNo", param.csNo ?? "");
    dma_mvmnNxtStep.set("dlvrplDvsCd", param.dlvrplDvsCd ?? "");
    dma_mvmnNxtStep.set("pksMenuCd", param.pksMenuCd ?? "");
    dma_mvmnNxtStep.set("intgCsNmDtlCd", param.intgCsNmDtlCd ?? "");
    dma_mvmnNxtStep.set("nxtStepScrnUrl", param.nxtStepScrnUrl ?? "");
    dma_mvmnNxtStep.set("compId", param.compId ?? "");
}

/**
 * 사건확인 화면변수 scwin에 해당하는 데이터맵 초기화
 *
 * PSPA0UM01.xml의 화면변수 scwin에 해당하는 데이터맵을 초기화한다.
 * param을 받지 않고 기본값으로 초기화한다.
 *
 * (!!!PSPA0UM01.xml의 scwin 상태값에 대응된다.)
 *
 *
 * @param {}
 * @return {}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.26.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.initDmaCsScwin = function() {
    if ($p.getComponentById("dma_cs_scwin") != null) {
        $p.data.remove("dma_cs_scwin");
    }
    psp.createDma([
    	{ "dataType":"text", "id":"elpUserTypCd" , "name":"elpUserTypCd"},
    	{ "dataType":"text", "id":"uprUserTypCd" , "name":"uprUserTypCd"},

    	{ "dataType":"text", "id":"bDlvrRgstNoYn" , "name":"bDlvrRgstNoYn"},
    	{ "dataType":"text", "id":"bViewYn" , "name":"bViewYn"},
    	{ "dataType":"text", "id":"lwstRltnrSearchYn" , "name":"lwstRltnrSearchYn"},
        { "dataType":"text", "id":"etcYn" , "name":"etcYn"},
        { "dataType":"text", "id":"etcYnCJS" , "name":"etcYnCJS"},
        { "dataType":"text", "id":"bChkPtYn" , "name":"bChkPtYn"},
        { "dataType":"text", "id":"chkClmntNmYn" , "name":"chkClmntNmYn"},

        { "dataType":"text", "id":"calnScrnId" , "name":"calnScrnId"},
        { "dataType":"text", "id":"ecazDocSrno" , "name":"ecazDocSrno"},
        { "dataType":"text", "id":"btprtNm" , "name":"btprtNm"},
        { "dataType":"text", "id":"cjsAgnt" , "name":"cjsAgnt"},
        { "dataType":"text", "id":"popOpenYN" , "name":"popOpenYN"},

        { "dataType":"text", "id":"cortCdDelYn" , "name":"cortCdDelYn"},
        { "dataType":"text", "id":"delCortCd" , "name":"delCortCd"},
        { "dataType":"text", "id":"cortCdDelExcnYn" , "name":"cortCdDelExcnYn"},

        { "dataType":"text", "id":"menuYnJP" , "name":"menuYnJP"},
        { "dataType":"text", "id":"menuYnDC" , "name":"menuYnDC"},
        { "dataType":"text", "id":"menuYnIH" , "name":"menuYnIH"},
        { "dataType":"text", "id":"menuYnIG" , "name":"menuYnIG"},

        { "dataType":"text", "id":"bChkElctnOfdocGdncnt" , "name":"bChkElctnOfdocGdncnt"},

        { "dataType":"text", "id":"dlvrplDvsCd" , "name":"dlvrplDvsCd"},
        ], "dma_cs_scwin", $p.getFrameId());

    dma_cs_scwin.set("elpUserTypCd", psp.session('elpUserTypCd'));
    dma_cs_scwin.set("uprUserTypCd", psp.session('uprUserTypCd'));

    dma_cs_scwin.set("bDlvrRgstNoYn", false);
    dma_cs_scwin.set("bViewYn", false);
    dma_cs_scwin.set("lwstRltnrSearchYn", "N"); // 소송관계인유형과 관련되어 조회해야 하는지 여부
    dma_cs_scwin.set("etcYn", "N"); // 법무사를 제외한 3자의 경우 제출여부
    dma_cs_scwin.set("etcYnCJS", "N");
    dma_cs_scwin.set("bChkPtYn", false);
    dma_cs_scwin.set("chkClmntNmYn", "N");

    dma_cs_scwin.set("calnScrnId", "");
    dma_cs_scwin.set("ecazDocSrno", "");
    dma_cs_scwin.set("btprtNm", "");
    dma_cs_scwin.set("cjsAgnt", "");
    dma_cs_scwin.set("popOpenYN", "");

    dma_cs_scwin.set("cortCdDelYn", "");
    dma_cs_scwin.set("delCortCd", "000221");
    dma_cs_scwin.set("cortCdDelExcnYn", "");

    dma_cs_scwin.set("menuYnJP", "N");
    dma_cs_scwin.set("menuYnDC", "N");
    dma_cs_scwin.set("menuYnIH", "N");
    dma_cs_scwin.set("menuYnIG", "N");

    dma_cs_scwin.set("bChkElctnOfdocGdncnt", false);

    dma_cs_scwin.set("dlvrplDvsCd", "");
}

/**
 * 사건확인 화면 내 컴포넌트 값에 해당하는 데이터맵 초기화
 *
 * PSPA0UM01.xml의 화면 내 컴포넌트 값에 해당하는 데이터맵을 초기화한다.
 * param을 받지 않고 기본값으로 초기화한다.
 *
 * (!!!PSPA0UM01.xml의 컴포넌트 값에 대응된다.)
 *
 * @param {}
 * @return {}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.26.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.initDmaCsCompVal = function() {
	// dma_cs_compVal 사건확인 관련 컴포넌트 값 데이터맵
    if ($p.getComponentById("dma_cs_compVal") != null) {
        $p.data.remove("dma_cs_compVal");
    }
    psp.createDma([
    	{ "dataType":"text", "id":"sbx_lwstRltnrTyp" , "name":"sbx_lwstRltnrTyp"},
        ], "dma_cs_compVal", $p.getFrameId());
    dma_cs_compVal.set("sbx_lwstRltnrTyp", "01"); // PSPA0UM01.xml에서 소송관계인유형 select의 초기 세팅 값이 visible 여부와 상관없이 당사자("01")임.
}


/**
 * 데이터맵의 값에 따라 서류작성다음화면이동
 *
 * dma_mvmnNxtStep의 값에 따라 서류작성다음화면으로 이동한다. (ex. 사건확인화면("PSPA0UM01"), 전자소송동의화면("PSPA0VM01") 등)
 *
 * @param {}
 * @return {boolean}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.08.   백인호        [NELS]최초 생성
 *  2024.08.12.   백인호        조건에 따라 법원, 사건번호 추가 설정
 *  2024.11.20.   백인호        송달처구분코드 추가로 전달
 * ============= ============ ==========================
 */
pspdoc.loadNxtStepPageByDma = function() {
    if (dma_mvmnNxtStep == null) {
        _error("pspdoc.loadNxtStepPageByDma", "dma_mvmnNxtStep 미존재");
        return false;
    }

    // 다음화면 url
    const nxtStepScrnUrl = dma_mvmnNxtStep.get("nxtStepScrnUrl");

    // 기본 param 설정
    const pageparam = {elpEcdocLclCd:dma_mvmnNxtStep.get("elpEcdocLclCd"),    //소송포털전자문서대분류코드
            elpEcdocMclCd:dma_mvmnNxtStep.get("elpEcdocMclCd"),     //소송포털전자문서중분류코드
            ofdocClCd:dma_mvmnNxtStep.get("ofdocClCd"),             //문건분류코드
            elpEcdocLstSeq:dma_mvmnNxtStep.get("elpEcdocLstSeq"),    //소송포털전자문서목록순번
    };

    // 조건에 따라 param에 법원, 사건번호, 송달처구분코드 추가 설정
    let includeCsNo = false; // param에 사건번호 포함할지 여부
    if (nxtStepScrnUrl == psp.C.SCRN_CS_IDNTY || nxtStepScrnUrl == psp.C.SCRN_CRTFCS_IDNTY) { // 다음화면이 사건확인("PSPA0UM01") or 제증명사건확인("PSPA2HM01")일 경우
        includeCsNo = true;
    }
    if (includeCsNo) {
        pageparam["cortCd"] = dma_mvmnNxtStep.get("cortCd");
        pageparam["csNo"] = dma_mvmnNxtStep.get("csNo");
        pageparam["dlvrplDvsCd"] = dma_mvmnNxtStep.get("dlvrplDvsCd");
    } else {
        pageparam["cortCd"] = "";
        pageparam["csNo"] = "";
        pageparam["dlvrplDvsCd"] = "";
    }

    // 가사메뉴코드값 존재하는 경우 추가[서류검색(가사) 사건명검색 기능 위해 소스 추가 (2024-12-27)]
    if (scutilo.isNotEmpty(dma_mvmnNxtStep.get("pksMenuCd"))) { // 가사메뉴코드
    	pageparam["pksMenuCd"] = dma_mvmnNxtStep.get("pksMenuCd");
    	pageparam["intgCsNmDtlCd"] = dma_mvmnNxtStep.get("intgCsNmDtlCd"); // 소송포털사건명상세값
    }

    // 제증명인경우 수동발급조건 파라미터 추가
    if("99" == pageparam.elpEcdocLclCd && "92" == pageparam.elpEcdocMclCd){
    	let clArr = dlt_ctgDocLst.getMatchedIndex("ofdocClCd", pageparam.ofdocClCd);
        let seqArr = dlt_ctgDocLst.getMatchedIndex("elpEcdocLstSeq", Number(pageparam.elpEcdocLstSeq));
        let idx = clArr.filter(x1 => seqArr.some(x2 => x1 == x2 ));
        let thrtmCondCtt = dlt_ctgDocLst.getCellData(idx, "thrtmCondCtt");
        pageparam["thrtmCondCtt"] = thrtmCondCtt; //수동발급조건
    }

    psp.loadPage(nxtStepScrnUrl, pageparam);
}

/**
 * 서류작성다음화면이동 validate (메시지 출력)
 *
 * @param elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq
 * @param nxtStepScrnUrl?
 * @param {Object} addPramObj {cortCd?, csNo?, ofdocDvsCd, elpCsNmDtlVal, fstmCondCtt}
 * @return {boolean}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.04.22.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.validateNxtStep = async function(elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq, nxtStepScrnUrl, addParamObj) {
    let result = true;
    const ecdocLstKey = elpEcdocLclCd + elpEcdocMclCd + ofdocClCd + elpEcdocLstSeq;

    // 추가 param
    if (addParamObj == null || typeof addParamObj !== 'object') addParamObj = {};
    const cortCd = addParamObj?.["cortCd"] ?? "";
    const csNo = addParamObj?.["csNo"] ?? "";
    const ofdocDvsCd = addParamObj?.["ofdocDvsCd"] ?? "";
    const elpCsNmDtlVal = addParamObj?.["elpCsNmDtlVal"] ?? "";
    const fstmCondCtt = addParamObj?.["fstmCondCtt"] ?? "";
    const compId = addParamObj?.["compId"] ?? "";

    // 본 함수 호출한 컴포넌트
    let comp = null;
    try {
        if (scutilo.isNotEmpty(compId)) {
            comp = $p.getComponentById(compId);
        }
    } catch(e) {
        _error("pspdoc.validateNxtStep", "본 함수 호출한 컴포넌트");
        _debug("pspdoc.validateNxtStep", "본 함수 호출한 컴포넌트", e.stack);
    }

    // 필수 param 체크 (미존재시 validate하지 않고 true 판정)
    const mandatoryParams = [elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq];
    for (mandatoryParam of mandatoryParams) {
        if (mandatoryParam == null || String(mandatoryParam).trim() == "") {
            _error("pspdoc.validateNxtStep 필수 param 미존재");
            return true;
        }
    }

    const hasCsNo = scutilo.isNotEmpty(csNo) ? true : false; // 사건번호 param으로 가지고 있는지 여부
    const csDvsCd = hasCsNo ? String(csNo).substring(4, 7) : "";

    // # 사용자 세션 관련
    const elpUserTypCd = psp.session('elpUserTypCd'); // (asis) ssUserTyp
    const uprUserTypCd = psp.session('uprUserTypCd'); // (asis) ssMstUserTyp
    const corpBlgtNpplTypCd = psp.session('corpBlgtNpplTypCd'); // (asis) ssJsokRelCd

    const isUserTypGaeIn 	= elpUserTypCd == psp.C.GAEIN;			// 사용자유형 개인
    const isUserTypBubIn 	= elpUserTypCd == psp.C.BUBIN;			// 사용자유형 법인
    const isUserTypBubMuSa 	= elpUserTypCd == psp.C.BUBMUSA;		// 사용자유형 법무사

    const isUprUserTypBubin 	= uprUserTypCd == psp.C.BUBIN;		// 소속기관 법인
    const isUprUserTypDanChe 	= uprUserTypCd == psp.C.DANCHE;		// 소속기관 단체

    const isBubIn = 		elpUserTypCd == psp.C.BUBIN || uprUserTypCd == psp.C.BUBIN; 			// 법인
    const isHangJung = 		elpUserTypCd == psp.C.HANGJUNG || uprUserTypCd == psp.C.HANGJUNG; 		// 행정청
    const isByunHo = 		elpUserTypCd == psp.C.BYUNHO || uprUserTypCd == psp.C.BYUNHO; 			// 변호사
    const isByunLee = 		elpUserTypCd == psp.C.BYUNLEE || uprUserTypCd == psp.C.BYUNLEE; 		// 변리사
    const isBubMu = 		elpUserTypCd == psp.C.BUBMU || uprUserTypCd == psp.C.BUBMU; 			// 법무법인
    const isPtBubIn = 		elpUserTypCd == psp.C.PTBUBIN || uprUserTypCd == psp.C.PTBUBIN; 		// 특허법인
    const isBubMuSa = 		elpUserTypCd == psp.C.BUBMUSA || uprUserTypCd == psp.C.BUBMUSA; 		// 법무사
    const isBubMuSaHap = 	elpUserTypCd == psp.C.BUBMUSAHAP || uprUserTypCd == psp.C.BUBMUSAHAP; 	// 법무사합동법인

    const isSoSokByunLee = 	corpBlgtNpplTypCd == psp.C.SOSOKBYUNLEE; 	// 소속 변리사 (asis) ecf.c.JSOK_02
    const isSoSokSaMu = 	corpBlgtNpplTypCd == psp.C.SOSOKSAMU; 		// 소속 직원
    const isSoSokBubRul = 	corpBlgtNpplTypCd == psp.C.BUBRUL; 			// 소속 법률상대리인
    const isSoSokJiBeIn = 	corpBlgtNpplTypCd == psp.C.JIBEIN; 			// 소속 지배인
    const isSoSokJunMu = 	corpBlgtNpplTypCd == psp.C.JUNMU; 			// 소속 전무
    const isSoSokSangMu = 	corpBlgtNpplTypCd == psp.C.SANGMU; 			// 소속 상무
    const isSoSokGeomSa = 	corpBlgtNpplTypCd == psp.C.GEOMSA; 			// 소속 검사

    const isHaUser = elpUserTypCd == psp.C.HAUSER; // 소속사용자 여부

    // # 사건구분 관련
    // 비송사건여부 (느단, 느합, 재느단, 재느합, 후개, 후기)
    const isCsDvsNccs = [psp.C.SAGBN_NEUDAN, psp.C.SAGBN_NEUHAP, psp.C.SAGBN_JAENEUDAN, psp.C.SAGBN_JAENEUHAP, psp.C.SAGBN_HOOGAE, psp.C.SAGBN_HOOGI].includes(csDvsCd);

    // #################################################
    // # confirm (확인 선택창 보여주는 경우)
    // #################################################

    // confirm - 소송이송신청서
    if (elpCsNmDtlVal == psp.C.SOSONGISSIN) {
        if (!await psp.showConfirm(scglblo.MSG.CONFIRM, scutilo.getMsg(pspmsg.PSP.C_0442))) { // C_0442: "관할위반을 이유로 한 소송이송 신청은 본안소송의 문건으로 제출하여야 합니다.\n손해·지연 회피 목적의 소송이송인 경우에만 별도로 신청서를 제출할 수 있습니다."
            result = false;
        }
    }

    // confirm - 담보물변경 신청서
    if (elpCsNmDtlVal == psp.C.DAMBOBKSIN) {
        if (!await psp.showConfirm(scglblo.MSG.CONFIRM, scutilo.getMsg(pspmsg.PSP.C_0443))) { // C_0443: "강제집행정지 결정 이전 사건에 대해서는 '기타'문건으로 제출하시기 바랍니다."
            result = false;
        }
    }

    // #################################################
    // # alert(return true) (안내 메시지 보여주는 경우)
    // #################################################

    // alert(true) - 교부청구서 안내
    if (ofdocDvsCd == psp.C.GYOBUCHUNGGU) {
        await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0635)); // W_0635: "관공서(지자체,세무서 등)가 집행법원에 배당받기 위하여 제출하는 서류입니다."
    }

    // alert(true) - 배당금교부청구서 안내
    if (ofdocDvsCd == psp.C.BAEDANGGYOBUCHUNGGU) {
        await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0636)); // W_0636: "이미 배당된 배당금을 수령받기 위하여 집행법원에 제출하는 서류입니다."
    }

    // alert(true) - 배당이의 신청서 안내
    if (ofdocDvsCd == psp.C.BDIUISCSED) {
        await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0629)); // W_0629: "1. 채무자는 배당기일에 출석하여 이의를 할 수 있고, 법원에 배당표원안이 비치된 이후에는 서면으로 이의할 수 있으나 가급적 배당기일 전일까지 제출하시기 바랍니다.\n2. 배당기일에는 업무담당자가 배당법정에서 배당절차를 진행하게 되므로 귀하가 제출하는 문건이 확인되지 않을 수 있습니다."
    }

    // alert(true) - 권리신고서 안내
    if (ofdocDvsCd == psp.C.GRSINGO) {
        await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0630)); // W_0630: "이 권리신고서는 권리신고의 효력만 있어 \"권리신고 및 배당요구\"를 하지 아니하면 배당에서 제외될 수 있습니다."
    }

    // alert(true) - 매각허가결정 취소신청서 안내
    if (ofdocDvsCd == psp.C.MAEGAKHEOGACHUISO) {
        await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0631)); // W_0631: "본건 신청은 매각허가결정 이후에 민사집행법 제127조(부동산훼손 관리관계변동이 있는 경우)에 의한 사유에 의하여 신청합니다."
    }

    // #################################################
    // # alert(return false) (진행 불가능한 경우)
    // #################################################

    // alert - 일반독촉사건('차') 진행 불가
    if (ofdocDvsCd == psp.C.PAPERSAGUNGITA) {
        if (isSoSokSaMu) {
            // 해당 사용자는 일반독촉사건('차') 진행 불가 (소속직원)
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0802, "일반독촉사건('차')")); // W_0802: "해당 사용자는 <%s>을(를) 진행 하실 수 없습니다."
            result = false;
        }
    }

    // alert - 항고장 진행 불가
    if (ofdocDvsCd == psp.C.HANGGO) {
        if (hasCsNo && [psp.C.SAGBN_RA, psp.C.SAGBN_NA].includes(csDvsCd)) {
            // "라": 항고의 결정에 대한 불복으로 항고 불가능
            // "나": 항소(2심)의 결정/명령에 대한 불복으로 항고 불가능
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_1040)); // W_1040: "해당 사건은 항고할 수 없습니다."
            result = false;
        }
    }

    // alert - 재항고장 진행 불가
    if (ofdocDvsCd == psp.C.JEAHANGGO) {
        if (hasCsNo && [psp.C.SAGBN_GD, psp.C.SAGBN_GS, psp.C.SAGBN_GH].includes(csDvsCd)) {
            // "가단", "가소", "가합": 1심의 결정/명령에 대한 불복으로 재항고 불가능
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_1041)); // W_1041: "해당 사건은 재항고할 수 없습니다."
            result = false;
        }
    }

    // alert - 가사 반대청구서 진행 불가
    if (elpEcdocLclCd == psp.C.LCL_CL_CD_PKS && ofdocDvsCd == psp.C.BANDAECHUNGGU) {
        if (hasCsNo && !isCsDvsNccs) {
            // 비송사건이 아닌 경우: 반대청구서 진행 불가
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0700)); // W_0700: "비송사건만 제출가능합니다."
            result = false;
        }
    }

    // alert - 가사 참가신청서 진행 불가
    if (elpEcdocLclCd == psp.C.LCL_CL_CD_PKS && ofdocDvsCd == psp.C.CHAMGAINSIN) {
        if (hasCsNo && !isCsDvsNccs && ![psp.C.SAGBN_NEO, psp.C.SAGBN_JAENEO].includes(csDvsCd)) {
            // 비송사건이 아닌 경우: 참가신청서 진행 불가
            // asis와 같이 "너"와 "재너"는 진행 가능하도록 추가함. [(asis) ECF302_2.js 697Line fnMoveDoc]
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0700)); // W_0700: "비송사건만 제출가능합니다."
            result = false;
        }
    }

    // alert - 법인 파산신청서(채무자용) 진행 불가
    if (elpCsNmDtlVal == psp.C.CBPROC && ofdocDvsCd == psp.C.CMPSPROCSTARTSIN) {
        if ( !(isBubIn || isByunHo || isBubMu || isBubMuSa || isBubMuSaHap || isHaUser) ) {
            // 법인, 변호사, 법무법인, 법무사, 법무사합동법인, 소속사용자가 아닐 경우
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0184, "대리인 또는 법인 회원만 채무자 파산")); // W_0184: " <%s>의 신청을 지원합니다."
            result = false;
        }
    }

    // alert - 비송·과태료서류 - 의견서(의견요청서) 진행 불가
    if (elpEcdocLclCd == psp.C.LCL_CL_CD_PEG && ofdocDvsCd == psp.C.UIGSEO) {
        // 소속기관이 단체가 아니거나
        // 소속사용자가 아니거나
        // 법인소속인원유형이 검사 또는 소속사무원이 아니거나
        if ( !isUprUserTypDanChe || !isHaUser || !(isSoSokGeomSa || isSoSokSaMu) ) {
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0137)); // W_0137: "해당업무를 처리하기 위한 권한이 없습니다."
            result = false;
        }
    }

    // alert - 비송·과태료서류 - 과태료부과대상자통보 진행 불가
    if (elpEcdocLclCd == psp.C.LCL_CL_CD_PEG && ofdocDvsCd == psp.C.GWBGDSJTB) {
        // 사용자유형이 개인 또는 법무사 이거나
        // 법무사합동법인일 경우
        if ( isUserTypGaeIn || isUserTypBubMuSa || isBubMuSaHap ) {
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0137)); // W_0137: "해당업무를 처리하기 위한 권한이 없습니다."
            result = false;
        }
    }

    // alert - 지급명령사건 진행 불가
    if (psp.C.OFDOC_CL_CD_ARR_GIVE_ORD_APLY.includes(ofdocClCd)) {
        if (isHangJung || isByunLee || isPtBubIn || isSoSokByunLee) {
            // 해당 사용자는 지급명령사건 진행 불가 (행정청, 변리사, 특허법인, 소속변리사)
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0802, "지급명령사건")); // W_0802: "해당 사용자는 <%s>을(를) 진행 하실 수 없습니다."
            result = false;
        }
    }

    // alert - 지급명령신청서 일괄제출 불가
    if (psp.C.KEY_LIST_JIGUBMYUNGSIN_BTC.includes(ecdocLstKey)) {
    	// 법인이거나, 법인 소속이면서 법률상대리인/지배인/전무/상무인 경우가 아니라면 진행 불가
    	if (!isUserTypBubIn
    	 && !(isUprUserTypBubin && (isSoSokBubRul || isSoSokJiBeIn || isSoSokJunMu || isSoSokSangMu))
    	) {
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0802, "지급명령신청서 일괄제출")); // W_0802: "해당 사용자는 <%s>을(를) 진행 하실 수 없습니다."
            result = false;
    	}
    }

    // alert - 확정증명(채권압류및전부명령) 제출 불가
    if (fstmCondCtt == psp.C.HJ_JM_SAM) {
    	// 법무사 또는 법무사합동법인일 경우 진행 불가
    	if (isBubMuSa || isBubMuSaHap) {
            await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0802, "확정증명(채권압류및전부명령)")); // W_0802: "해당 사용자는 <%s>을(를) 진행 하실 수 없습니다."
            result = false;
    	}
    }

    // validate false일 경우
    if (result === false) {
        // 호출한 컴포넌트 focus
        if (comp != null && typeof comp.focus === 'function') {
            comp.focus();
        }

        return false;
    }

    return true;
}

/**
 * 사건확인자동수행가능 문서인지 확인
 *
 * dma_mvmnNxtStep, dma_docmt, dlt_ctgDocLst 컴포넌트 필요
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.03.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.checkCsIdntyAutoEcdoc = function() {
    const nxtStepScrnUrl = dma_mvmnNxtStep != null ? dma_mvmnNxtStep.get("nxtStepScrnUrl") : "";

    const dmaDocmtJson = dma_docmt != null ? dma_docmt.getJSON() : {};
    const dltCtgDocLstJsonArr = dlt_ctgDocLst != null ? dlt_ctgDocLst.getAllJSON() : [];

    const cortCd = dmaDocmtJson.cortCd ?? "";
    const csNo = dmaDocmtJson.csNo ?? "";
    const elpEcdocLclCd = dmaDocmtJson.elpEcdocLclCd;
    const elpEcdocMclCd = dmaDocmtJson.elpEcdocMclCd;
    const ofdocClCd = dmaDocmtJson.ofdocClCd;
    const elpEcdocLstSeq = dmaDocmtJson.elpEcdocLstSeq;

    const elpUserTypCd = psp.session('elpUserTypCd'); // (asis) ssUserTyp
    const uprUserTypCd = psp.session('uprUserTypCd'); // (asis) ssMstUserTyp

    // validate - 법원코드 또는 사건번호 없으면 false
    if (scutilo.isEmpty(cortCd) || scutilo.isEmpty(csNo)) {
        return false;
    }

    // validate - 법무사 또는 법무사합동법인일 경우 자동수행 불가.
    if (psputils.cfIsBubmusa(uprUserTypCd, elpUserTypCd)) { // (asis) cfIsBubmusa
        return false;
    }

    // validate - 사건확인자동수행가능여부 값 확인
    const docInf = pspdoc.getMatchedDocInf(dltCtgDocLstJsonArr, elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq) ?? {};
    const csIdntyAutoRunPsblYn = docInf["csIdntyAutoRunPsblYn"] ?? "";
    if (csIdntyAutoRunPsblYn != "Y") {
        return false;
    }

    return true;
}

/**
 * 선택 서류에 대해 제출가능한 법원코드 및 사건번호인지 확인
 *
 * dma_docmt 데이터로 확인한다.
 *
 * 참고: !!!PSPA0UM01.xml scwin.fnSelCortComCdByLwstTaskTyp
 *
 * # PSPA0UM01.xml 수정에 따른 변경 가이드
 * scwin.dmaDocmt -> dmaDocmtJson (get인 경우에만 해당. set인 경우 직접 데이터맵에 세팅해야 함)
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.03.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.vaildateCsNoForNxtStep = async function() {
    const dmaDocmtJson = dma_docmt != null ? dma_docmt.getJSON() : {};
    if (scutilo.isEmpty(dmaDocmtJson.cortCd) || scutilo.isEmpty(dmaDocmtJson.csNo)) {
        return false;
    }

    const cortCd = dmaDocmtJson.cortCd;
    const csNo = dmaDocmtJson.csNo;
    const csDvsCd = scutilo.isNotEmpty(csNo) ? String(csNo).substring(4, 7) : "";
    const elctnLwstTaskTypCd = dmaDocmtJson.elctnLwstTaskTypCd;

    // ################### 컴포넌트 및 함수 선언 Start ###################

    if ($p.getComponentById("dlt_cs_cortCd") != null) $p.data.remove("dlt_cs_cortCd");
    psp.createDlt([
        { "dataType":"text",   "id":"value",    "name":"법원코드" },
        { "dataType":"text",   "id":"label",    "name":"법원코드명" },
        ], "dlt_cs_cortCd", $p.getFrameId());

    if ($p.getComponentById("dlt_cs_csDvsCd") != null) $p.data.remove("dlt_cs_csDvsCd");
    psp.createDlt([
        { "dataType":"text",   "id":"value",    "name":"사건구분코드" },
        { "dataType":"text",   "id":"label",    "name":"사건구분코드명" },
        ], "dlt_cs_csDvsCd", $p.getFrameId());

    if ($p.getComponentById("dma_cs_csInfo") != null) $p.data.remove("dma_cs_csInfo");
    psp.createDma([
        { "dataType":"text",   "id":"elctnLwstTaskTypCd",   "name":"전자소송업무유형코드" },
        { "dataType":"text",   "id":"cortCd",               "name":"법원코드" },
        { "dataType":"text",   "id":"intgCsNmCd",           "name":"통합사건명코드" },
        { "dataType":"text",   "id":"ofdocDvsCd",           "name":"문서구분코드" },
        { "dataType":"text",   "id":"csDvsCd",              "name":"사건구분코드" },
        { "dataType":"text",   "id":"ofdocClCd",            "name":"문건분류코드" },
        { "dataType":"text",   "id":"elpCsNmDtlVal",        "name":"전자소송사건명상세값" },
        { "dataType":"text",   "id":"csNo",                 "name":"사건번호" },
        ], "dma_cs_csInfo", $p.getFrameId());

    // sbm_selectCortCdDelYn
    const exSbmSelectCortCdDelYn = function() {
        if ($p.getComponentById("sbm_cs_selectCortCdDelYn") == null) {
            psp.createSbm({
                "id"                 : "sbm_cs_selectCortCdDelYn",
                "ref"                : "data:json, {'id':'dma_cs_csInfo','key':'dma_csInfo'}",         // 요청보낼 데이터
                // "target"             : "data:json, {'id':'','key':''}",        // 응답받을 데이터
                "action"             : "/psp/pspcom/selectCortCdDelYn.on",
                "mediatype"          : "application/json",
                "mode"               : "synchronous",
                "method"             : "post",
                "processMsg"         : "", // 메시지문자열
                "submitDoneHandler"  : sbmSelectCortCdDelYnSubmitdone,
                "submitErrorHandler" : sbmSelectCortCdDelYnSubmiterror
            });
        }
        com.executeSubmission(sbm_cs_selectCortCdDelYn);
    }

    // sbmSelectCortCdDelYnSubmitdone Start
    // !!!PSPA0UM01.xml scwin.sbm_selectCortCdDelYn_submitdone
    const sbmSelectCortCdDelYnSubmitdone = async function(e) {
        try {
            var resptxtobj = JSON.parse(e.responseText);
            var dataobj = resptxtobj.data;
            var respCortCdDelYn = dataobj.cortCdDelYn;
            if (null != respCortCdDelYn) {
            	dma_cs_scwin.set("cortCdDelYn", respCortCdDelYn);
            }
            dma_cs_scwin.set("cortCdDelExcnYn", "Y");

        } catch(error) {
            _error("sbmExcuteCsIdntySubmitdone", "호출 중 에러", error.stack);

            // 에러 발생 시 생략하지 않고 다음 단계 화면 이동
            pspdoc.loadNxtStepPageByDma();
            return;
        }
    }
    // sbmSelectCortCdDelYnSubmitdone End

    // sbmSelectCortCdDelYnSubmiterror Start (PSPA0UM01에 해당 함수는 없음. 호출 컴포넌트 focus 위해 별도로 만듦)
    const sbmSelectCortCdDelYnSubmiterror = async function(e) {
        // 에러메시지 설정
        let errorMessage = "";
        try {
            errorMessage = JSON.parse(e.responseBody).errors.errorMessage;
        } catch(e) {
            _error("sbmExcuteCsIdntySubmiterror", "호출 중 에러");
            _debug("sbmExcuteCsIdntySubmiterror", "호출 중 에러", e.stack);
        }
        if (scutilo.isEmpty(errorMessage)) {
            errorMessage = scutilo.getMsg(pspmsg.PSP.E_0400, "사건확인"); // E_0400: "<%s> 처리중 오류가 발생하였습니다."

        }

        // 본 함수 호출한 컴포넌트
        let comp = null;
        try {
            let compId = dma_mvmnNxtStep.get("compId");
            if (scutilo.isNotEmpty(compId)) {
                comp = $p.getComponentById(compId);
            }
        } catch(error) {
            _error("pspdoc.validateNxtStep", "본 함수 호출한 컴포넌트");
            _debug("pspdoc.validateNxtStep", "본 함수 호출한 컴포넌트", error.stack);
        }

        // 에러메시지 출력
        scutilo.showMsg(scglblo.MSG.ERROR, errorMessage, function() {
            if (comp != null && typeof comp.focus === 'function') {
                comp.focus();
            }
        });
    }
    // sbmSelectCortCdDelYnSubmiterror End

    // ################### 컴포넌트 및 함수 선언 End ###################

    // ###################### 로직 Start ###############################
    // ### !!!PSPA0UM01.xml scwin.fnSelCortComCdByLwstTaskTyp 로직 변형 Start ###

    // 사건구분 초기화
    pspdoc.fnCsDvsInitForNxtStep();

    // 서울회생법원으로 기타집행 일부 신청서에 사건이 접수되지 않도록 처리 Start
    if (dma_cs_scwin.get("cortCdDelExcnYn") != "Y" && psp.C.SO_KIND_PGJ == dmaDocmtJson.elctnLwstTaskTypCd) {
    	dma_cs_csInfo.setEmptyValue();
    	dma_cs_csInfo.set("elctnLwstTaskTypCd", dmaDocmtJson.elctnLwstTaskTypCd);
    	dma_cs_csInfo.set("cortCd", dma_cs_scwin.get("delCortCd"));
    	dma_cs_csInfo.set("elpCsNmDtlVal", dmaDocmtJson.elpCsNmDtlVal); // 상세값 사용
    	dma_cs_csInfo.set("ofdocDvsCd", dmaDocmtJson.ofdocDvsCd);
    	exSbmSelectCortCdDelYn();
    }
    // 서울회생법원으로 기타집행 일부 신청서에 사건이 접수되지 않도록 처리 End

    // 민사(지급명령)인 경우 모두 조회되도록 수정(일반독촉'차'사건 제외)
    if (psp.C.SO_KIND_PDC == elctnLwstTaskTypCd && dmaDocmtJson.ofdocDvsCd != psp.C.PAPERSAGUNGITA) {
        pspscrn.selMyCortCdLst(dlt_cs_cortCd, elctnLwstTaskTypCd, 'PSPA0UM01', '1', false, 'N'); // 법원셋팅(1심)
    } else if (dmaDocmtJson.ofdocDvsCd == psp.C.PAPERSAGUNGITA) {
        pspscrn.selMyCortCdLst(dlt_cs_cortCd, elctnLwstTaskTypCd, 'PSPA0UM01', '1', false, 'N'); // 법원셋팅(1심)
     // 가사비송(과태료/감치, 가족관계등록비송)의 경우 법원세팅 변경 -> 가사 전체서류목록에서는 적용되지 않아서 로직 수정 (51,52,E3,E4)
    } else if ("51" == dmaDocmtJson.ofdocClCd || "52" == dmaDocmtJson.ofdocClCd || "E3" == dmaDocmtJson.ofdocClCd || "E4" == dmaDocmtJson.ofdocClCd) {
        pspscrn.selMyCortCdLst(dlt_cs_cortCd, psp.C.SO_KIND_PET, 'PSPA0UM01', '123', false, 'N');
    } else {
    	var sim = "123";
        // 항소심용 서류인경우 2심 법원만 조회
        if( dmaDocmtJson.docNm.indexOf("항소심용") > -1
            // 항소이유서제출기한 연장신청서(878), 항소사건답변서(879), 항고이유서제출기한 연장신청서(894), 항고사건 답변서(895)
            || (psp.C.HANGSOIYGIHANSIN == dmaDocmtJson.ofdocDvsCd || psp.C.HANGSODAPBYUNSEO == dmaDocmtJson.ofdocDvsCd
                ||  psp.C.HANGGOIYGIHANSIN == dmaDocmtJson.ofdocDvsCd || psp.C.HANGODAPBYUNSEO == dmaDocmtJson.ofdocDvsCd)) {
            sim = "2";
        }
        pspscrn.selMyCortCdLst(dlt_cs_cortCd, elctnLwstTaskTypCd, 'PSPA0UM01', sim, false, 'N'); // 법원셋팅(123심 모두)
        // 소송유형이 가사이면서 인지액환급청구, 재판기록열람신청서, 법무사기록열람신청일 때 과태료/감치(정드),가족관계등록비송(호기,호명)사건에 대한 법원 추가
        if (psp.C.SO_KIND_PKS == elctnLwstTaskTypCd && (psp.C.INGI_GENERAL == dmaDocmtJson.ofdocDvsCd || psp.C.WKSRECORDOPENSIN == dmaDocmtJson.ofdocDvsCd || psp.C.JAPANINFOSIN == dmaDocmtJson.ofdocDvsCd)) {
            // 서류목록화면에는 !!!PSPA0UM01.xml과 다르게 sbx_cortCd가 존재하지 않으므로 pspscrn.selectboxGetIndexValue 사용 대신 datalist에서 직접 인덱스 확인
        	const idxArr = dlt_cs_cortCd.getMatchedIndex("value", "000230"); // 서울가정법원코드
            const idx = idxArr.length > 0 ? idxArr[0] : -1;
            if (idx >= 0) {
                dlt_cs_cortCd.insertData(idx++, ["000215", "서울서부지방법원"]);
                dlt_cs_cortCd.insertData(idx++, ["000213", "서울북부지방법원"]);
                dlt_cs_cortCd.insertData(idx++, ["000212", "서울남부지방법원"]);
                dlt_cs_cortCd.insertData(idx++, ["000211", "서울동부지방법원"]);
            }
        }
    }

    //특허사건의 경우 특허법원을 먼저 보이도록 함
    // 서류목록화면은 !!!PSPA0UM01.xml과 다르게 sbx_cortCd에 특정 법원 먼저 보여주도록 세팅하는 로직이 필요 없으므로 해당 로직은 옮기지 않음.

    // 회생파산의 개인회생, 개인파산, 열람제한문서열람신청이 아니면 강릉지원삭제
    if (elctnLwstTaskTypCd == psp.C.SO_KIND_PHP && dmaDocmtJson.elpEcdocMclCd != "13" && dmaDocmtJson.elpEcdocMclCd != "14" && dmaDocmtJson.ofdocDvsCd != psp.C.WKSRECORDOPENSIN) {
        pspscrn.autoCompleteDeleteItemValue(dlt_cs_cortCd, psp.C.GRJIWON);
    }

    // 삭제 대상 법원이면 서울회생법원으로 기타집행 일부 신청서에 사건이 접수되지 않도록 처리
    if ("Y" == dma_cs_scwin.get("cortCdDelYn") && psp.C.SO_KIND_PGJ == elctnLwstTaskTypCd) {
        pspscrn.autoCompleteDeleteItemValue(dlt_cs_cortCd, dma_cs_scwin.get("delCortCd"));
    }

    // 사건구분코드 조회 파라미터 추가
    // 민사 반소장 제출시 조정사건(머,재머)제출 제외처리
    if (!(psp.C.SINSA == dmaDocmtJson.ofdocDvsCd && psp.C.ETCSIN == dmaDocmtJson.elpCsNmDtlVal && psp.C.SO_KIND_PHS != elctnLwstTaskTypCd) || (dmaDocmtJson.ofdocDvsCd == psp.C.BANSO)) {
    	// 기타집행 사건구분 분기
        if (psp.C.SO_KIND_PGJ == elctnLwstTaskTypCd) {
            pspscrn.selCsDvsByLwstTypCortCd3(dlt_cs_csDvsCd, elctnLwstTaskTypCd, cortCd, dmaDocmtJson.ofdocDvsCd, dmaDocmtJson.intgCsNmCd, dmaDocmtJson.csDvsInqCrtrVal, dmaDocmtJson.elpEcdocMclCd);
            // 민사집행의 재판기록열람신청서의 경우 카조사건만 가능
            if (psp.C.WKSRECORDOPENSIN == dmaDocmtJson.ofdocDvsCd) {
                dlt_cs_csDvsCd.removeAll();
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["212", "카조"]);
                // 기타집행(타기, 타채) 사건구분 세팅
            } else if (psp.C.BDYGCGJARCGCSHGSIN == dmaDocmtJson.elpCsNmDtlVal || psp.C.ARGJCGBWBKSIN == dmaDocmtJson.elpCsNmDtlVal || psp.C.CHUSIMMRSIN == dmaDocmtJson.elpCsNmDtlVal || psp.C.JEONBUMRSIN == dmaDocmtJson.elpCsNmDtlVal
                || psp.C.CGGTJSGTBHGHORDSIN == dmaDocmtJson.elpCsNmDtlVal || psp.C.YCHMIDCGGCSORDSIN == dmaDocmtJson.elpCsNmDtlVal || psp.C.BDSCGGCHUSIMORDSIN == dmaDocmtJson.elpCsNmDtlVal) {
                dlt_cs_csDvsCd.removeAll();
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["200", "타채"]);

            } else if (psp.C.DCJHBYSJGGJSIN == dmaDocmtJson.elpCsNmDtlVal) {
                dlt_cs_csDvsCd.removeAll();
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["014", "타기"]);

                // 명부등재말소(채무자)
            } else if (psp.C.MYUNGBUMALSOCHAEMOO == dmaDocmtJson.elpCsNmDtlVal) {
                dlt_cs_csDvsCd.removeAll();
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["236", "카불"]);

                // 집행에 관한 이의 신청서를 제출하는 경우 타경, 타기, 타인, 타배, 타채, 카조, 카불 사건확인 가능하도록 추가
            } else if (psp.C.SINSA == dmaDocmtJson.ofdocDvsCd && psp.C.JHIUISIN_WGJ == dmaDocmtJson.elpCsNmDtlVal) {
                dlt_cs_csDvsCd.removeAll();
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["013", "타경"]); //본사건조회JH -> 제출PGJ
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["014", "타기"]); //본사건조회PGJ -> 제출PGJ
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["300", "타인"]); //본사건조회PGJ -> 제출PGJ
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["301", "타배"]); //본사건조회PGJ -> 제출PGJ
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["200", "타채"]); //본사건조회PGJ -> 제출PGJ
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["212", "카조"]); //본사건조회PJJ -> 제출PGJ
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["236", "카불"]); //본사건조회PKA -> 제출PGJ
                // 부동산등집행Tab(PJH)이지만 PGJ인 서류들의 사건구분 셋팅(부동산인도명령신청서,부동산관리명령신청서,부동산강제관리신청서,경매개시결정에 대한 이의신청서)
            } else if (psp.C.BDSINDOSIN_WGJ == dmaDocmtJson.elpCsNmDtlVal || psp.C.BDSGRORDSIN_WGJ == dmaDocmtJson.elpCsNmDtlVal || psp.C.BDSGANGJAESIN_WGJ == dmaDocmtJson.elpCsNmDtlVal || psp.C.KMGSIUISIN_WGJ == dmaDocmtJson.elpCsNmDtlVal) {
                dlt_cs_csDvsCd.removeAll();
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["013", "타경"]); //본사건조회JH -> 제출GJ
            }
          //형사/보호 [KJS] - 진행중인사건 > 소송서류제출 
        } else if (
	        		   psp.C.SO_KIND_PHG == elctnLwstTaskTypCd || 
	        		   psp.C.SO_KIND_PHY == elctnLwstTaskTypCd ||
	        		   psp.C.SO_KIND_PYJ == elctnLwstTaskTypCd || 
	        		   psp.C.SO_KIND_PGS == elctnLwstTaskTypCd || 
	        		   psp.C.SO_KIND_PHB == elctnLwstTaskTypCd ||
	        		   psp.C.SO_KIND_PGB == elctnLwstTaskTypCd 
        		   ) {
        	
        	if(    elctnLwstTaskTypCd == psp.C.SO_KIND_PHY 
        		|| elctnLwstTaskTypCd == psp.C.SO_KIND_PYJ
        		|| elctnLwstTaskTypCd == psp.C.SO_KIND_PGS
        		|| elctnLwstTaskTypCd == psp.C.SO_KIND_PHG
        	){  
        		pspscrn.selCsDvsByLwstTypCelsCortCd(dlt_cs_csDvsCd, psp.C.SO_KIND_PHG, cortCd, dmaDocmtJson.ofdocDvsCd, dmaDocmtJson.intgCsNmCd, dmaDocmtJson.csDvsInqCrtrVal, dmaDocmtJson.jdcpcOfcwkTaskTypCd);
        	}
        	else {
        		pspscrn.selCsDvsByLwstTypCelsCortCd(dlt_cs_csDvsCd, psp.C.SO_KIND_PHB, cortCd, dmaDocmtJson.ofdocDvsCd, dmaDocmtJson.intgCsNmCd, dmaDocmtJson.csDvsInqCrtrVal, dmaDocmtJson.jdcpcOfcwkTaskTypCd);
        	}
            
        }  else {

            pspscrn.selCsDvsByLwstTypCortCd2(dlt_cs_csDvsCd, elctnLwstTaskTypCd, cortCd, dmaDocmtJson.ofdocDvsCd, dmaDocmtJson.intgCsNmCd, dmaDocmtJson.csDvsInqCrtrVal);
            // 사건구분코드 (카임, 카정, 카경, 카소) 추가 부분 시 카임만 보이도록 조건 추가
            // 주택/상가 임차권등기명령에 대한 취소신청서 추가
            if (psp.C.IMCHAGWONHJESIN == dmaDocmtJson.ofdocDvsCd ||
                (psp.C.SINSA == dmaDocmtJson.ofdocDvsCd && (psp.C.JUTAEKIMCHAII == dmaDocmtJson.elpCsNmDtlVal || psp.C.SANGGAIMCHAII == dmaDocmtJson.elpCsNmDtlVal || psp.C.JUTAEKIMCHACANCEL == dmaDocmtJson.elpCsNmDtlVal || psp.C.SANGGAIMCHACANCEL == dmaDocmtJson.elpCsNmDtlVal))) {
                pspscrn.autoCompleteDeleteItemValue(dlt_cs_csDvsCd, psp.C.SAGBN_KAJUNG);       // 카정
                pspscrn.autoCompleteDeleteItemValue(dlt_cs_csDvsCd, psp.C.SAGBN_KAGYOUNG);     // 카경
                pspscrn.autoCompleteDeleteItemValue(dlt_cs_csDvsCd, psp.C.SAGBN_KASO);         // 카소
                pspscrn.autoCompleteDeleteItemValue(dlt_cs_csDvsCd, psp.C.SAGBN_JAEKAGYOUNG);  // 재카경
            }

            // 민사일 때 비합, 비단, 재비합, 재비단 사건구분 제거
            // 민사서류, 서류검색 화면에서 페이지 이동한 경우만 조건 추가
            if (psp.C.SO_KIND_PCV == elctnLwstTaskTypCd) {
                pspscrn.autoCompleteDeleteItemValue(dlt_cs_csDvsCd, psp.C.SAGBN_BIHAP);     // 비합
                pspscrn.autoCompleteDeleteItemValue(dlt_cs_csDvsCd, psp.C.SAGBN_BIDAN);     // 비단
                pspscrn.autoCompleteDeleteItemValue(dlt_cs_csDvsCd, psp.C.SAGBN_JAEBIHAP);  // 재비합
                pspscrn.autoCompleteDeleteItemValue(dlt_cs_csDvsCd, psp.C.SAGBN_JAEBIDAN);  // 재비단
            }

            // 민사이고 소송구조 취소신청서인 경우 카구/재카구만 셋팅
            if (psp.C.SO_KIND_PCV == elctnLwstTaskTypCd && "326" == dmaDocmtJson.elpCsNmDtlVal) {
                dlt_cs_csDvsCd.removeAll();
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["213", "카구"]);
                pspscrn.autoCompleteInsertData(dlt_cs_csDvsCd, ["217", "재카구"]);
            }

            // 가사서류의 과태료/감치, 가족관계등록비송의 사건일 때 사건구분
            pspdoc.fnSetCsDvsCdPKS(dmaDocmtJson.ofdocClCd, dmaDocmtJson.ofdocDvsCd, dmaDocmtJson, dlt_cs_csDvsCd);
        }

        // 회생파산 시스템 사건구분 처리 추가
        pspdoc.fnSetCsDvsCdPHP(elctnLwstTaskTypCd, dmaDocmtJson.elpCsNmDtlVal, dmaDocmtJson.ofdocDvsCd, dmaDocmtJson.csNo, dmaDocmtJson, dlt_cs_csDvsCd);

        // 지급명령 시스템 사건구분 처리 추가
        pspdoc.fnSetCsDvsCdPDC(elctnLwstTaskTypCd, dmaDocmtJson.ofdocDvsCd, dmaDocmtJson, dlt_cs_csDvsCd);

        // 비송과태료 사건구분 처리 추가
        pspdoc.fnSetCsDvsCdPEG(elctnLwstTaskTypCd, dmaDocmtJson.ofdocClCd, dmaDocmtJson, dlt_cs_csDvsCd);

        // 비밀유지 신청서(722), 비밀보호를 위한 판결서 열람 등 제한신청서(708), 판결서 열람 등 제한결정 취소신청서(709) 에 대한 사건구분코드 처리 추가
        if (psp.C.PANMGNGLMTSIN == dmaDocmtJson.elpCsNmDtlVal || psp.C.PANMGNGLMTCANSIN == dmaDocmtJson.elpCsNmDtlVal || psp.C.BIMILUIJISIN == dmaDocmtJson.elpCsNmDtlVal) {
            pspscrn.cfSetCsDvsCdPANMGNGLMT(dlt_cs_csDvsCd, elctnLwstTaskTypCd, dmaDocmtJson.elpCsNmDtlVal);
        }

        // 항소이유서제출기한 연장신청서(878), 항소사건답변서(879), 항고이유서제출기한 연장신청서(894), 항고사건 답변서(895) 사건구분코드 처리 추가
        if (psp.C.HANGSOIYGIHANSIN == dmaDocmtJson.ofdocDvsCd || psp.C.HANGSODAPBYUNSEO == dmaDocmtJson.ofdocDvsCd
            ||  psp.C.HANGGOIYGIHANSIN == dmaDocmtJson.ofdocDvsCd || psp.C.HANGODAPBYUNSEO == dmaDocmtJson.ofdocDvsCd) {
            pspscrn.cfSetCsDvsCdHANGSOSIM(dlt_cs_csDvsCd, elctnLwstTaskTypCd, dmaDocmtJson.ofdocDvsCd);
        }
    }

    // !!!PSPA0UM01.xml과 다르게 주석 처리 서류목록에는 소송관계인유형 콤보박스 고려하지 않으므로(고려되는 사건이라면 사건확인자동수행하질 않기 때문)
    // scwin.fnSetLwstRltnrTyp();

    // ### !!!PSPA0UM01.xml scwin.fnSelCortComCdByLwstTaskTyp 로직 변형 End ###
    // ###################### 로직 End ###############################
    // 법원코드와 사건구분코드 유효한지 확인
    if (dlt_cs_cortCd.getAllJSON().some(el => el.value == String(cortCd)) && dlt_cs_csDvsCd.getAllJSON().some(el => el.value == String(csDvsCd))) {
        return true;
    }

    return false;
}

/**
 * 사건구분 초기화 (사건확인자동수행 전용 함수)
 *
 * 참고: !!!PSPA0UM01 scwin.fnCsDvsInit
 * dlt_csDvsCd -> dlt_cs_csDvsCd
 * scwin.dmaDocmt. -> dma_docmt.get 또는 dma_docmt.set
 * sbx_elctnLwstTaskTypCd.getValue() -> dma_docmt.get("elctnLwstTaskTypCd")
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.12.17.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.fnCsDvsInitForNxtStep = function() {
	try {
		dlt_cs_csDvsCd.removeAll();

	    // csDvsInqCrtrVal(selsys) 처리
	    // 법무사기록열람신청서
	    if(dma_docmt.get("ofdocDvsCd") == psp.C.JAPANINFOSIN) {
	        if(psp.C.PSP_CV == dma_docmt.get("elctnLwstTaskTypCd")) {
	            dma_docmt.set("csDvsInqCrtrVal", "1830A5");
	        } else if (psp.C.PSP_KS == dma_docmt.get("elctnLwstTaskTypCd")) {
	            dma_docmt.set("csDvsInqCrtrVal", "6935");
	        } else if (psp.C.PSP_HS == dma_docmt.get("elctnLwstTaskTypCd")) {
	            dma_docmt.set("csDvsInqCrtrVal", "745");
	        } else if (psp.C.PSP_PT == dma_docmt.get("elctnLwstTaskTypCd")) {
	            dma_docmt.set("csDvsInqCrtrVal", "45");
	        } else {
	            dma_docmt.set("csDvsInqCrtrVal", "");
	        }
	    }
	} catch(error) {
        _error("pspdoc.fnCsDvsInitForNxtStep", "호출 중 에러", error.stack);
	}
}

/**
 * 가사서류의 과태료/감치 사건, 가족관계등록비송사건의 사건구분코드 설정
 *
 * 참고: !!!PSPA0UM01 scwin.fnSetCsDvsCdPKS
 * dlt_csDvsCd -> dltCsDvsCd
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.03.   백인호        [NELS]최초 생성
 *  2026.03.12.               [26A-PSP-0032]개인회생절차신청서의 채권자목록 상세주소 입력 개선 - (151)드합 코드 변경
 * ============= ============ ==========================
 */
pspdoc.fnSetCsDvsCdPKS = function (ofdocClCd, ofdocDvsCd, dmaDocmtJson, dltCsDvsCd) {
    const elctnLwstTaskTypCd = dmaDocmtJson.elctnLwstTaskTypCd;

    // 과태료/감치 사건
    if ("52" == ofdocClCd || "E3" == ofdocClCd) {
        if (psp.C.SINSA == ofdocDvsCd) {
            dltCsDvsCd.removeAll();
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["162", "느단"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["461", "후개"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["463", "후기"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["150", "드단"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["211", "즈기"]);

            // 문건에 따른 사건구분(정브,정스) 추가
        } else {
            dltCsDvsCd.removeAll();

            if (psp.C.HANGGOCHUIHA == ofdocDvsCd || psp.C.JEAHANGGO == ofdocDvsCd || psp.C.HANGGOIYU == ofdocDvsCd) {
                if (psp.C.HANGGOCHUIHA == ofdocDvsCd || psp.C.HANGGOIYU == ofdocDvsCd) {
                    pspscrn.autoCompleteInsertData(dltCsDvsCd, ["245", "정드"]);
                }
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["246", "정브"]);
                if (psp.C.JEAHANGGO == ofdocDvsCd){
                    pspscrn.autoCompleteInsertData(dltCsDvsCd, ["247", "정스"]);
                }

            } else if (psp.C.JEAHANGGOIYU == ofdocDvsCd || psp.C.JEAHANGGOCHUIHA == ofdocDvsCd) {
            	pspscrn.autoCompleteInsertData(dltCsDvsCd, ["246", "정브"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["247", "정스"]);
            } else {
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["245", "정드"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["246", "정브"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["247", "정스"]);
                if(psp.C.DAPBYUNSEOSIN == ofdocDvsCd || psp.C.SINCGMEAN_WONINUPD == ofdocDvsCd || psp.C.SINCHUIHA == ofdocDvsCd
                        ||  psp.C.HANGGO == ofdocDvsCd || psp.C.JSHANGGO == ofdocDvsCd){
                        pspscrn.autoCompleteDeleteItemValue(dltCsDvsCd, "246"); // 정브
                        pspscrn.autoCompleteDeleteItemValue(dltCsDvsCd, "247"); // 정스
                } else if (psp.C.DOCSBCTSIN == ofdocDvsCd || psp.C.FACTINQCTSIN == ofdocDvsCd || psp.C.HANGGOCHUIHA == ofdocDvsCd) {
                    pspscrn.autoCompleteDeleteItemValue(dltCsDvsCd, "247"); // 정스
                }
            }
        }

        // 가족관계등록비송 사건
    } else if ("51" == ofdocClCd || "E4" == ofdocClCd) {
        dltCsDvsCd.removeAll();
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["423", "호기"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["424", "호명"]);

        // 소송유형이 가사이면서 인지액환급청구, 재판기록열람신청서(가사), 법무사기록열람신청 일 때 호기, 호명, 정드 사건에 사건구분코드 추가
    } else if (psp.C.SO_KIND_PKS == elctnLwstTaskTypCd && (psp.C.INGI_GENERAL == ofdocDvsCd || psp.C.WKSRECORDOPENSIN == ofdocDvsCd || psp.C.JAPANINFOSIN == ofdocDvsCd)) {
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["245", "정드"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["423", "호기"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["424", "호명"]);

        // 가사 사건 자녀양육안내 소감문은 드단(150),드합(151),재드단(152),재드합(153) 만 제출 가능하도록 제한
    } else if (psp.C.SO_KIND_PKS == elctnLwstTaskTypCd && psp.C.CHILDGROWGDSOGAM == ofdocDvsCd) {
        dltCsDvsCd.removeAll();
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["150", "드단"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["151", "드합"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["152", "재드단"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["153", "재드합"]);
    }
};

/**
 * 회생파산 사건코드에 따른 사건구분코드 설정
 *
 * 참고: !!!PSPA0UM01 scwin.fnSetCsDvsCdPHP
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.03.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.fnSetCsDvsCdPHP = function (elctnLwstTaskTypCd, intgCsNmCd, ofdocDvsCd, csNo, dmaDocmtJson, dltCsDvsCd) {
    if (elctnLwstTaskTypCd != psp.C.SO_KIND_PHP || intgCsNmCd == "") {
        return;
    }
    dltCsDvsCd.removeAll();

    if (ofdocDvsCd == psp.C.CRDJSJPCHA) { // 채권조사확정재판 취하서인 경우
        if (intgCsNmCd == psp.C.IRPROC) {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["254", "개확"]);
        } else if (intgCsNmCd == psp.C.IBPROC) {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["295", "하확"]);
        } else if (intgCsNmCd == psp.C.CRPROC) {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["293", "회확"]);
        } else if (intgCsNmCd == psp.C.CBPROC) {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["295", "하확"]);
        } else if (intgCsNmCd == psp.C.GRPROC) {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["293", "회확"]);
        }
        return;
    }

    if (intgCsNmCd == psp.C.IRPROC) {
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["253", "개회"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["254", "개확"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["255", "개보"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["290", "개기"]);
    } else if (intgCsNmCd == psp.C.IBPROC) {
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["210", "하단"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["214", "하면"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["295", "하확"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["296", "하기"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["017", "하"]);
    } else if (intgCsNmCd == psp.C.CRPROC) {
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["292", "회합"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["293", "회확"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["294", "회기"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["180", "회"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["202", "화"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["257", "화보"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["258", "회보"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["298", "국지"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["297", "국승"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["303", "간회합"]);
    } else if (intgCsNmCd == psp.C.CBPROC) {
        // 송달용채권자리스트인 경우 회합사건구분만 조회
        if (ofdocDvsCd == psp.C.SDCRDTRLIST) {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["209", "하합"]);
        } else {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["209", "하합"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["295", "하확"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["296", "하기"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["298", "국지"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["297", "국승"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["017", "하"]);
        }
    } else if (intgCsNmCd == psp.C.GRPROC) {
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["291", "회단"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["293", "회확"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["294", "회기"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["302", "간회단"]);
    } else if (intgCsNmCd == psp.C.GTPROC) {
        // 휴대전화를 통한 정보수신 신청서일경우 사건구분설정
        if (psp.C.CPEMAILALRAMSIN == ofdocDvsCd) {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["210", "하단"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["214", "하면"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["253", "개회"]);
        } else {
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["210", "하단"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["214", "하면"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["295", "하확"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["296", "하기"]);
            pspscrn.autoCompleteInsertData(dltCsDvsCd, ["017", "하"]);
        }
    } else {
        // 소송구조 신청 처리
        if (ofdocDvsCd == psp.C.SINSA && intgCsNmCd == "309") {
            if (dmaDocmtJson.elpEcdocMclCd == "13") { // 개인회생
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["253", "개회"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["254", "개확"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["255", "개보"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["290", "개기"]);
            } else if (dmaDocmtJson.elpEcdocMclCd == "14") { // 개인파산
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["210", "하단"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["214", "하면"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["295", "하확"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["296", "하기"]);
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["017", "하"]);
            }
        // 소송구조 취소신청서 처리
        } else if (ofdocDvsCd == psp.C.SINSA && intgCsNmCd == "326") {
            if (dmaDocmtJson.elpEcdocMclCd == "13") { // 개인회생
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["290", "개기"]);
            } else if (dmaDocmtJson.elpEcdocMclCd == "14") { // 개인파산
                pspscrn.autoCompleteInsertData(dltCsDvsCd, ["296", "하기"]);
            }
        }
    }
};

/**
 * 지급명령 사건코드에 따른 사건구분코드 설정
 *
 * 참고: !!!PSPA0UM01 scwin.fnSetCsDvsCdPDC
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.03.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.fnSetCsDvsCdPDC = function (elctnLwstTaskTypCd, ofdocDvsCd, dmaDocmtJson, dltCsDvsCd) {
    if (elctnLwstTaskTypCd == psp.C.SO_KIND_PDC && ofdocDvsCd == psp.C.PAPERSAGUNGITA) {
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["012", "차"]);
    }
};

/**
 * 비송과태료 사건구분코드 설정
 *
 * 참고: !!!PSPA0UM01 scwin.fnSetCsDvsCdPEG
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.03.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.fnSetCsDvsCdPEG = function (elctnLwstTaskTypCd, cateGory, dmaDocmtJson, dltCsDvsCd) {
    if (elctnLwstTaskTypCd != psp.C.SO_KIND_PEG || cateGory == "") {
        return;
    }
    dltCsDvsCd.removeAll();
    if ("E1" == cateGory || "53" == cateGory || "54" == cateGory) {
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["216", "비단"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["215", "비합"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["272", "재비단"]);
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["271", "재비합"]);
    } else if (cateGory == "E2") {
        pspscrn.autoCompleteInsertData(dltCsDvsCd, ["179", "과"]);
    }
};

/**
 * 사건확인
 *
 * 사전에 초기화 필요한 컴포넌트
 * - dma_mvmnNxtStep: 에러 발생 시 컴포넌트 focus위해 compId 값 사용
 *
 * 참고: !!!PSPA0UM01 scwin.fnConfirm
 *
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.03.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.fnConfirmCsIdnty = async function() {
    const dmaDocmtJson = dma_docmt != null ? dma_docmt.getJSON() : {};

    // dmaDocmtJson 값
    const cortCd = dmaDocmtJson.cortCd;
    const csNo = dmaDocmtJson.csNo;
    const csDvsCd = scutilo.isNotEmpty(csNo) ? String(csNo).substring(4, 7) : "";
    const elctnLwstTaskTypCd = dmaDocmtJson.elctnLwstTaskTypCd;

    // ################### 컴포넌트 및 함수 선언 Start ###################

    // dma_pageParam
    if ($p.getComponentById("dma_cs_pageParam") == null) {
        psp.createDma([
            { "dataType":"text", "id":"systmCd" , "name":"시스템코드"},
            { "dataType":"text", "id":"jdcpcOfcwkTaskTypCd" , "name":"재판사무업무유형코드"},
            { "dataType":"text", "id":"cortCd" , "name":"법원코드"},
            { "dataType":"text", "id":"csNo" , "name":"사건번호"},
            { "dataType":"text", "id":"dlvrRgstNo" , "name":"송달등기번호"},
            { "dataType":"text", "id":"ecdocPayTrgtYn" , "name":"전자문서납부대상여부"},
            { "dataType":"text", "id":"ofdocDvsCd" , "name":"문건구분코드"},
            { "dataType":"text", "id":"docNm" , "name":"문서이름"},
            { "dataType":"text", "id":"ecazDocSrno" , "name":"결재일련번호"},
            { "dataType":"text", "id":"postPage" , "name":"다음페이지"},
            { "dataType":"text", "id":"elctnLwstTaskTypCd" , "name":"전자소송업무유형코드"},
            { "dataType":"text", "id":"intgCsNmCd" , "name":"통합사건명코드"},
            { "dataType":"text", "id":"dlvrplDvsCd" , "name":"송달처구분코드"},
            { "dataType":"text", "id":"cjsAgntYn" , "name":"법무사대리인여부"},
            { "dataType":"text", "id":"prmsnTyp" , "name":"허가종류"},
            { "dataType":"text", "id":"reltDocId" , "name":"관련문서ID"},
            { "dataType":"text", "id":"btprtNm" , "name":"당사자이름"},
            { "dataType":"text", "id":"lwstTaskTypNm" , "name":"업무유형코드이름"},
            { "dataType":"text", "id":"elpEcdocLclCd" , "name":"소송포털전자문서대분류코드"},
            { "dataType":"text", "id":"elpEcdocMclCd" , "name":"소송포털전자문서중분류코드"},
            { "dataType":"text", "id":"ofdocClCd" , "name":"문건분류코드"},
            { "dataType":"text", "id":"elpEcdocLstSeq" , "name":"소송포털전자문서목록순번"},
            { "dataType":"text", "id":"elpCsNmDtlVal" , "name":"전자소송사건명상세값"},
            { "dataType":"text", "id":"wecCsYn" , "name":"전자독촉사건여부"},
            { "dataType":"text", "id":"pksMenuCd" , "name":"가사사건메뉴코드"},
            { "dataType":"text", "id":"docmtNmnrDlvrplDvsNm" , "name":"위임인송달처구분명"},
            { "dataType":"text", "id":"docmtNmnrNm" , "name":"위임인명"},
            { "dataType":"text", "id":"docmtNmnrId" , "name":"위임인ID"},
            { "dataType":"text", "id":"docmtNmnrDlvrplDvsCd" , "name":"위임인송달처구분코드"},
            { "dataType":"text", "id":"docmtNmnrPrtcpnDvsCd" , "name":"위임인참가인구분코드"},
            { "dataType":"text", "id":"docmtNmnrAgntDvsCd" , "name":"위임인대리인구분코드"},
            { "dataType":"text", "id":"btprtDvsCd" , "name":"당사자구분코드"},
            { "dataType":"text", "id":"btprtSeq" , "name":"당사자순번"},
            { "dataType":"text", "id":"agntSeq" , "name":"대리인순번"},
            ], "dma_cs_pageParam", $p.getFrameId());
    }

    // dma_csIdnty
    if ($p.getComponentById("dma_cs_csIdnty") == null) {
        psp.createDma([
            { "dataType":"text", "id":"elctnLwstTaskTypCd", "name":"전자소송업무유형코드"},
            { "dataType":"text", "id":"cortCd", "name":"법원코드"},
            { "dataType":"text", "id":"csNo", "name":"사건번호" },
            { "dataType":"text", "id":"lwstRltnrTypCd", "name":"소송관계인유형코드" },
            { "dataType":"text", "id":"intgCsNmCd", "name":"통합사건명코드"},
            { "dataType":"text", "id":"ofdocDvsCd", "name":"문건코드"},
            { "dataType":"text", "id":"docNm", "name":"문건명" },
            { "dataType":"text", "id":"csDvsCd", "name":"사건구분코드"},
            { "dataType":"text", "id":"lwstRltnrSearchYn", "name":"소송관계인 관련여부" },
            { "dataType":"text", "id":"etcYn", "name":"법무사외 3자여부" },
            { "dataType":"text", "id":"etcYnCJS", "name":"법무사 3자여부" },
            { "dataType":"text", "id":"sbmteId", "name":"제출자 ID" },
            { "dataType":"text", "id":"dlvrRgstNo", "name":"송달등기번호" },
            { "dataType":"text", "id":"aplfrmKndCd", "name":"신청서 종류코드" },
            { "dataType":"text", "id":"txtBtprtNm", "name":"당사자명" },
            { "dataType":"text", "id":"elpEcdocLclCd", "name":"소송포털전자문서대분류코드" },
            { "dataType":"text", "id":"elpEcdocMclCd", "name":"소송포털전자문서중분류코드" },
            { "dataType":"text", "id":"ofdocClCd", "name":"문건분류코드" },
            { "dataType":"text", "id":"elpEcdocLstSeq", "name":"소송포털전자문서목록순번" },
            { "dataType":"text", "id":"elpCsNmDtlVal", "name":"전자소송사건명상세값" },
            { "dataType":"text", "id":"dlvrplDvsCd", "name":"송달처구분코드" },
            ], "dma_cs_csIdnty", $p.getFrameId());
    }

    // sbm_excuteCsIdnty
    const exSbmExcuteCsIdnty = function() {
        if ($p.getComponentById("sbm_cs_excuteCsIdnty") == null) {
            psp.createSbm({
                "id"                 : "sbm_cs_excuteCsIdnty",
                "ref"                : "data:json, {'id':'dma_cs_csIdnty','key':'dma_csIdnty'}",         // 요청보낼 데이터
                // "target"             : "data:json, {'id':'','key':''}",        // 응답받을 데이터
                "action"             : "/psp/pspA0u/excuteCsIdnty.on",
                "mediatype"          : "application/json",
                "mode"               : "synchronous",
                "method"             : "post",
                "processMsg"         : "사건 확인 중입니다.", // 메시지문자열
                "submitDoneHandler"  : sbmExcuteCsIdntySubmitdone,
                "submitErrorHandler" : sbmExcuteCsIdntySubmiterror
            });
        }
        com.executeSubmission(sbm_cs_excuteCsIdnty);
    }

    // sbm_excuteCsIdntySdYenapSin
    const exSbmExcuteCsIdntySdYenapSin = function() {
        if ($p.getComponentById("sbm_cs_excuteCsIdntySdYenapSin") == null) {
            psp.createSbm({
                "id"                 : "sbm_cs_excuteCsIdntySdYenapSin",
                "ref"                : "data:json, {'id':'dma_cs_csIdnty','key':'dma_csIdnty'}",         // 요청보낼 데이터
                // "target"             : "data:json, {'id':'','key':''}",        // 응답받을 데이터
                "action"             : "/psp/pspA0u/excuteCsIdntySdYenapSin.on",
                "mediatype"          : "application/json",
                "mode"               : "synchronous",
                "method"             : "post",
                "processMsg"         : "사건 확인 중입니다.", // 메시지문자열
                "submitDoneHandler"  : sbmExcuteCsIdntySubmitdone,
                "submitErrorHandler" : sbmExcuteCsIdntySubmiterror
            });
        }
        com.executeSubmission(sbm_cs_excuteCsIdntySdYenapSin);
    }

    // sbm_excuteCsIdntyWsim
    const exSbmExcuteCsIdntyWsim = function() {
        if ($p.getComponentById("sbm_cs_excuteCsIdntyWsim") == null)  {
            psp.createSbm({
                "id"                 : "sbm_cs_excuteCsIdntyWsim",
                "ref"                : "data:json, {'id':'dma_cs_csIdnty','key':'dma_csIdnty'}",         // 요청보낼 데이터
                // "target"             : "data:json, {'id':'','key':''}",        // 응답받을 데이터
                "action"             : "/psp/pspA0u/excuteCsIdntyWsim.on",
                "mediatype"          : "application/json",
                "mode"               : "synchronous",
                "method"             : "post",
                "processMsg"         : "사건 확인 중입니다.", // 메시지문자열
                "submitDoneHandler"  : sbmExcuteCsIdntySubmitdone,
                "submitErrorHandler" : sbmExcuteCsIdntySubmiterror
            });
        }
        com.executeSubmission(sbm_cs_excuteCsIdntyWsim);
    }
    // sbm_excuteCsIdnty_submitdone Start
    const sbmExcuteCsIdntySubmitdone = async function(e) {
        try {
            const dmaDocmtJson = dma_docmt != null ? dma_docmt.getJSON() : {};

            var resptxtobj = JSON.parse(e.responseText);
            var dataobj = resptxtobj.data;
            
            var confirmResult = dataobj.scSbmsnInf;
            if (null == confirmResult) {
                return;
            }
            dma_cs_pageParam.set("elpEcdocLclCd", dmaDocmtJson.elpEcdocLclCd);
            dma_cs_pageParam.set("elpEcdocMclCd", dmaDocmtJson.elpEcdocMclCd);
            dma_cs_pageParam.set("ofdocClCd", dmaDocmtJson.ofdocClCd);
            dma_cs_pageParam.set("elpEcdocLstSeq", dmaDocmtJson.elpEcdocLstSeq);

            //나의 사건에 등록해야 할 경우
            if (confirmResult.myCsYn == "N") {
                let msg = scutilo.getMsg(pspmsg.PSP.C_0015); // 입력하신 사건은 전자소송진행에 동의하지 않은 사건입니다. \n전자제출을 원하시면 [나의전자소송->전자소송사건등록] 메뉴에서 사건을 등록하셔야 합니다. \n등록을 하시겠습니까?",
                let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                if (true == rslt) {
                    dma_cs_pageParam.setEmptyValue();
                    dma_cs_pageParam.set("elpEcdocLclCd", dmaDocmtJson.elpEcdocLclCd);
                    dma_cs_pageParam.set("elpEcdocMclCd", dmaDocmtJson.elpEcdocMclCd);
                    dma_cs_pageParam.set("ofdocClCd", dmaDocmtJson.ofdocClCd);
                    dma_cs_pageParam.set("elpEcdocLstSeq", dmaDocmtJson.elpEcdocLstSeq);
                    dma_cs_pageParam.set("systmCd", confirmResult.systmCd);
                    dma_cs_pageParam.set("jdcpcOfcwkTaskTypCd", confirmResult.jdcpcOfcwkTaskTypCd);
                    dma_cs_pageParam.set("elctnLwstTaskTypCd", elctnLwstTaskTypCd);
                    dma_cs_pageParam.set("cortCd", confirmResult.cortCd);
                    dma_cs_pageParam.set("csNo", confirmResult.csNo);
                    dma_cs_pageParam.set("dlvrRgstNo", confirmResult.dlvrRgstNo);
                    dma_cs_pageParam.set("ecdocPayTrgtYn", dmaDocmtJson.ecdocPayTrgtYn);
                    dma_cs_pageParam.set("ofdocDvsCd", dmaDocmtJson.ofdocDvsCd);
                    dma_cs_pageParam.set("docNm", dmaDocmtJson.docNm);
                    dma_cs_pageParam.set("ecazDocSrno", dma_cs_scwin.get("ecazDocSrno"));
                    dma_cs_pageParam.set("postPage", confirmResult.postPage);

                    if (elctnLwstTaskTypCd == psp.C.SO_KIND_PHP) {
                        dma_cs_pageParam.set("intgCsNmCd", dmaDocmtJson.intgCsNmCd);
                        dma_cs_pageParam.set("elpCsNmDtlVal", dmaDocmtJson.elpCsNmDtlVal);
                    }
                    var pageParam = dma_cs_pageParam.getJSON();
                    psp.loadPage("PSP251M01", pageParam);
                    return true;
                } else {
                    return false;
                }
            }
            // 신청사건일 경우 전자소송동의 화면으로 이동한다.
            // 알림신청서일경우는 제외
            if ((psp.C.CPEMAILALRAMSIN != dmaDocmtJson.ofdocDvsCd) && (dmaDocmtJson.ofdocDvsCd == psp.C.SINSA || elctnLwstTaskTypCd == psp.C.SO_KIND_PHP || (elctnLwstTaskTypCd == psp.C.SO_KIND_PGJ && dmaDocmtJson.ofdocDvsCd == psp.C.JAESANSEARCHSIN))) {
            	if (elctnLwstTaskTypCd == psp.C.SO_KIND_PHP) {
                    dma_cs_pageParam.set("ecdocPayTrgtYn", dmaDocmtJson.ecdocPayTrgtYn);
                    var dlvrplDvsCd = scutilo.isEmpty(confirmResult.dlvrplDvsCd) ? dma_cs_scwin.get("dlvrplDvsCd") : confirmResult.dlvrplDvsCd;
                    dma_cs_pageParam.set("dlvrplDvsCd", dlvrplDvsCd);
                    dma_cs_pageParam.set("cjsAgntYn", dmaDocmtJson.cjsAgntYn);  // 법무사대리인여부 파람추가

                    // 회생파산 사건의 사실조회회신인 경우 문서제출번호, 결재일련번호 추가
                    if (dma_cs_scwin.get("bDlvrRgstNoYn") == true) {
                    dma_cs_pageParam.set("dlvrRgstNo", confirmResult.dlvrRgstNo);
                    dma_cs_pageParam.set("ecazDocSrno", dma_cs_scwin.get("ecazDocSrno"));
                    }
                }

                dma_cs_pageParam.set("ofdocDvsCd", dmaDocmtJson.ofdocDvsCd);
                dma_cs_pageParam.set("docNm", dmaDocmtJson.docNm);
                dma_cs_pageParam.set("systmCd", confirmResult.systmCd);
                dma_cs_pageParam.set("jdcpcOfcwkTaskTypCd", confirmResult.jdcpcOfcwkTaskTypCd);
                dma_cs_pageParam.set("lwstTaskTypNm", dmaDocmtJson.lwstTaskTypNm);
                dma_cs_pageParam.set("cortCd", confirmResult.cortCd);
                dma_cs_pageParam.set("csNo", confirmResult.csNo);
                dma_cs_pageParam.set("intgCsNmCd", dmaDocmtJson.intgCsNmCd);
                dma_cs_pageParam.set("elpCsNmDtlVal", dmaDocmtJson.elpCsNmDtlVal);
                dma_cs_pageParam.set("btprtNm", dma_cs_scwin.get("btprtNm")); // 당사자명
                dma_cs_pageParam.set("elctnLwstTaskTypCd", elctnLwstTaskTypCd);
                dma_cs_pageParam.set("dlvrplDvsCd", scutilo.isEmpty(confirmResult.dlvrplDvsCd) ? dma_cs_scwin.get("dlvrplDvsCd") : confirmResult.dlvrplDvsCd); // 송달처구분코드 세팅 추가 (24-10-23)


                // 1회기일 이전이거나 전자소송중나의사건에 등록이 안되었으면 사건등록 여부를 묻는다.
                var bInsMyCs = false;
                // 나의 사건에 등록해야 되는 경우
                if (confirmResult.isMySagunReg == "true") {
                    // 종이소송일경우
                    if (confirmResult.lwstDvsCd == psp.C.PAPER_SOSONG) {
                        if (dmaDocmtJson.ofdocDvsCd == psp.C.JAESANSEARCHSIN) {
                            bInsMyCs = true;
                        }
                        // 1회기일 이전인 경우
                        if (confirmResult.isFirstGiil == "true") {
                            bInsMyCs = true;
                        }
                    } else {
                        bInsMyCs = true;
                    }
                }
                if (bInsMyCs) {
                    var msg = scutilo.getMsg(pspmsg.PSP.C_0093, confirmResult.userSaNo, confirmResult.csNm); // 본안사건 <%s> <%s> 사건에 대한 \n전자소송 동의를 하셔야 신청서를 제출하실 수 있습니다. \n지금 전자소송사건등록 화면으로 이동하시겠습니까?
                    let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                    if (true == rslt) {
                        dma_cs_pageParam.set("postPage", "PSPA0UM01.xml");
                        var pageParam = dma_cs_pageParam.getJSON();
                        psp.loadPage("PSP251M01", pageParam);
                        return true;
                    } else {
                        return false;
                    }
                }

                var pageParam = dma_cs_pageParam.getJSON();

                // E-FORM, 첨부방식 분기 문서 지정
                if (dmaDocmtJson.elpCsNmDtlVal == psp.C.IRPROC
                    && [psp.C.CGJLISTMOIDFYSIN, psp.C.CRDTRREPAYPLANMODIFYSIN, psp.C.REPAYPLANMODIFYSIN,
                    psp.C.IRCRDTRBOJUNG, psp.C.CRDTRREPAYPLANBOJUNG, psp.C.REPAYPLANBOJUNG].includes(dmaDocmtJson.ofdocDvsCd)) {
                    // 보정서(채권자목록), 보정서(변제계획안), 보정서(채권자목록 및 변제계획안), 채권자목록 수정허가 신청서, 채권자목록 수정허가신청 및 변제계획 수정안 제출서, 변제계획 수정안 제출서
                    psp.loadPage("PSPA2SM01", { ...pageParam, confirmResultPostPage: confirmResult.postPage }); // 작성방식선택(회생파산) 화면 이동

                } else if (dmaDocmtJson.elpCsNmDtlVal == psp.C.IBPROC && dmaDocmtJson.ofdocDvsCd == psp.C.PASANBOGOSEOE) { //개인파산이고 파산관재인보고서일 경우
                    //선임되고 사건이 가능한 기간인지 확인 로직 추가
                    if (await pspdoc.fnPasanBogoSbmsnChk() !== true) {
                        _debug("본 사건번호로 파산관재인보고서 제출 불가능");
                        return false;
                    }
                    psp.loadPage("PSPA2SM01", { ...pageParam, confirmResultPostPage: confirmResult.postPage }); // 작성방식선택(회생파산) 화면 이동

                } else if (elctnLwstTaskTypCd == psp.C.SO_KIND_PHP && [psp.C.CGHJSINE, psp.C.IUISINE].includes(dmaDocmtJson.ofdocDvsCd)
                    && dmaDocmtJson.ecdocWrtMeansDvsCd == "03") { // 채권확정신고서, 이의신청서 중 작성방식이 이폼+파일첨부("03")인 경우
                    psp.loadPage("PSPA2SM01", { ...pageParam, confirmResultPostPage: confirmResult.postPage }); // 작성방식선택(회생파산) 화면 이동

                } else {
                    psp.loadPage(confirmResult.postPage, pageParam);
                }
                return;
            }

            //서증의 경우에는 전자독촉에서 넘어온 사건의 경우에는 전자독촉 기록에서 서증을 낼지 물어본다.
            if (psp.C.SEOJDOC == dmaDocmtJson.ofdocDvsCd) {
                if (confirmResult.wecCsYn == "Y") {
                    dma_cs_pageParam.setEmptyValue();
                    dma_cs_pageParam.set("elpEcdocLclCd", dmaDocmtJson.elpEcdocLclCd);
                    dma_cs_pageParam.set("elpEcdocMclCd", dmaDocmtJson.elpEcdocMclCd);
                    dma_cs_pageParam.set("ofdocClCd", dmaDocmtJson.ofdocClCd);
                    dma_cs_pageParam.set("elpEcdocLstSeq", dmaDocmtJson.elpEcdocLstSeq);
                    var msg = scutilo.getMsg(pspmsg.PSP.C_0057); // 해당사건은 전자독촉에서 본안사건으로 변경된 사건입니다.\n기존의 전자독촉사건의 기록을 서증으로 제출하시겠습니까?
                    let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                    if (true == rslt) {
                        dma_cs_pageParam.set("wecCsYn", "Y");
                    } else {
                        dma_cs_pageParam.set("wecCsYn", "N");
                    }
                }
            }

            // 부동산소유권이전등기촉탁신청서의 경우에는 이전등기와 동시에 신청해야 하는 설정등기가 있는지 확인한다.
            if (psp.C.BUDONGSANSOUGSCSED == dmaDocmtJson.ofdocDvsCd) {
                var msg = scutilo.getMsg(pspmsg.PSP.C_0435); // 귀하가 제출하는 이전등기와 신청해야 하는 설정등기가 있습니까?
                let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                if (true == rslt) {
                    var msg = scutilo.getMsg(pspmsg.PSP.C_0436); // 전자촉탁 이전등기와 설정등기의 접수되는 시점의 차이로 각하될 수 있습니다.\n그래도 전자촉탁을 하시겠습니까?
                    let rslt2 = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                    if (false == rslt2) {
                        return false;
                    }
                } else {
                    return false;
                }
            }

            postPage = confirmResult.postPage;

            dma_cs_pageParam.set("lwstTaskTypNm", dmaDocmtJson.lwstTaskTypNm);
            dma_cs_pageParam.set("systmCd", confirmResult.systmCd);
            dma_cs_pageParam.set("jdcpcOfcwkTaskTypCd", confirmResult.jdcpcOfcwkTaskTypCd);
            dma_cs_pageParam.set("cortCd", confirmResult.cortCd);
            dma_cs_pageParam.set("csNo", confirmResult.csNo);
            dma_cs_pageParam.set("dlvrRgstNo", confirmResult.dlvrRgstNo);
            dma_cs_pageParam.set("ecdocPayTrgtYn", dmaDocmtJson.ecdocPayTrgtYn);
            dma_cs_pageParam.set("ecazDocSrno", dma_cs_scwin.get("ecazDocSrno"));
            dma_cs_pageParam.set("elctnLwstTaskTypCd", confirmResult.elctnLwstTaskTypCd);
            dma_cs_pageParam.set("pksMenuCd", dmaDocmtJson.pksMenuCd); //가사 소장, 심판청구서, 조정신청서의 경우 홈페이지 사건메뉴코드 추가

            // 알림신청서일경우
            if (psp.C.CPEMAILALRAMSIN == dmaDocmtJson.ofdocDvsCd) {
                // 신청인 정보 설정
                dma_cs_pageParam.set("docmtNmnrDlvrplDvsNm", confirmResult.docmtNmnrDlvrplDvsNm);
                dma_cs_pageParam.set("docmtNmnrNm", confirmResult.docmtNmnrNm);
                dma_cs_pageParam.set("docmtNmnrId", confirmResult.docmtNmnrId);
                dma_cs_pageParam.set("docmtNmnrDlvrplDvsCd", confirmResult.docmtNmnrDlvrplDvsCd);
                dma_cs_pageParam.set("docmtNmnrPrtcpnDvsCd", confirmResult.docmtNmnrPrtcpnDvsCd);
                dma_cs_pageParam.set("docmtNmnrAgntDvsCd", confirmResult.docmtNmnrAgntDvsCd);
                dma_cs_pageParam.set("btprtDvsCd", confirmResult.btprtDvsCd);
                dma_cs_pageParam.set("btprtSeq", confirmResult.btprtSeq);
                dma_cs_pageParam.set("agntSeq", confirmResult.agntSeq);
            }

            //준재심신청서의 경우 본사건의 사건명코드를 전달한다.
            if (psp.C.JAESIMSIN == dmaDocmtJson.ofdocDvsCd) {
                dma_cs_pageParam.set("intgCsNmCd", confirmResult.intgCsNmCd);
                dma_cs_pageParam.set("elpCsNmDtlVal", dmaDocmtJson.elpCsNmDtlVal);
            }

            // 지급명령 사건구분 선택 시 시스템코드 변경 Start
            if (psp.C.CHAJUN == csDvsCd || psp.C.CHA == csDvsCd) {
                dma_cs_pageParam.set("systmCd", "LDC");
                dma_cs_pageParam.set("jdcpcOfcwkTaskTypCd", psp.C.DC);
                dma_cs_pageParam.set("elctnLwstTaskTypCd", psp.C.SO_KIND_PDC);
            }

            // 부동산관리명령신청서인 경우, 사건명코드를 전달
            if (psp.C.SO_KIND_PGJ == elctnLwstTaskTypCd || psp.C.BDSGRORDSIN_DOCCD == dmaDocmtJson.ofdocDvsCd) {
                dma_cs_pageParam.set("intgCsNmCd", dmaDocmtJson.intgCsNmCd);
                dma_cs_pageParam.set("elpCsNmDtlVal", dmaDocmtJson.elpCsNmDtlVal);
            }

            // 민사의 공동소송참가 신청서는 당사자 구분을 넘긴다.
            // 가사, 행정, 특허의 경우 민사와 동일하도록 추가
            if ((psp.C.SO_KIND_PCV == elctnLwstTaskTypCd || psp.C.SO_KIND_PKS == elctnLwstTaskTypCd
                || psp.C.SO_KIND_PHS == elctnLwstTaskTypCd || psp.C.SO_KIND_PPT == elctnLwstTaskTypCd) && dmaDocmtJson.ofdocDvsCd == psp.C.GONGDCHAMSIN) {
                dma_cs_pageParam.set("dlvrplDvsCd", ""); // PSPA0UM01: sbx_btprtDvsCd.getValue()
            } else {
                var dlvrplDvsCd = scutilo.isEmpty(confirmResult.dlvrplDvsCd) ? dma_cs_scwin.get("dlvrplDvsCd") : confirmResult.dlvrplDvsCd;
                dma_cs_pageParam.set("dlvrplDvsCd", dlvrplDvsCd);
            }

            dma_cs_pageParam.set("ofdocDvsCd", dmaDocmtJson.ofdocDvsCd);
            dma_cs_pageParam.set("docNm", dmaDocmtJson.docNm);

            // 시스템코드가 PDC이고 임의보정서, 지급명령신청(일부)취하서, 조정으로의 이행신청서인 경우 확인메세지를 띄운다
            if (psp.C.SO_KIND_PDC == elctnLwstTaskTypCd) {
                if (psp.C.IMUIBJ == dmaDocmtJson.ofdocDvsCd) {
                    var msg = scutilo.getMsg(pspmsg.PSP.C_0401); // 임의보정서는 법원의 보정명령 없이 신청인이 임의로 보정할 사항이 \n있는 경우 사용하는 화면입니다. 법원의 보정명령에 의해 보정서를\n제출하실 경우에는 각 보정명령에 해당하는 보정서제출 화면을 통하여\n보정서를 제출하시기 바랍니다.\n제출을 진행하시겠습니까?
                    let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                    if (true == rslt) {
                        var pageParam = dma_cs_pageParam.getJSON();
                        psp.loadPage(confirmResult.postPage, pageParam);
                        return true;
                    } else {
                        return false; // 취소 처리시 화면이동없음
                    }
                } else if (psp.C.JIGUBMYUNGCHHA == dmaDocmtJson.ofdocDvsCd || psp.C.JOJUNGSIN == dmaDocmtJson.ofdocDvsCd) {
                    var msg = scutilo.getMsg(pspmsg.PSP.C_0402, dmaDocmtJson.docNm); // 현재 작성하려는 서류는 <%s>입니다.\n서류를 작성하시겠습니까?
                    let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                    if (true == rslt) {
                        var pageParam = dma_cs_pageParam.getJSON();
                        psp.loadPage(confirmResult.postPage, pageParam);
                        return true;
                    } else {
                        return false; // 취소 처리시 화면이동없음
                    }
                }
                // 지급명령(독촉) 답변서 확인메세지 추가
                else if (psp.C.DAPBYUNSEOSIN == dmaDocmtJson.ofdocDvsCd && scutilo.isNotEmpty(confirmResult.csRcrdSndYmd)) { // (asis) sbday
                    var msg = scutilo.getMsg(pspmsg.PSP.C_0405, confirmResult.userSaNo, confirmResult.userSaNo); // [<%s>] 사건은 이미 송부되어, 송부된 사건번호(민사 등)로 답변서를 제출해야 합니다.\n송부되지 않은 당사자에 대한 답변서만 [<%s>] 사건으로 제출할 수 있습니다. \n답변서를 제출하시겠습니까?
                    let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                    if (true == rslt) {
                        var pageParam = dma_cs_pageParam.getJSON();
                        psp.loadPage(confirmResult.postPage, pageParam);
                        return true;
                    } else {
                        return false; // 취소 처리시 화면이동없음
                    }
                }
            }
            var pageParam = dma_cs_pageParam.getJSON();
            psp.loadPage(confirmResult.postPage, pageParam);
        } catch(error) {
            _error("sbmExcuteCsIdntySubmitdone", "호출 중 에러", error.stack);

            // 에러 발생 시 생략하지 않고 다음 단계 화면 이동
            pspdoc.loadNxtStepPageByDma();
            return;
        }
    }
    // sbm_excuteCsIdnty_submitdone End

    // sbmExcuteCsIdntySubmiterror Start (PSPA0UM01에 해당 함수는 없음. 호출 컴포넌트 focus 위해 pspdoc.fnConfirmCsIdnty에 별도로 만듦)
    const sbmExcuteCsIdntySubmiterror = async function(e) {
        // 에러메시지 설정
        let errorMessage = "";
        try {
            errorMessage = JSON.parse(e.responseBody).errors.errorMessage;
        } catch(error) {
            _error("sbmExcuteCsIdntySubmiterror", "호출 중 에러", error.stack);
        }
        if (scutilo.isEmpty(errorMessage)) {
            errorMessage = scutilo.getMsg(pspmsg.PSP.E_0400, "사건확인"); // E_0400: "<%s> 처리중 오류가 발생하였습니다."

        }

        // 본 함수 호출한 컴포넌트
        let comp = null;
        try {
            let compId = dma_mvmnNxtStep.get("compId");
            if (scutilo.isNotEmpty(compId)) {
                comp = $p.getComponentById(compId);
            }
        } catch(error) {
            _error("pspdoc.validateNxtStep", "본 함수 호출한 컴포넌트", error.stack);
        }

        // 에러메시지 출력
        scutilo.showMsg(scglblo.MSG.ERROR, errorMessage, function() {
            if (comp != null && typeof comp.focus === 'function') {
                comp.focus();
            }
        });
    }
    // sbmExcuteCsIdntySubmiterror End

    // fnChkMyCsLst
    // !!!PSPA0UM01.xml scwin.fnChkMyCsLst
    const fnChkMyCsLst = function(dlvrplDvsCd) {
    	if('object' == typeof(dlvrplDvsCd)) return;

    	dma_cs_scwin.set("dlvrplDvsCd", dlvrplDvsCd.toString()); // 송달처구분코드 화면상태값 세팅
        dma_cs_csIdnty.set("dlvrplDvsCd", dlvrplDvsCd.toString()); //송달처구분코드 세팅

        if (psp.C.WSIMINFOSIN == dmaDocmtJson.ofdocDvsCd) {
            exSbmExcuteCsIdntyWsim();
        }
        else if (psp.C.SDYENAPSIN == dmaDocmtJson.ofdocDvsCd) {
            exSbmExcuteCsIdntySdYenapSin();
        }
        else {
            exSbmExcuteCsIdnty();
        }
    }

    // ################### 컴포넌트 및 함수 선언 End ###################

    // ################### confirm (!!!PSPA0UM01.xml scwin.fnConfirm) Start ###################

    // dlvrRgstNo 있는 경우에는 필수 체크한다.
    // 피후견인 재산목록(811), 후견사무보고서(812), 후견감독사무보고서(854), 후견사무보고서(946), 재산목록보고서(947) 의 경우 문서제출번호 필수체크 제외
    // !!!PSPA0WM01.xml과 다르게 서류목록화면에서는 문서제출번호 입력이 필요한 화면은 사건확인자동수행을 하지 않으므로 구현하지 않음.

    // if (!scwin.validate()) {}
    // !!!PSPA0WM01.xml과 다르게 서류목록화면에서는 다른 입력항목이 있는 경우는 사건확인자동수행을 하지 않으므로 구현하지 않음.

    // 행정의 가압류,가처분 신청서인 경우 메시지 팝업
    if ((psp.C.SO_KIND_PHS == elctnLwstTaskTypCd && psp.C.SINSA == dmaDocmtJson.ofdocDvsCd)
        && (psp.C.GAAPSIN == dmaDocmtJson.elpCsNmDtlVal || psp.C.GACHUSIN == dmaDocmtJson.elpCsNmDtlVal)) {
        let sinMsg = "";
        if (psp.C.GAAPSIN == dmaDocmtJson.elpCsNmDtlVal) {
            sinMsg = "가압류";
        } else if (psp.C.GACHUSIN == dmaDocmtJson.elpCsNmDtlVal) {
            sinMsg = "가처분";
        }
        let msg = scutilo.getMsg(pspmsg.PSP.W_0169, sinMsg); //귀하께서 선택하신 <%s> 신청은 공법상 당사자소송을 본안으로 하는 것이어야만 적법한 것으로서 재판을 받을 수 있고 만약 그것이 아니라 일반 민사소송 등을 본안으로 하는 것인 경우에는 부적법하여 제대로 재판을 받을 수 없다는 점을 유의하시기 바랍니다.
        await psp.showMsg(scglblo.MSG.WARN, msg);
    }

    // 본안사건 없음 체크
    // !!!PSPA0WM01.xml과 다르게 서류목록화면에서는 다른 입력항목이 있는 경우는 사건확인자동수행을 하지 않으므로 구현하지 않음.

    // 항고/재항고를 제출할 경우 절차상 항고/재항고할 수 있는 사건인지 검사한다.
    if (!pspdoc.fnChkApalRapl(dmaDocmtJson.ofdocDvsCd, csDvsCd)) {
        return;
    }

    // 메뉴에서 바로 진입된 경우
    // !!!PSPA0WM01.xml과 다르게 서류목록화면에서는 필요하지 않은 로직이므로 구현하지 않음.

    // 전자문서 기본키 셋팅
    dma_cs_csIdnty.set("elpEcdocLclCd", dmaDocmtJson.elpEcdocLclCd);
    dma_cs_csIdnty.set("elpEcdocMclCd", dmaDocmtJson.elpEcdocMclCd);
    dma_cs_csIdnty.set("ofdocClCd", dmaDocmtJson.ofdocClCd);
    dma_cs_csIdnty.set("elpEcdocLstSeq", dmaDocmtJson.elpEcdocLstSeq);


    //회신문서의 경우에는 소송관계인타입을 기타로 한다.(3자인것으로 판단한다)
    // 가사, 행정의 경우 민사와 동일하도록 추가, 상담보고서, 부모교육참여확인서와 재산명시목록의 경우 예외 처리
    // 권리신고서, 제3채무자 진술서, 제3채무자의 권리공탁 신고서, 등록관청의 수리통지서, 등록관청의 불수리통지서, 등록관청의 보정통지서, 후견인, 후견사무보고서(946), 재산목록보고서(947), 가사 사건 자녀양육안내 소감문  처리 추가
    if (((psp.C.SO_KIND_PCV == elctnLwstTaskTypCd || psp.C.SO_KIND_PKS == elctnLwstTaskTypCd || psp.C.SO_KIND_PHS == elctnLwstTaskTypCd) && dmaDocmtJson.ofdocClCd == "18"
        && (dmaDocmtJson.ofdocDvsCd != psp.C.SANGDAMBOGO && dmaDocmtJson.ofdocDvsCd != psp.C.JAESANMYUNG && dmaDocmtJson.ofdocDvsCd != psp.C.PARENTSCONFIRM && dmaDocmtJson.ofdocDvsCd != psp.C.PIHGINJEASDANMOK && dmaDocmtJson.ofdocDvsCd != psp.C.HGINBOGO && dmaDocmtJson.ofdocDvsCd != psp.C.HGINGAMDOKBOGO && dmaDocmtJson.ofdocDvsCd != psp.C.GADREPORT && dmaDocmtJson.ofdocDvsCd != psp.C.JSNREPORT && dmaDocmtJson.ofdocDvsCd != psp.C.CHILDGROWGDSOGAM))
        || (psp.C.SO_KIND_PPT == elctnLwstTaskTypCd && dmaDocmtJson.ofdocClCd == "18") || psp.C.SAMCHEOMUJAJINSUL == dmaDocmtJson.ofdocDvsCd || psp.C.SAMCHEOMUJAGOTACK == dmaDocmtJson.ofdocDvsCd || psp.C.GWANSURITONGJI == dmaDocmtJson.ofdocDvsCd || psp.C.GWANBULSURITONGJI == dmaDocmtJson.ofdocDvsCd || psp.C.GWANBOJUNGTONGJI == dmaDocmtJson.ofdocDvsCd) {
        dma_cs_scwin.set("bDlvrRgstNoYn", true);
        dma_cs_csIdnty.set("lwstRltnrTypCd", "99");

        //제3채무자 진술서, 제3채무자의 권리공탁신고서, 등록관청의 수리통지서, 등록관청의 불수리통지서, 등록관청의 보정통지서의 경우 문서제출번호는 필수이다.
        if (psp.C.SAMCHEOMUJAJINSUL == dmaDocmtJson.ofdocDvsCd || psp.C.SAMCHEOMUJAGOTACK == dmaDocmtJson.ofdocDvsCd || psp.C.GWANSURITONGJI == dmaDocmtJson.ofdocDvsCd || psp.C.GWANBULSURITONGJI == dmaDocmtJson.ofdocDvsCd || psp.C.GWANBOJUNGTONGJI == dmaDocmtJson.ofdocDvsCd) {
            dma_cs_scwin.set("bDlvrRgstNoYn", true);
            dma_cs_csIdnty.set("lwstRltnrTypCd", "99");
            dma_cs_scwin.set("lwstRltnrSearchYn", "N");
            dma_cs_scwin.set("etcYn", "N");
        } else {
            dma_cs_scwin.set("lwstRltnrSearchYn", "Y");
            dma_cs_scwin.set("etcYn", "Y");
        }

    } else {
        //권리신고서의 경우에는 문서제출번호는 없지만 3자가 제출이 가능하도록 해야 한다.
        if (psp.C.RGSINGO == dmaDocmtJson.ofdocDvsCd) {
            dma_cs_scwin.set("bDlvrRgstNoYn", false);
            dma_cs_csIdnty.set("lwstRltnrTypCd", "99");
            dma_cs_scwin.set("lwstRltnrSearchYn", "N");
        } else {
            dma_cs_csIdnty.set("lwstRltnrTypCd", dma_cs_compVal.get("sbx_lwstRltnrTyp"));
        }
    }

    //  지급명령 사건구분 선택 시 시스템코드 변경
    // 민사 가압류,가처분신청서인 경우는 제외
    if ((psp.C.CHAJUN == csDvsCd || psp.C.CHA == csDvsCd) && !(elctnLwstTaskTypCd == psp.C.SO_KIND_PCV && dmaDocmtJson.ofdocDvsCd == psp.C.SINSA && (dmaDocmtJson.elpCsNmDtlVal == psp.C.BJGAAPSIN || dmaDocmtJson.elpCsNmDtlVal == psp.C.BJGACHUSIN))) {
        dma_cs_csIdnty.set("elctnLwstTaskTypCd", psp.C.SO_KIND_PDC);
    }
    else if (psp.C.SO_KIND_PGJ == elctnLwstTaskTypCd && dmaDocmtJson.ofdocDvsCd == psp.C.GONGTAKCHULGBPIN && csDvsCd == "013") {
        dma_cs_csIdnty.set("elctnLwstTaskTypCd", psp.C.SO_KIND_PJH);
        // 집행에 관한 이의 신청서를 제출하는 경우 타경, 타기, 타인, 타배, 타채, 카조, 카불 사건확인 가능하도록 추가
    } else if (psp.C.SO_KIND_PGJ == elctnLwstTaskTypCd && dmaDocmtJson.elpCsNmDtlVal == psp.C.JHIUISIN_WGJ && csDvsCd == "013") { //타경
        dma_cs_csIdnty.set("elctnLwstTaskTypCd", psp.C.SO_KIND_PJH);
    } else if (psp.C.SO_KIND_PGJ == elctnLwstTaskTypCd && dmaDocmtJson.elpCsNmDtlVal == psp.C.JHIUISIN_WGJ && (csDvsCd == "014"    //타기
        || csDvsCd == "200"    //타채
        || csDvsCd == "301"    //타배
        || csDvsCd == "300"    //타인
        || csDvsCd == "212"    //카조
        || csDvsCd == "236"    //카불
    )) {
        dma_cs_csIdnty.set("elctnLwstTaskTypCd", psp.C.SO_KIND_PGJ);
    } else {
        dma_cs_csIdnty.set("elctnLwstTaskTypCd", elctnLwstTaskTypCd);
    }

    dma_cs_csIdnty.set("cortCd", cortCd);
    dma_cs_csIdnty.set("csNo", csNo);
    dma_cs_csIdnty.set("csDvsCd", csDvsCd);

    if (dma_cs_scwin.get("bDlvrRgstNoYn") == true) {
        // dma_cs_csIdnty.set("dlvrRgstNo", ibx_dlvrRgstNo.getValue()); // TODO 문서제출번호 이 부분은 pspdoc.js에서 어떻게 할지
    }
    dma_cs_csIdnty.set("ofdocDvsCd", dmaDocmtJson.ofdocDvsCd);
    dma_cs_csIdnty.set("docNm", dmaDocmtJson.docNm);
    dma_cs_csIdnty.set("lwstRltnrSearchYn", dma_cs_scwin.get("lwstRltnrSearchYn"));
    dma_cs_csIdnty.set("etcYn", dma_cs_scwin.get("etcYn"));
    dma_cs_csIdnty.set("etcYnCJS", dma_cs_scwin.get("etcYnCJS"));

    //신청사건명코드를 설정한다.
    dma_cs_csIdnty.set("intgCsNmCd", dmaDocmtJson.intgCsNmCd);
    dma_cs_csIdnty.set("elpCsNmDtlVal", dmaDocmtJson.elpCsNmDtlVal);
    dma_cs_csIdnty.set("aplfrmKndCd", dmaDocmtJson.aplfrmKndCd);
    dma_cs_csIdnty.set("txtBtprtNm", dma_cs_scwin.get("btprtNm"));

    // 회생파산 유형  인지액환급청구 지원안됨
    if (psp.C.SO_KIND_PHP == elctnLwstTaskTypCd && psp.C.INGI_GENERAL == dmaDocmtJson.ofdocDvsCd) {
        scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0183, psp.C.INGI_GENERAL_NM), function () { }); // 회생파산은 <%s>(을)를 지원하지 않습니다.
        return;
    }
    //  지급명령 유형  인지액환급청구 지원 안됨  Start
    if (psp.C.SO_KIND_PDC == elctnLwstTaskTypCd && psp.C.INGI_GENERAL == dmaDocmtJson.ofdocDvsCd) {
        scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0809, psp.C.INGI_GENERAL_NM), function () { }); // 전자독촉은 <%s>을(를) 지원하지 않습니다.
        return;
    }
    
    //전달받은 송달처 구분코드가 있는 경우
    if(scutilo.isNotEmpty(dmaDocmtJson.dlvrplDvsCd)) {
    	fnChkMyCsLst(dmaDocmtJson.dlvrplDvsCd);
    } else {
        //나의사건 조회
        var myCsLst = null;
        com.executeAjax({
            action: "/psp/pspA0u/chkMyCsLst.on",            //가상계좌 납부여부 조회 NB_STAT_T = "T":접수실패
            requestData: JSON.stringify({
                cortCd: cortCd,
                csNo: csNo,
            }),
            mode: "synchronous",
            mediatype: "application/json",
            method: "POST",
            success: function (_data) {
                myCsLst = _data.responseJSON.data.result;
            },
            error: function (e) {
                alert("error code : " + e.responseStatusCode);
            },
        });

        var param = new Object();
        if (myCsLst.length > 1) {
            param.myCsLst = myCsLst;
            var url = "PSPA0UP05";
            var pageNm = "소송관계인 유형 선택";
            psp.open_popup(url, pageNm, param, 600, 350, fnChkMyCsLst);
        } else {
        	let dlvrplDvsCdParam = myCsLst[0]?.dlvrplDvsCd ?? "";
            fnChkMyCsLst(dlvrplDvsCdParam);
        }
    }
 // ################### confirm (!!!PSPA0UM01.xml scwin.fnConfirm) End ###################
}

/**
 * 항고/재항고를 제출할 경우 절차상 항고/재항고할 수 있는 사건인지 검사한다.
 * 절차상 항고/재항고 할 수 없는 사건의 예
 * - 항고의 결정에 대한 불복으로 항고를 할 경우
 * - 1심의 결정/명령에 대한 불복으로 재항고를 할 경우
 * - 항소(2심)의 결정/명령에 대한 불복으로 항고를 할 경우
 *
 * 참고: PSPA0UM01 fnChkApalRapl
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.12.18.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.fnChkApalRapl = function(ofdocDvsCd, csDvsCd) {
    // 항고의 결정에 대한 불복으로 항고를 할 경우
    if (psp.C.SAGBN_RA == csDvsCd && psp.C.HANGGO == ofdocDvsCd) {
        scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0637), function () { }); // 해당 사건은 항고 할 수 없습니다.
        return false;
    }

    // 1심의 결정/명령에 대한 불복으로 재항고를 할 경우
    if ((psp.C.SAGBN_GD == csDvsCd || psp.C.SAGBN_GS == csDvsCd || psp.C.SAGBN_GH == csDvsCd) && psp.C.JEAHANGGO == ofdocDvsCd) {
        scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0637), function () { }); // 해당 사건은 항고 할 수 없습니다.
        return false;
    }

    // 항소(2심)의 결정/명령에 대한 불복으로 항고를 할 경우
    if (psp.C.SAGBN_NA == csDvsCd && psp.C.HANGGO == ofdocDvsCd) {
        scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0637), function () { }); // 해당 사건은 항고 할 수 없습니다.
        return false;
    }

    return true;
}

/**
 * 파산관재인보고서 제출 가능여부 조회(선임 및 제출기한)
 *
 * 참고: PSPA0UM01 scwin.fnPasanBogoSbmsnChk
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.03.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.fnPasanBogoSbmsnChk = async function() {
    const dmaDocmtJson = dma_docmt != null ? dma_docmt.getJSON() : {};

    // dma_selectBnkpTrstCsInfParam
    if ($p.getComponentById("dma_cs_selectBnkpTrstCsInfParam") == null) {
        psp.createDma([
            { "dataType":"text", "id":"systmCd" , "name":"시스템코드"},
            { "dataType":"text", "id":"jdcpcOfcwkTaskTypCd" , "name":"재판사무업무유형코드"},
            { "dataType":"text", "id":"cortCd" , "name":"법원코드"},
            { "dataType":"text", "id":"csNo" , "name":"사건번호"},
            { "dataType":"text", "id":"dlvrRgstNo" , "name":"송달등기번호"},
            { "dataType":"text", "id":"ecdocPayTrgtYn" , "name":"전자문서납부대상여부"},
            { "dataType":"text", "id":"ofdocDvsCd" , "name":"문건구분코드"},
            { "dataType":"text", "id":"docNm" , "name":"문서이름"},
            { "dataType":"text", "id":"ecazDocSrno" , "name":"결재일련번호"},
            { "dataType":"text", "id":"postPage" , "name":"다음페이지"},
            { "dataType":"text", "id":"elctnLwstTaskTypCd" , "name":"전자소송업무유형코드"},
            { "dataType":"text", "id":"intgCsNmCd" , "name":"통합사건명코드"},
            { "dataType":"text", "id":"dlvrplDvsCd" , "name":"송달처구분코드"},
            { "dataType":"text", "id":"cjsAgntYn" , "name":"법무사대리인여부"},
            { "dataType":"text", "id":"prmsnTyp" , "name":"허가종류"},
            { "dataType":"text", "id":"reltDocId" , "name":"관련문서ID"},
            { "dataType":"text", "id":"btprtNm" , "name":"당사자이름"},
            { "dataType":"text", "id":"lwstTaskTypNm" , "name":"업무유형코드이름"},
            { "dataType":"text", "id":"elpEcdocLclCd" , "name":"소송포털전자문서대분류코드"},
            { "dataType":"text", "id":"elpEcdocMclCd" , "name":"소송포털전자문서중분류코드"},
            { "dataType":"text", "id":"ofdocClCd" , "name":"문건분류코드"},
            { "dataType":"text", "id":"elpEcdocLstSeq" , "name":"소송포털전자문서목록순번"},
            { "dataType":"text", "id":"docmtNmnrId" , "name":"위임인ID"},
            { "dataType":"text", "id":"elpCsNmDtlVal" , "name":"전자소송사건명상세값"},
            ], "dma_cs_selectBnkpTrstCsInfParam", $p.getFrameId());
    }


    // dma_selectBnkpTrstCsInfRes
    if ($p.getComponentById("dma_cs_selectBnkpTrstCsInfRes") == null) {
        psp.createDma([
            { "dataType":"text", "id":"scsYn" , "name":"성공여부"},
            { "dataType":"text", "id":"cortCd" , "name":"법원코드"},
            { "dataType":"text", "id":"csNo" , "name":"사건번호"},
            { "dataType":"text", "id":"bnkpPrnjdgYmd" , "name":"파산선고일자"},
            { "dataType":"text", "id":"rprsDebtrNm" , "name":"대표채무자명"},
            { "dataType":"text", "id":"rprsDebtrEnrrno" , "name":"대표채무자 주민번호"},
            { "dataType":"text", "id":"prcdRltnrSeniSeq" , "name":"선임일련번호"},
            { "dataType":"text", "id":"maxPsblBnkpTrstReptDgr" , "name":"최대가능보고서차수"},
            { "dataType":"text", "id":"bnkpTrstReptSeq" , "name":"파산관재인보고서순번"},
            ], "dma_cs_selectBnkpTrstCsInfRes", $p.getFrameId());
    }


    // sbm_selectBnkpTrstCsInf
    if ($p.getComponentById("sbm_cs_selectBnkpTrstCsInf") == null) {
        psp.createSbm({
            "id"                 : "sbm_cs_selectBnkpTrstCsInf",
            "ref"                : "data:json, {'id':'dma_cs_selectBnkpTrstCsInfParam','key':'dma_selectBnkpTrstCsInfParam'}",         // 요청보낼 데이터
            "target"             : "data:json, {'id':'dma_cs_selectBnkpTrstCsInfRes','key':'data.dma_selectBnkpTrstCsInfRes'}",        // 응답받을 데이터
            "action"             : "/psp/pspC5g/selectBnkpTrstCsInf.on",
            "mediatype"          : "application/json",
            "mode"               : "synchronous",
            "method"             : "post",
            "processMsg"         : "사건 확인 중입니다.", // 메시지문자열
            "submitDoneHandler"  : function (e) {},
            "submitErrorHandler" : ""
        });
    }


    const cortCd = dmaDocmtJson.cortCd;
    const systmCd = dmaDocmtJson.systmCd;
    const jdcpcOfcwkTaskTypCd = dmaDocmtJson.jdcpcOfcwkTaskTypCd;
    const csNo = dmaDocmtJson.csNo;

    // 서브미션 호출 (synchronous)
    dma_cs_selectBnkpTrstCsInfParam.setEmptyValue();
    dma_cs_selectBnkpTrstCsInfRes.setEmptyValue();
    dma_cs_selectBnkpTrstCsInfParam.set("cortCd", cortCd); // (asis) bubCd
    dma_cs_selectBnkpTrstCsInfParam.set("systmCd", systmCd); // (asis) sysCd
    dma_cs_selectBnkpTrstCsInfParam.set("jdcpcOfcwkTaskTypCd", jdcpcOfcwkTaskTypCd); // (asis) sysCd
    dma_cs_selectBnkpTrstCsInfParam.set("csNo", csNo); // (asis) saNo
    _debug("scwin.fnPasanBogoSbmsnChk", "sbm_cs_selectBnkpTrstCsInf param:", dma_cs_selectBnkpTrstCsInfParam.getJSON());
    com.executeSubmission(sbm_cs_selectBnkpTrstCsInf); // synchronous 호출

    // 조회 결과 실패 시 return false
    const resultJson = dma_cs_selectBnkpTrstCsInfRes.getJSON(); // 조회결과데이터맵
    _debug("scwin.fnPasanBogoSbmsnChk", "sbm_selectBnkpTrstCsInf 결과:", resultJson);
    if (resultJson.scsYn != "Y") {
        await psp.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.W_0870, "")); // W_0870: "파산관재인 보고서를 제출할 수 없습니다.\n(선임 ~ 사건종국 후 3개월 동안 제출 가능)"
        return false;
    } else {
        return true;
    }
}

/**
 * 서류목록 탭 이동
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.04.22.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.mvmnEcdocLstTab = async function(nextPgmId, nextParam) {
    // 탭 이동 validate (메시지 출력)
    try { // 예상치 못한 에러에 대한 영향도가 크므로 예외처리
        if (!await pspdoc.validateEcdocLstTab(nextPgmId, nextParam)) {
            return false;
        }
    } catch(e) {
        _error("pspdoc.mvmnEcdocLstTab", "pspdoc.validateEcdocLstTab");
        _debug("pspdoc.mvmnEcdocLstTab", "pspdoc.validateEcdocLstTab", e.stack);
    }

    var menuInfo = psp.getMenuInfo(nextPgmId.toUpperCase());
    if ( null==menuInfo ) {
        psp.loadPage(nextPgmId, nextParam);
    }
    else {
        const nextParamWithMenuInfo = Object.assign({}, nextParam, menuInfo); //전달된 서류관련 파라미터를 합침
        psp.onMenuClick(nextParamWithMenuInfo);
    }

    return true;
}

/**
 * 서류목록 탭 이동 validate (메시지 출력)
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.04.22.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.validateEcdocLstTab = async function(nextPgmId, nextParam) {
    const cortCd = nextParam?.cortCd ?? "";
    const csNo = nextParam?.csNo ?? "";
    const csDvsCd = scutilo.isNotEmpty(csNo) ? String(csNo).substring(4, 7) : "";

    // 민사 서류 - 지급명령(독촉)신청 탭 이동 불가능한 경우
    if (nextPgmId == psp.C.ECDOC_LST_TAB_CV_DC) { // 민사 서류 - 지급명령(독촉)신청
        if (scutilo.isNotEmpty(csNo) && psp.C.IMPS_CV_DC_CS_DVS_CD_ARR.includes(csDvsCd)) { // 이동 불가한 사건구분코드
             await psp.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.I_0459)); // I_0459: "해당 사건은 지급명령(독촉)신청을 할 수 없습니다."
             return false;
        }
    }

    return true;
}

/**
 * 서류명 검색/렌더링 (서류제출 메뉴 전용)
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.05.15.   서인호        [NELS]최초 생성
 *  2024.09.27.   백인호        기능 변경
 * ============= ============ ==========================
 */
pspdoc.docNmSrch = function(searchKeywordParam) {
	let searchKeyword = searchKeywordParam;

    // 검색어 param 확인
    if(searchKeyword.trim().length == 0){
        scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_1046), function() {  // W_1046: "검색어를 입력해주시기 바랍니다."
            // 검색창 초기화
            if ($p.getComponentById("ibx_docmtSrch") != null && typeof $p.getComponentById("ibx_docmtSrch").setValue === 'function') {
            	$p.getComponentById("ibx_docmtSrch").setValue("");
            }

        	// 서류목록 전체 렌더링
        	pspdoc.setDocList(dlt_ctgDocLst);

            // 포커싱
            if ($p.getComponentById("ibx_docmtSrch") != null && typeof $p.getComponentById("ibx_docmtSrch").focus === 'function') {
            	$p.getComponentById("ibx_docmtSrch").focus();
            }
        });
        return false;
    }

	// 검색어에 따른 서류목록 렌더링
	pspdoc.setDocList(dlt_ctgDocLst, {"searchKeyword": searchKeyword});

    var searchSpans = WebSquare.util.getChildren(grp_contents, {includePlugin : "span", recursive : true});
    let findOne = false;
    for(var i=0;i<searchSpans.length;i++){
        var str = searchSpans[i].getValue();
        if(!searchSpans[i].getID().endsWith("spn_doc")){
            continue;
        }

        var startTag = "<font class='fwm fc_blue'>";
        var endTag = "</font>";
        if(str.indexOf(startTag) > -1){
            str = str.replace(startTag,"").replace(endTag,"");
            searchSpans[i].setValue(str);
        }

        if(str.replace(/\s+/gi,"").indexOf(searchKeyword.replace(/\s+/gi,"")) > -1) {
            var fidx = str.indexOf(searchKeyword);
            var edIdx = fidx+searchKeyword.length;
            if(fidx == -1){
                var stIdx = str.replace(/\s+/gi,"").indexOf(searchKeyword.replace(/\s+/gi,""));
                for(var j=stIdx;j<str.length;j++){
                    if(str.substring(j).replace(/\s+/gi,"").indexOf(searchKeyword.replace(/\s+/gi,"")) == 0){
                        fidx = j;
                        break;
                    }else{
                        continue;
                    }
                }
                for(var j=str.length;j>=0;j--){
                    if(str.substring(fidx, j).replace(/\s+/gi,"").indexOf(searchKeyword.replace(/\s+/gi,"")) > -1){
                        continue;
                    }else{
                        edIdx = j+1;
                        break;
                    }
                }
            }
            var repStr =  str.substring(0,fidx) + startTag + str.substring(fidx, edIdx) + endTag + str.substring(edIdx);
            searchSpans[i].setValue(repStr);

            if(!findOne){
                // searchSpans[i].parentControl.focus();
                findOne = true;
            }
        }

    }

    if(!findOne) { // 검색결과가 없다면
        scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_1045, psputils.clearXss(searchKeyword)), function() {  // W_1045: "검색어 &quot;<%s>&quot;에 대한 검색결과가 없습니다."
            // 검색창 초기화
            if ($p.getComponentById("ibx_docmtSrch") != null && typeof $p.getComponentById("ibx_docmtSrch").setValue === 'function') {
            	$p.getComponentById("ibx_docmtSrch").setValue("");
            }

            // 전체서류목록 렌더링
            pspdoc.setDocList(dlt_ctgDocLst);

            // 전체서류목록보기 버튼 숨기기
            if ($p.getComponentById("btn_showAllDoc") != null && typeof $p.getComponentById("btn_showAllDoc").hide === 'function') {
            	$p.getComponentById("btn_showAllDoc").hide();
            }
            if ($p.getComponentById("grp_btnShowAllDoc") != null && typeof $p.getComponentById("grp_btnShowAllDoc").hide === 'function') {
            	$p.getComponentById("grp_btnShowAllDoc").hide();
            }

        	// 포커싱
            if ($p.getComponentById("ibx_docmtSrch") != null && typeof $p.getComponentById("ibx_docmtSrch").focus === 'function') {
            	$p.getComponentById("ibx_docmtSrch").focus();
            }
        });

    } else { // 검색결과가 존재하는 경우
        // 전체서류목록보기 버튼 보여주기
        if ($p.getComponentById("btn_showAllDoc") != null && typeof $p.getComponentById("btn_showAllDoc").show === 'function') {
        	$p.getComponentById("btn_showAllDoc").show("");
        }
        if ($p.getComponentById("grp_btnShowAllDoc") != null && typeof $p.getComponentById("grp_btnShowAllDoc").show === 'function') {
        	$p.getComponentById("grp_btnShowAllDoc").show("");
        }

        // 포커싱
        if ($p.getComponentById("ibx_docmtSrch") != null && typeof $p.getComponentById("ibx_docmtSrch").focus === 'function') {
        	$p.getComponentById("ibx_docmtSrch").focus();
        }
    }

}
 /**
  * 특허사건일련번호 6자리로 변환
  *
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.05.26.   김성용       [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.chgKipoCsNo = function(kipoCsNo) {
    var kipoCsNo = scutilo.getAllTrim(kipoCsNo);
    if (kipoCsNo.length < 6){
        for (i = kipoCsNo.length; i < 6; i++){
            kipoCsNo = "0"+kipoCsNo;
         }
    }

    return kipoCsNo;
 }

 /**
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.06.02.   이선영      TB_PSP020 (전자문서입력단계값 갱신)
  * ============= ============ ==========================
  */
 pspdoc.updateCurTabNo = function(curTabNo) {
        var elpEcdocNo = null;
        var url = psp.CONTEXT_ROOT + "/pspACom/updateCurTabNo.on";
        var dma_docmt = psp.componentById("dma_docmt", "pfwork");

        com.executeAjax({
            action : url,
            mode : "synchronous",
            mediatype : gcm.DEFAULT_OPTIONS_MEDIATYPE,
            requestData : JSON.stringify({
                 elpEcdocNo : dma_docmt.get("elpEcdocNo")
                ,ecdocInptStepVal : curTabNo
            }),
            success : function(_data) {
                dma_docmt.set("ecdocInptStepVal", curTabNo);
            },
        });
  }


 /**
  * <pre>
  * 대법원 여부를 체크
  * </pre>
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.06.02.   김어중         TB_PSP020 (전자문서입력단계값 갱신)
  * ============= ============ ==========================
  */
 pspdoc.isScort = function(cortCd) {

     var result = false;
     if(scutilo.isEmpty(cortCd)){
         result = false;
     }

     if (psp.C.DABUB==cortCd || "000020"==cortCd) { // 테스트 대법원
         result = true;
     }

     return result;

 }


 /**
  * 작성완료 클릭 시 첨부파일의 경우 PDF변환 대상여부를 판단하여 PDF로 변환하여 처리한다.
  *
  * param.put("systmCd", "LBA");               // 시스템코드
  * param.put("jdcpcOfcwkTaskTypCd", "CV");    // 재판사무업무유형코드
  * param.put("elctnLwstTaskTypCd", "PCV");    // 전자소송업무유형코드
  * param.put("elpEcdocNo", "1111" );          // 전자문서번호
  * param.put("ofdocDvsCd", "701");            // 문건구분코드
  * param.put("ecdocWrtrDvsCd", "BT");         // 전자문서작성자구분코드
  * param.put("cortCd", "000210");             // 법원코드
  * param.put("elpEcdocLclCd", "");            // 문서대분류코드
  * param.put("elpEcdocMclCd", "");            // 문서중분류코드
  * param.put("ofdocClCd", "");                // 문건분류코드
  * param.put("elpEcdocLstSeq", "");           // 문서목록순번
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.06.01.   우근석       [NELS]최초 생성
  *  2024.01.10.   우근석       작업후 실행할 function을 추가
  * ============= ============ ==========================
  */
 pspdoc.makeHtmlToSave = function(dma_docmt, scopeId, fnErr, fnLoadPage) {
     let sScopeId  = psp.getScopeId(scopeId);
//      console.log("DMA_DOCMT =========> "+JSON.stringify(dma_docmt.getJSON()));
     // console.log("SCOPE_ID ==========> "+sScopeId);
     let msg = "작성완료작업을 진행중 입니다.";
     if(dma_docmt.get("pgmId" ) == "PSP22JM01"){
         msg = "일괄보정 작업을 진행중 입니다.";
     }
     // 작성완료 요청
     let dmaWrtReq = psp.createDma([
         // <w2:key id="elpEcdocNo" name="전자문서번호" dataType="text"></w2:key>
         {"dataType":"text",    "id":"systmCd",                 "name":"시스템코드"},
         {"dataType":"text",    "id":"jdcpcOfcwkTaskTypCd",     "name":"재판사무업무유형코드"},
         {"dataType":"text",    "id":"elctnLwstTaskTypCd",      "name":"전자소송업무유형코드"},
         {"dataType":"text",    "id":"elpEcdocNo",              "name":"전자문서번호"},
         {"dataType":"text",    "id":"ofdocDvsCd",              "name":"문건구분코드"},
         {"dataType":"text",    "id":"ecdocWrtrDvsCd",          "name":"전자문서작성자구분코드"},
         {"dataType":"text",    "id":"cortCd",                  "name":"법원코드"},
         {"dataType":"text",    "id":"elpEcdocLclCd",           "name":"문서대분류코드"},
         {"dataType":"text",    "id":"elpEcdocMclCd",           "name":"문서중분류코드"},
         {"dataType":"text",    "id":"ofdocClCd",               "name":"문건분류코드"},
         {"dataType":"text",    "id":"elpEcdocLstSeq",          "name":"문서목록순번"},
         {"dataType":"text",    "id":"intgCsNmCd",              "name":"통합사건명코드"},
         {"dataType":"text",    "id":"elpCsNmDtlVal",           "name":"전자소송사건명상세값"},
         {"dataType":"text",    "id":"docNm",                   "name":"문서명" }],
         "dma_wrtReq", sScopeId);

     // 작성완료 응답
     let dltWrtResObj = psp.createDlt([
         { "dataType":"text",   "id":"fileEdmsDocId",           "name":"파일EDMS문서ID" },
         { "dataType":"text",   "id":"fileUploadName",          "name":"파일업로드명" },
         { "dataType":"text",   "id":"fileUploadDir",           "name":"파일업로드디렉토리" },
         { "dataType":"text",   "id":"fileSz",                  "name":"파일크기" },
         { "dataType":"text",   "id":"fileHashVal",             "name":"파일해쉬값" },
         { "dataType":"text",   "id":"docNm",                   "name":"문서명" }],
         "dlt_wrtRes", sScopeId);

     // PDF변환
     let dltPdfSaveInf = psp.createDlt([
         { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
         { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
         { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
         { "dataType":"text",   "id":"atflEdmsDocId",           "name":"첨부파일EDMS문서ID" },
         { "dataType":"text",   "id":"atflHshVal",              "name":"첨부파일해쉬값" },
         { "dataType":"text",   "id":"atflNm",                  "name":"첨부파일명" },
         { "dataType":"text",   "id":"atflSz",                  "name":"첨부파일사이즈" },
         { "dataType":"text",   "id":"atflConvTrgtYn",          "name":"첨부파일변환대상여부" },
         { "dataType":"text",   "id":"atchDocmtKndCd",          "name":"첨부서류종류코드" },
         { "dataType":"text",   "id":"convAtflEdmsDocId",       "name":"변환첨부파일EDMS문서ID" },
         { "dataType":"text",   "id":"convAtflHshVal",          "name":"변환첨부파일해쉬값" },
         { "dataType":"text",   "id":"convAtflNm",              "name":"변환첨부파일명" },
         { "dataType":"text",   "id":"convAtflSz",              "name":"변환첨부파일사이즈" },
         { "dataType":"text",   "id":"docPageCnt",              "name":"문서장수" },
         ],
         "dlt_pdfInf", sScopeId);

     // PDF변환 요청
     let dltPdfConvReqObj = psp.createDlt([
         { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
         { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
         { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
         { "dataType":"text",   "id":"jobKind",                 "name":"작업구분" },
         { "dataType":"text",   "id":"fileEdmsDocId",           "name":"파일EDMS문서ID" },
         { "dataType":"text",   "id":"marginTop",               "name":"상단여백" },
         { "dataType":"text",   "id":"marginBottom",            "name":"하단여백" },
         { "dataType":"text",   "id":"marginLeft",              "name":"왼쪽여백" },
         { "dataType":"text",   "id":"marginRight",             "name":"오른쪽여백" },
         { "dataType":"text",   "id":"pdfConvFileNm",           "name":"PDF변경파일명" },
         { "dataType":"text",   "id":"userId",                  "name":"작성요청자ID" }],
         "dlt_convReq", sScopeId);

     // PDF변환 응답
     let dltPdfConvResObj = psp.createDlt([
         { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
         { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
         { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
         { "dataType":"text",   "id":"fileEdmsDocId",           "name":"파일EDMS문서ID" },
         { "dataType":"text",   "id":"fileNm",                  "name":"파일명" },
         { "dataType":"text",   "id":"fileSz",                  "name":"파일크기" },
         { "dataType":"text",   "id":"fileUnqNo",               "name":"파일유일번호" },
         { "dataType":"text",   "id":"fileHashVal",             "name":"파일해쉬값" },
         { "dataType":"number", "id":"docPageCnt",              "name":"문서장수" }],
         "dlt_convRes", sScopeId);

     // PDF병합 요청
     let dltPdfMgrReqObj = psp.createDlt([
         { "dataType":"text",   "id":"jobKind",                 "name":"작업구분" },
         { "dataType":"text",   "id":"fileEdmsDocId",           "name":"파일EDMS문서ID" },
         { "dataType":"text",   "id":"marginTop",               "name":"상단여백" },
         { "dataType":"text",   "id":"marginBottom",            "name":"하단여백" },
         { "dataType":"text",   "id":"marginLeft",              "name":"왼쪽여백" },
         { "dataType":"text",   "id":"marginRight",             "name":"오른쪽여백" },
         { "dataType":"text",   "id":"pdfMrgFileNm",            "name":"PDF병합파일명" },
         { "dataType":"text",   "id":"userId",                  "name":"작성요청자ID" }],
         "dlt_mgrReq", sScopeId);

     // PDF병합 응답
     let dmaPdfMgrResObj = psp.createDma([
         { "dataType":"text",   "id":"fileEdmsDocId",           "name":"파일EDMS문서ID" },
         { "dataType":"text",   "id":"fileNm",                  "name":"파일명" },
         { "dataType":"text",   "id":"fileSz",                  "name":"파일크기" },
         { "dataType":"text",   "id":"fileUnqNo",               "name":"파일유일번호" },
         { "dataType":"text",   "id":"fileHashVal",             "name":"파일해쉬값" },
         { "dataType":"number", "id":"docPageCnt",              "name":"문서장수" }],
         "dma_mgrRes", sScopeId);

     // PDF병합파일 등록
     let dltMgrPdfSaveReqObj = psp.createDlt([
         { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
         { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
         { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
         { "dataType":"text",   "id":"atflEdmsDocId",           "name":"첨부파일EDMS문서ID" },
         { "dataType":"text",   "id":"atflHshVal",              "name":"첨부파일해쉬값" },
         { "dataType":"text",   "id":"atflNm",                  "name":"첨부파일명" },
         { "dataType":"text",   "id":"atflSz",                  "name":"첨부파일사이즈" },
         { "dataType":"text",   "id":"atflConvTrgtYn",          "name":"첨부파일변환대상여부" },
         { "dataType":"text",   "id":"atchDocmtKndCd",          "name":"첨부서류종류코드" },
         { "dataType":"text",   "id":"convAtflEdmsDocId",       "name":"변환첨부파일EDMS문서ID" },
         { "dataType":"text",   "id":"convAtflHshVal",          "name":"변환첨부파일해쉬값" },
         { "dataType":"text",   "id":"convAtflNm",              "name":"변환첨부파일명" },
         { "dataType":"text",   "id":"convAtflSz",              "name":"변환첨부파일사이즈" },
         { "dataType":"number", "id":"docPageCnt",              "name":"문서장수" }],
         "dlt_mgrPdfReq", sScopeId);

     let dltBndlDocmt = psp.createDlt([
         {"dataType":"text",    "id":"systmCd",                 "name":"시스템코드"},
         {"dataType":"text",    "id":"jdcpcOfcwkTaskTypCd",     "name":"재판사무업무유형코드"},
         {"dataType":"text",    "id":"elctnLwstTaskTypCd",      "name":"전자소송업무유형코드"},
         {"dataType":"text",    "id":"elpEcdocNo",              "name":"전자문서번호"},
         {"dataType":"text",    "id":"ofdocDvsCd",              "name":"문건구분코드"},
         {"dataType":"text",    "id":"ecdocWrtrDvsCd",          "name":"전자문서작성자구분코드"},
         {"dataType":"text",    "id":"cortCd",                  "name":"법원코드"},
         {"dataType":"text",    "id":"elpEcdocLclCd",           "name":"문서대분류코드"},
         {"dataType":"text",    "id":"elpEcdocMclCd",           "name":"문서중분류코드"},
         {"dataType":"text",    "id":"ofdocClCd",               "name":"문건분류코드"},
         {"dataType":"text",    "id":"elpEcdocLstSeq",          "name":"문서목록순번"},
         {"dataType":"text",    "id":"intgCsNmCd",              "name":"통합사건명코드"},
         {"dataType":"text",    "id":"elpCsNmDtlVal",           "name":"전자소송사건명상세값"}],

         "dlt_bndlDocmt", sScopeId);
     // fnErr가 입력되어 있는지 확인 후 없으면 기본function으로 생성한다.
     if(fnErr === undefined ) {
         fnErr = function (e) {
             try {
                 if(e != undefined
                         && e.responseBody != undefined
                         && JSON.parse(e.responseBody) != undefined
                         && JSON.parse(e.responseBody).errors != undefined
                         && JSON.parse(e.responseBody).errors.errorMessage != undefined
                         && JSON.parse(e.responseBody).errors.errorMessage != "") {
                     scutilo.showMsg(scglblo.MSG.ERROR, JSON.parse(e.responseBody).errors.errorMessage); //처리중오류가 발생하였습니다.
                 }
                 else {
                     scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "작성확인")); //처리중오류가 발생하였습니다.
                 }
             }
             catch (e) {
                 scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "작성확인")); //처리중오류가 발생하였습니다.
            }
         }
     }

     if(fnLoadPage == undefined) {
         fnLoadPage = function(_data) {
             psp.loadPage("PSPA0WM01", dma_docmt.getJSON()); //최종문서 확인
         }
     }


     var jobCnt     = 0;
     var jobTotal   = 0;
     /**
      * 0.묶음문서여부및 문서목록을 조회한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.06.07.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     var fnEcdocBndlLst = function (){
         dmaWrtReq.setJSON(dma_docmt.getJSON());
         fnSubmission(
                 "sbm_bndlDocmtLst",                                                //
                 "/psp/pspACom/selectBndlDocmtLst.on",                              // action URL
                 "data:json, {'id':'dma_wrtReq',    'key':'dma_search'}",           // reqData
                 "data:json, {'id':'dlt_bndlDocmt', 'key':'data.bndlDocmtLst'}",    // resData
                 "묶음서류목록을 조회하고 있습니다",
                 function(e) {
                     jobTotal = dltBndlDocmt.getTotalRow();
                     // console.log("fnEcdocBndlLst =============================> JOB_TOTAL_CNT "+jobTotal);
                     fnPdfConvTrgtLst(dltBndlDocmt.getRowJSON(jobCnt), fnWrtInfToHtml);
                 },
                 fnErr);
     }


     /**
      * 1.PDF변환대상여부 파일을 조회한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.06.07.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnPdfConvTrgtLst = function (param, fnc) {
          // 기존로직이 ajax로 구현되어 있어 그 로직을 이용하는것으로 수정
         // console.log("fnPdfConvTrgtLst ===========================> JOB_CNT "+jobCnt);
         com.executeAjax({
             action     : "/psp/pspACom/selectConvPdfTrgtLst.on",
             requestData: JSON.stringify(param),
             mode       : "asynchronous",
             mediatype  : gcm.DEFAULT_OPTIONS_MEDIATYPE,
             method     : "POST",
             success    : function(_data) {
                 let rsList = _data.responseJSON.data.rsList;

                 // 대상파일이 존재하는 경우
                 if ( rsList != null && rsList.length > 0 ) {
                     fnConvPdfFiles(rsList, fnc);
                 }
                 // 대상파일이 존재하지 않는 경우
                 else {
                     fnc();
                 }
             },
             error: fnErr,
         });
     }
     /**
      * 2.PDF변환대상 파일을 PDF로 변환한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.06.07.   우근석       [NELS]최초 생성
      *  2023.10.05.   우근석       파일확장자 제거
      * ============= ============ ==========================
      */
     let fnConvPdfFiles = function (dltLst, fnc) {
//          console.log("fnConvPdfFiles =============================> JOB_CNT "+jobCnt);
         var compSz = 0;
         for(let idx = 0, len = dltLst.length; idx < len; idx++ ) {
             let fileObj = dltLst[idx];
             let fileNm = fileObj.atflNm;
             fileNm     = fileNm.replace(/\s/g, "_"); // 공백을 허용하지 않음
             fileNm     = fileNm.substring(0, fileNm.lastIndexOf('.')); // 확장자 제거
             if(fileObj.atflSz > compSz) {
                 compSz = fileObj.atflSz;
             }
             dltPdfConvReqObj.insertJSON(idx, [{
                 "elpEcdocNo"           :   fileObj.elpEcdocNo,             // 소송포털전자문서번호
                 "elpEcdocAtchDocmtSeq" :   fileObj.elpEcdocAtchDocmtSeq,   // 소송포털전자문서첨부서류순번
                 "elpEcdocAtflSeq"      :   fileObj.elpEcdocAtflSeq,        // 소송포털전자문서첨부파일순번
                 "jobKind"              :   "PSP",                          // EDMS등록 시스템코드
                 "fileEdmsDocId"        :   fileObj.atflEdmsDocId,          // 첨부파일EDMSID
                 "pdfConvFileNm"        :   fileNm + ".pdf",
                 "userId"               :   "" + (psp.session() || psp.C.TMPR_USER_ID)
             }]);
         }
         var url = "/smko/smkofile/convertPdfFiles.on";
         url = pspsoltn.replaceSmkoBigUrl(url, compSz);

         fnSubmission(
             "sbm_pdfConvTrgtLst",                                              //
             url,                               // action URL
             "data:json, {'id':'dlt_convReq','key':'dlt_convertPdfFiles'}",         // reqData
             "data:json, {'id':'dlt_convRes','key':'data.dlt_convertPdfFilesRes'}", // resData
             "PDF변환대상파일을 변환하는 중입니다.",
             function(e) {
                 fnSavePdfFiles(fnc);
             },
             fnErr);
     }

     /**
      * 3.PDF로 변환된 파일을 후처리작업으로 처리한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.06.07.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSavePdfFiles = function (fnc) {
         // console.log("fnSavePdfFiles =============================> JOB_CNT "+jobCnt);
         for(let idx = 0, len = dltPdfConvResObj.getRowCount(); idx < len; idx++ ) {
             let reqObj = dltPdfConvReqObj.getRowJSON(idx);
             let resObj = dltPdfConvResObj.getRowJSON(idx);

             dltPdfSaveInf.insertJSON(idx, [{
                 "elpEcdocNo"           : reqObj.elpEcdocNo,             // 소송포털전자문서번호
                 "elpEcdocAtchDocmtSeq" : reqObj.elpEcdocAtchDocmtSeq,   // 소송포털전자문서첨부서류순번
                 "elpEcdocAtflSeq"      : reqObj.elpEcdocAtflSeq,        // 소송포털전자문서첨부파일순번
                 "atflEdmsDocId"        : reqObj.fileEdmsDocId,
                 "atflHshVal"           : reqObj.fileHashVal,
                 "atflNm"               : reqObj.fileNm,
                 "atflSz"               : reqObj.fileSz,
                 "convAtflEdmsDocId"    : resObj.fileEdmsDocId,
                 "convAtflHshVal"       : resObj.fileHashVal,
                 "convAtflNm"           : resObj.fileNm,
                 "convAtflSz"           : resObj.fileSz,
                 "docPageCnt"           : resObj.docPageCnt
             }]);
         }

         fnSubmission(
             "sbm_savePdfFiles",                                    //
             "/psp/pspACom/updateConvPdfLst.on",                    // action URL
             "data:json,{'id':'dlt_pdfInf','key':'cvtInfList'}",    // reqData
             "",                                                    // resData
             "PDF변환대상파일을 변환하는 중입니다.",
             function(e) {
                 fnc();
             },
             fnErr);
     }
     /**
      * 4.작성완료 작업을 진행한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.06.07.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnWrtInfToHtml = function () {
         // console.log("fnWrtInfToHtml =============================> JOB_CNT "+jobCnt);
         dmaWrtReq.setJSON(dltBndlDocmt.getRowJSON(jobCnt));
         fnSubmission(
             "sbm_wrtInfToHtml",                                    //
             "/psp/pspACom/saveWrtInf.on",                          // action URL
             "data:json, {'id':'dma_wrtReq','key':'dma_wrtInf'} ",  // reqData
             "data:json, {'id':'dlt_wrtRes','key':'data.result'}",  // resData
             msg,
             function(e) {
                 fnMgrPdfFiles();
             },
             fnErr);
     }

     /**
      * 5.PDF 변환및 병합대상파일을 변환및 병합한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.06.07.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnMgrPdfFiles = function () {
         // console.log("fnMgrPdfFiles ==============================> JOB_CNT "+jobCnt);
         if(dltWrtResObj.getRowCount() > 0 ) {
             let fileNm = dma_docmt.get("docNm" );
             fileNm = fileNm.replace(/\s/g, "_");               // 공백을 허용하지 않음
             dltPdfMgrReqObj.removeAll();
             let compSz = 0;
             for(let idx = 0, len = dltWrtResObj.getRowCount(); idx < len; idx++ ) {
                 let reqObj = dltWrtResObj.getRowJSON(idx);

                 dltPdfMgrReqObj.insertJSON(idx, [{
                     "jobKind"      :   "PSP",                      // EDMS등록 시스템코드
                     "fileEdmsDocId":   reqObj.fileEdmsDocId,       // 첨부파일EDMSID
                     "pdfMrgFileNm" :   fileNm + ".pdf",
                     "marginTop"    :   "35",
                     "marginBottom" :   "30",
                     "marginLeft"   :   "20",
                     "marginRight"  :   "20",
                     "userId"       :   "" + (psp.session() || psp.C.TMPR_USER_ID)
                 }]);
                 if(compSz < reqObj.fileSz) {
                     compSz = reqObj.fileSz;
                 }
             }

             var actionUrl = "/smko/smkofile/mergePdfFiles.on";
             actionUrl = pspsoltn.replaceSmkoBigUrl(actionUrl, compSz);

             fnSubmission(
                 "sbm_mergePdfFiles",                                   //
                 actionUrl,                                             // actionUrl
                 "data:json,{'id':'dlt_mgrReq','key':'dlt_mergePdfFiles'}",           // reqData
                 "data:json,{'id':'dma_mgrRes','key':'data.dma_mergePdfFilesRes'}",   // resData
                 "PDF파일을 변환 및 병합하는 중입니다.",
                 function(e) {
                     fnSaveMgrFileInf();
                 },
                 fnErr);
         }
         else {
             // 병합대상 파일이 없으면 최종문서확인으로 넘긴다.
             fnPdfConvTrgtLst(dma_docmt.getJSON(), fnGoPage);
         }
     }

     /**
      * 6.작성완료 작업 후 후처리작업을 진행한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.06.07.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSaveMgrFileInf = function () {
         // console.log("fnSaveMgrFileInf ===========================> JOB_CNT "+jobCnt);
         let param = {
             "elpEcdocNo"       :   dmaWrtReq.get("elpEcdocNo" ),
             "docNm"            :   dma_docmt.get("docNm" ),
             "ofdocDvsCd"       :   dma_docmt.get("ofdocDvsCd" ),
             "atflEdmsDocId"    :   dmaPdfMgrResObj.get("fileEdmsDocId"),       //  파일EDMS문서ID
             "atflHshVal"       :   dmaPdfMgrResObj.get("fileHashVal"),         //  파일해쉬값
             "atflNm"           :   dmaPdfMgrResObj.get("fileNm"),              //  파일명
             "atflSz"           :   dmaPdfMgrResObj.get("fileSz"),              //  파일크기
             "docPageCnt"       :   dmaPdfMgrResObj.get("docPageCnt"),          //  문서장수
             "atflConvTrgtYn"   :   "N",                                        //  첨부파일변환대상여부
             "objMergeDsangList":   dltWrtResObj.getAllJSON()                   //  PDF병합대상 파일 정보를 올려서 이전정보를 삭제하도록 한다.
         };
         // 기존로직이 ajax로 구현되어 있어 그 로직을 이용하는것으로 수정
         com.executeAjax({
             action     :   "/psp/pspACom/insertMgrPdf.on",
             requestData:   JSON.stringify(param),
             mode       :   "asynchronous",
             mediatype  :   gcm.DEFAULT_OPTIONS_MEDIATYPE,
             method     :   "POST",
             success    :   function(_data) {
                 let rsList = _data.responseJSON.data.rsList;
                 fnPdfConvTrgtLst(dltBndlDocmt.getRowJSON(jobCnt), fnGoPage);   // 완료후 내부에서 대상파일이 존재하는지 여부 다시확인
             },
             error      : fnErr,
         });
     }

     let fnGoPage = function () {

         jobCnt++;
         // console.log("JOB_CNT :: "+jobCnt + "   , JOBTOTAL :: " +jobTotal);
         if(jobTotal > 0 && jobCnt == jobTotal) {
             // console.log("fnGopage Exec ==============================> ");
             // 문서상태수정 (
             com.executeAjax({
                 action     :   "/psp/pspACom/updateDocStatCd.on",
                 requestData:   JSON.stringify(dma_docmt.getJSON()),
                 mode       :   "asynchronous",
                 mediatype  :   gcm.DEFAULT_OPTIONS_MEDIATYPE,
                 method     :   "POST",
                 success    :   fnLoadPage,
                 error      :   fnErr,
             });
         }
         else {
             // console.log("fnGopage - fnPdfConvTrgtLst ================> JOB_CNT "+jobCnt);
             fnPdfConvTrgtLst(dltBndlDocmt.getRowJSON(jobCnt), fnWrtInfToHtml);
         }
     }
     /**
      * Submission을 생성하여 호출한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.06.07.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSubmission = function (sbmId, action, reqData, resData, processMsg, fnSucc, fnFail) {

         com.executeSubmission(
                 psp.createSbm({
                     "id"                 : sbmId,
                     "ref"                : reqData,                         // 요청보낼 데이터
                     "target"             : resData,                         // 응답받을 데이터
                     "action"             : action,
                     "mediatype"          : "application/json",
                     "mode"               : "asynchronous",
                     "method"             : "post",
                     "processMsg"         : processMsg == "" ? "":processMsg, // 메시지문자열
                     "submitDoneHandler"  : fnSucc,
                     "submitErrorHandler" : fnFail
                 }));
     };
     fnEcdocBndlLst();
 }

 /**
  * 제출버튼 클릭 시 문서제출 처리
  * @param (필수) elpEcdocNo : 소송포털전자문서번호
  * @see fnJchul
  *      MultiSignFileInfo_callback
  *      fnJchulCommonm
  *      fnJchulCommonNext
  *      fnCopyDsangFileList
  *      du.inno.submit2
  *      fnJchul_Success
  *      fnSelJChulXml
  *      fnTmpSendJchul
  *      fnSendJchl
  *
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.07.03.   황은관       [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.fnSbmsn = function(dma_sbmsnData, scopeId, fnErr, multiFlg) {
     let sScopeId  = psp.getScopeId(scopeId);
//     console.log("DMA_SBMSNDATA =========> "+JSON.stringify(dma_sbmsnData.getJSON()));
//     console.log("SCOPE_ID ==========> "+sScopeId);

     // 문서상태코드조회 요청
     psp.createDma([
         {"dataType" : "text","id" : "elpEcdocNo",              "name" : "소송포털전자문서번호"},                // 공통필수
         {"dataType" : "text","id" : "docDvs",                  "name" : "문서종류"}, // (S: 소제기류, D: 문건류) - 공통필수
         {"dataType" : "text","id" : "elctnSgntFileList",       "name" : "전자서명 파일목록"},                   // 공통필수
         {"dataType" : "text","id" : "setEmailSenderYn",        "name" : "Email 셋팅여부"},                      // 공통필수
         {"dataType" : "text","id" : "setSmsSenderYn",          "name" : "SMS 셋팅여부"},                        // 공통필수
         {"dataType" : "text","id" : "vtulpayLstCnt",           "name" : "가상계좌목록갯수"},
         {"dataType" : "text","id" : "vtulpayInfLst",           "name" : "가상계좌납부정보"},
         {"dataType" : "text","id" : "bVtAcctStat",              "name" : "가상계좌 재제출여부"},
         {"dataType" : "text","id" : "elpCsNmDtlVal",           "name" : "전자소송사건명상세값"},
         {"dataType" : "text","id" : "isExistQstPdf",           "name" : "사건분류질문지 존재여부"},
         {"dataType" : "text","id" : "isExistJupPdf",           "name" : "접수증명서 존재여부"},
         {"dataType" : "text","id" : "cntJupPdf",               "name" : "접수증명서 갯수"},
         {"dataType" : "text","id" : "attchYn",                 "name" : "첨부파일존재여부"},
         {"dataType" : "text","id" : "dagunSinYn",              "name" : "다건신청서여부"},
         {"dataType" : "text","id" : "pveIssuYn",               "name" : "수동발급여부"},
         {"dataType" : "text","id" : "stmpAmtExcpYn",           "name" : "인지액예외여부"}, //면제대상(대한민국)여부
         {"dataType" : "text","id" : "intgCsNmForNavi",         "name" : "네비게이션용사건명"},
         {"dataType" : "text","id" : "lwstTaskTypNm",           "name" : "소송유형명"},
         {"dataType" : "text","id" : "docNm",                   "name" : "문서명"},
         {"dataType" : "text","id" : "nccsEcdocYn",             "name" : "비송신청서유무"},
         {"dataType" : "text","id" : "intgCsNmCd",              "name" : "통합사건명코드"},
         {"dataType" : "text","id" : "elctnLwstTaskTypCd",      "name" : "전자소송업무유형코드"},
         {"dataType" : "text","id" : "jdcpcOfcwkTaskTypCd",     "name" : "재판사무업무유형코드"},
         {"dataType" : "text","id" : "aplfrmLst",               "name" : "작성된신청서목록"},
         {"dataType" : "text","id" : "ofdocDvsCd",              "name" : "문건구분코드"}, //다건제출에서 사용
         {"dataType" : "text","id" : "eFormYn",                 "name" : "eForm여부"},
         ],
         "dma_docStatCdReq", sScopeId);

     // 문서상태코드조회 응답
     psp.createDma([
         {"dataType" : "text","id" : "elpElctnSgntStatCd",      "name" : "소송포털전자서명상태코드"},
         {"dataType" : "text","id" : "ofdocDvsCd",              "name" : "문건구분코드"},
         {"dataType" : "text","id" : "jdcpcOfcwkTaskTypCd",     "name" : "재판사무업무유형코드"},
         {"dataType" : "text","id" : "docStatCd",               "name" : "문서상태코드"}],
         "dma_docStatCdRes", sScopeId);


     // 문서제출 요청
     psp.createDma([
         { "dataType":"text",   "id":"elpEcdocNo",               "name":"소송포털전자문서번호" },
         { "dataType":"text",   "id":"elctnSgntVal",             "name":"전자서명값" },
         { "dataType":"text",   "id":"encVid",                   "name":"인코딩된VID값" },
         { "dataType":"text",   "id":"sbmsnData",                "name":"제출데이터" },
         { "dataType":"text",   "id":"systmCd",                  "name":"시스템코드" },
         { "dataType":"text",   "id":"jdcpcOfcwkTaskTypCd",      "name":"재판사무업무유형코드" },
         { "dataType":"text",   "id":"elctnLwstTaskTypCd",       "name":"전자소송업무유형코드" },
         { "dataType":"text",   "id":"ofdocDvsCd",               "name":"문건구분코드" },
         { "dataType":"text",   "id":"payStat",                  "name":"납부상태" },
         { "dataType":"text",   "id":"rcptCrtfeAplyCnt",         "name":"접수증명신청서건수" },
         { "dataType":"text",   "id":"pveIssuYn",                "name":"수동발급여부" },
         { "dataType":"text",   "id":"elpPaymDlngNo",            "name":"소송포털지불거래번호" },
         ],
         "dma_sbmsnReq", sScopeId);


     // 문서제출 응답
     //2026.08.27.         [26A-PSP-0104]2025년도 보안컨설팅 취약점진단 결과 시정조치 , 암호화 문서제출번호 추가
     psp.createDma([
         { "dataType":"text",   "id":"elpEcdocSbmsnNo",          "name":"소송포털전자문서제출번호" },
         { "dataType":"text",   "id":"elpEcdocSbmsnNoEn",          "name":"암호화소송포털전자문서제출번호" },
         { "dataType":"text",   "id":"elctnRcptDt",              "name":"전자접수일시" },
         { "dataType":"text",   "id":"elctnLwstTaskTypCd",       "name":"전자소송업무유형코드" },
         { "dataType":"text",   "id":"systmCd",                  "name":"시스템코드" },
         { "dataType":"text",   "id":"jdcpcOfcwkTaskTypCd",      "name":"재판사무업무유형코드" },
         { "dataType":"text",   "id":"jupDate",                  "name":"접수일자" },
         { "dataType":"text",   "id":"docNm",                    "name":"문서명"},
         { "dataType":"text",   "id":"sysNm",                    "name":"시스템명"},
         { "dataType":"text",   "id":"csNo",                     "name":"사건번호"},
         { "dataType":"text",   "id":"intgCsNmForNavi",          "name":"네비게이션용사건명"},
         { "dataType":"text",   "id":"intgCsNmCd",               "name":"사건명코드"},
         { "dataType":"text",   "id":"nccsEcdocYn",              "name":"비송신청서여부"},
         { "dataType":"text",   "id":"crtfcsAplyYn",             "name":"제증명신청여부"},
         { "dataType":"text",   "id":"adjcFailcnt",              "name":"시부인표제출실패건수"},
         { "dataType":"text",   "id":"ofdocDvsCd",               "name":"문건구분코드" },
         { "dataType":"text",   "id":"useCrtfeMoveYn",           "name":"사용증명원이동여부"},
//         { "dataType":"text",   "id":"testSbmsnData",            "name":"검증용테스트데이터" }, // TODO 추후삭제
         ],
         "dma_sbmsnRes", sScopeId);

     dma_docStatCdReq.setJSON(dma_sbmsnData.getJSON());

     //문서종류 구분 값
     let docDvs = dma_docStatCdReq.get("docDvs");

     //전자제출(문건)용 변수
     let attchYn = dma_docStatCdReq.get("attchYn"); //법무사기록열람신청서 이고 회생파산일때 첨부파일 존재 여부
     let hoisinJchul = ""; //회보문서제출여부
     let aplfrmLst = dma_docStatCdReq.get("aplfrmLst"); //작성된신청서목록
     let jchulNoList = "";
     let dagunJupCnt = 0;  //다건 접수증명 신청 개수

     // 가상계좌용 변수
     let vtulpayLstCnt = dma_docStatCdReq.get("vtulpayLstCnt");
     let vtulpayInfLst = dma_docStatCdReq.get("vtulpayInfLst");
     let bVtAcctStat = dma_docStatCdReq.get("bVtAcctStat");

     // 전자서명용 변수
     let elctnSgntVal = ""; // 전자서명값 (asis : elcSignedValLoginJchul)
     let elctnSgntValMulti = ""; // 전자서명값 (asis: elcSignedValLoginDagun)
     let elpEcdocNos = [];
     let elpEcdocNo = dma_docStatCdReq.get("elpEcdocNo");
     let totalFiles = [];
     let elpEcdocAtchDocmtSeqs = [];
     let elpEcdocAtflSeqs = [];
     let atflEdmsDocIds = [];
     let atflNms = [];
     let lupdDates = [];
     let decodeFileChjVals = [];
     let signList = []; //다건전자서명 대상 목록
     let elctnSgntVals = []; //전자서명값(다건)
     let multiElpEcdocNo = ""; //다건용 소송포털전자문서번호

     // fnErr가 입력되어 있는지 확인 후 없으면 기본function으로 생성한다.
     if(fnErr == undefined ) {
         fnErr = function (e) {
             if(e != undefined
                     && e.responseBody != undefined
                     && JSON.parse(e.responseBody) != undefined
                     && JSON.parse(e.responseBody).errors != undefined
                     && JSON.parse(e.responseBody).errors.errorMessage != undefined
                     && JSON.parse(e.responseBody).errors.errorMessage != "") {
                 scutilo.showMsg(scglblo.MSG.ERROR, JSON.parse(e.responseBody).errors.errorMessage); //처리중오류가 발생하였습니다.
             }
             else {
                 scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "서류제출")); // <%s> 처리중오류가 발생하였습니다.
             }
         }
     }

     /**
      * 0. 운영환경 결제 제한 처리(테스트아이디)
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2024.10.22.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnChkPayInfTestId = function () {
         com.executeSubmission(
                 psp.createSbm({
                     "id"                 : "sbm_selectDocStatCd",
                     "ref"                : "data:json, {'id':'dma_docStatCdReq','key':'dma_docStatCdReq'}",     // 요청보낼 데이터
                     "action"             : "/psp/pspACom/chkPayInfTestId.on",
                     "mediatype"          : "application/json",
                     "mode"               : "asynchronous",
                     "method"             : "post",
                     "submitDoneHandler"  : fnSelectDocStatCd,
                     "submitErrorHandler" : fnErr
                 }));
     };

     /**
      * 1. 작성문서의 문서상태코드 조회
      *
      *  @see ecf310t9.fnJchul
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.03.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSelectDocStatCd = function () {
         if(multiFlg){
             fnSbmsnMulti(); // (다건제출) 8번함수부터 실행
             return false;
         }

         //단건
         com.executeSubmission(
                 psp.createSbm({
                     "id"                 : "sbm_selectDocStatCd",
                     "ref"                : "data:json, {'id':'dma_docStatCdReq','key':'dma_docStatCdReq'}",     // 요청보낼 데이터
                     "target"             : "data:json, {'id':'dma_docStatCdRes','key':'data.docStat'}",         // 응답받을 데이터
                     "action"             : "/psp/pspACom/selectDocStatCd.on",
                     "mediatype"          : "application/json",
                     "mode"               : "asynchronous",
                     "method"             : "post",
                     "processMsg"         : "문서상태 조회중입니다.", // 메시지문자열
                     "submitDoneHandler"  : fnChkSgntStatCd,
                     "submitErrorHandler" : fnErr
                 }));
     };

     /**
      * 2. 전자서명상태로 서명여부 처리
      *
      * @see
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.03.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnChkSgntStatCd = async function () {

         let elpElctnSgntStatCd = dma_docStatCdRes.get("elpElctnSgntStatCd");
         let jdcpcOfcwkTaskTypCd = dma_docStatCdRes.get("jdcpcOfcwkTaskTypCd");
         let ofdocDvsCd = dma_docStatCdRes.get("ofdocDvsCd");
         //let vtulpayLstCnt = dma_docStatCdReq.get("vtulpayLstCnt");
         let elctnSgntFileList = dma_docStatCdReq.get("elctnSgntFileList");
         let docStatCd = dma_docStatCdRes.get("docStatCd");

         //법무사기록열람신청서 이고 회생파산이면 첨부파일이 존재여부를 확인시 첨부파일이 없으면 서명완료로 본다.
         if("N" == attchYn){
             elpElctnSgntStatCd = psp.C.FINISH_ELC_SIGNED;
         }

         // 제출대기 상태가 아닌경우 제출 제한
         if(psp.C.DOC_JC_READY != docStatCd) {
        	 await psp.showMsg(scglblo.MSG.WARN, pspmsg.PSP.W_0031); //제출대기 상태의 문서가 아닌 경우 제출할 수 없습니다.
        	 return false;
         }

         if (psp.C.FINISH_ELC_SIGNED != elpElctnSgntStatCd) {

             //전자서명 후 제출 여부를 확인한다.

             if(docDvs == "S"){
                 // 전자독촉 가상계좌납부인 경우 메시지 변경
                 var sngtMessage = "";
                 if (psp.C.DC == jdcpcOfcwkTaskTypCd && vtulpayLstCnt > 0 && psp.C.SINSA != ofdocDvsCd) {
                     sngtMessage = pspmsg.PSP.C_0403;   // "자동전자서명 후 임시 제출됩니다. \n임시 제출된 문서를 수정 또는 삭제할 수 없습니다.\n발급된 가상계좌로 소송비용을 납부하여야만 제출이 완료되고, 사건번호가 부여됩니다.\n임시 제출하시겠습니까?";
                 } else {
                     sngtMessage = pspmsg.PSP.C_0063;  // "자동전자서명 후 제출됩니다. \n한번 제출된 문서를 수정 또는 삭제할 수 없습니다. 문서를 제출하시겠습니까?";
                 }
                 var msg = scutilo.getMsg(sngtMessage);
                 let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
                 if (false == rslt) {
                     return false;
                 }
             }

             for (let i = 0; i < elctnSgntFileList.length; i++) {
                 if(elctnSgntFileList[i].elctnSgntStatCd != psp.C.ELC_FINISH){
                     totalFiles.push(elctnSgntFileList[i].filePath);
                     elpEcdocNos.push(elpEcdocNo);
                     elpEcdocAtchDocmtSeqs.push(elctnSgntFileList[i].elpEcdocAtchDocmtSeq);
                     elpEcdocAtflSeqs.push(elctnSgntFileList[i].elpEcdocAtflSeq);
                     atflEdmsDocIds.push(elctnSgntFileList[i].atflEdmsDocId);
                     atflNms.push(psputils.unclearXss(elctnSgntFileList[i].atflNm));
                     lupdDates.push(elctnSgntFileList[i].lupdDate);
                     decodeFileChjVals.push(elctnSgntFileList[i].decodeFileChjVal);
                 }
             }

             let fileInfo = "";
             let fileHash = "";

             for (let i = 0;i < totalFiles.length; i++) {
                 fileInfo += psputils.unclearXss(atflNms[i]) + "|" + lupdDates[i] + "&";
                 fileHash += "SHA256|" + decodeFileChjVals[i] + "&";
             }

             //애니사인, 라온시큐어 인증서 동시 적용을 위해 수정 : 모바일전자소송
             //MultiSignFileInfo (
             if(docDvs == "T") { // 임시사용자(비회원)
                 // 비회원의 경우 파일및 신원정보를 동시에 처리하기 위해 별도의 기능을 구성
                 // 옵션을 0x00000010으로 처리해야 함
                 pspsoltn.multiSignFileInfoVid(
                         "",
                         "",
                         totalFiles.length,
                         "&",
                         fileInfo,
                         fileHash,
                         0x00000010,
                         "",
                         "",
                         "",
                         pspsoltn.getSvrCert(),
                         function(signedData){
                             send_vid_info(
                                 function(aRes){
//                                     envValue = aRes;
////                                     console.log(`===========> ${envValue}`);
//                                     fnMultiSignCmd_callback(signedData, envValue);
                                     envValue = aRes;
                                     let values = signedData.split("&");
                                     // 비회원의 경우 자기서명정보를 가져오지 않는다.
                                     // 공통의 파일 등록로직을 호출할 경우 0번인덱스로 더미값을 넣어져야한다.
                                     let modifiedStr = values[0] + "&"+signedData;
                                     fnMultiSignCmd_callback(modifiedStr, envValue);
                                     return;
                                 });
                        },
                         MultiSignFileInfo_errcallback
                     );
             } else {
                 pspsoltn.multiSignFileInfo(
                     "",
                     "",
                     totalFiles.length,
                     "&",
                     fileInfo,
                     fileHash,
                     // 0x00000100,
                     0x00000000,
                     "",
                     "",
                     MultiSignFileInfo_callback,
                     MultiSignFileInfo_errcallback
                 );
             }

         } else {
             // 전체서명이 되어있지 않은 경우 확인메세지 변경
             var sbmsnMsg = pspmsg.PSP.C_0008; // "한번 제출된 문서는 수정 또는 삭제할 수 없습니다. 문서를 제출하시겠습니까?",
             if(scwin.elcSignedAllYn == "N") {
                 sbmsnMsg = pspmsg.PSP.C_0430; // "한번 제출된 문서는 수정 또는 삭제할 수 없습니다.\n본인 외 공동명의자의 추가 전자서명이 필요한 경우 전자서명을 요청하거나 확인서를 받아 전자문서로 변환한 후 제출하셔야 합니다. 문서를 제출하시겠습니까?",
             }
             //제출여부를 확인한다.
             var msg = scutilo.getMsg(sbmsnMsg);
             let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
             if (false == rslt) {
                 return false;
             }

             fnSetSngtVal(false); // 문서 재조회 미수행
         }
     };

     /**
      * 2-1. MultiSignFileInfo 콜백함수(성공)
      *
      * @see ecf310t9.MultiSignFileInfo_callback
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.04.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let MultiSignFileInfo_callback = function (aResult) {
         elctnSgntVal       = aResult;
         var signedVals     = [];
         signedVals         = elctnSgntVal.split("&");

         let allFileCnt = 0;
         if(multiFlg != true) {
             allFileCnt = atflNms.length;
         } else {
             for (let i = 0; i < signList.length; i++) {
                 for(let j = 0; j < signList[i].attList.length; j++){
                	 allFileCnt++;
                 }
             }
         }

         var arrSignedVals  = [];
         for(var i = 0; i < signedVals.length; i++){
        	 if (signedVals[i] == "" && i == signedVals.length - 1) continue;
             arrSignedVals.push(signedVals[i]);
         }
         if (arrSignedVals.length == allFileCnt) {
        	 arrSignedVals.unshift(signedVals[0]);
         }

         var signVal        = signedVals.shift();
         elctnSgntValMulti  = signVal; //다건
         let signedValIdx   = 1; // 0번째 값은 등록인증서검증용 서명값이므로 1부터 시작
         let sucCnt         = 0;
         let failCnt        = 0;
         let ofdocDvsCd     = dma_docStatCdReq.get("ofdocDvsCd");

         const funcSbmsnCall = function () {
             if(multiFlg != true){
                 funcSbmsnAjax({
                     elctnSgntVal           : arrSignedVals,
                     elpEcdocNo             : dma_docStatCdReq.get("elpEcdocNo"),
                     elpEcdocAtchDocmtSeq   : elpEcdocAtchDocmtSeqs,
                     elpEcdocAtflSeq        : elpEcdocAtflSeqs,
                     atflEdmsDocId          : atflEdmsDocIds,
                     fileNm                 : atflNms,
                     pgmId                  : psp.getPageInit($p).m,  //프로그램아이디
                     elctnSgntValLogin      : elctnSgntVal
                 }, function() {    // 성공 시
                     fnSetSngtVal(); // 문서 재조회 수행
                 }, function(e) {    // 실패 시
                     let errorMessage = "";
                     try {
                         errorMessage = JSON.parse(e.responseBody).errors.errorMessage;
                     } catch(err) {
                         _error("errorMessage 파싱 실패");
                     }
                     if (scutilo.isEmpty(errorMessage)) {
                         errorMessage = scutilo.getMsg(pspmsg.PSP.W_0306); // 전자서명이 실패하였습니다. 다시 시도해 주시기 바랍니다.
                     }
                     scutilo.showMsg(scglblo.MSG.WARN, errorMessage);
                 });
             }
             else{
                 //파일 전자서명(다건)
                 for (let i = 0; i < signList.length; i++) {
                     elctnSgntVals          = [];
                     elpEcdocNos            = [];
                     elpEcdocAtchDocmtSeqs  = [];
                     elpEcdocAtflSeqs       = [];
                     atflEdmsDocIds         = [];
                     atflNms                = [];

                     elctnSgntVals.push(signVal); // 등록인증서검증용 서명값 추가

                     for(let j = 0; j < signList[i].attList.length; j++){
                         elctnSgntVals.push(signedVals[signedValIdx]);
                         elpEcdocNos.push(signList[i].attList[j].elpEcdocNo);
                         elpEcdocAtchDocmtSeqs.push(signList[i].attList[j].elpEcdocAtchDocmtSeq);
                         elpEcdocAtflSeqs.push(signList[i].attList[j].elpEcdocAtflSeq);
                         atflEdmsDocIds.push(signList[i].attList[j].atflEdmsDocId);
                         atflNms.push(psputils.unclearXss(signList[i].attList[j].atflNm));
                         signedValIdx++;
                     }

                     funcSbmsnAjax({
                         elctnSgntVal           : elctnSgntVals,
                         elpEcdocNo             : elpEcdocNos,
                         elpEcdocAtchDocmtSeq   : elpEcdocAtchDocmtSeqs,
                         elpEcdocAtflSeq        : elpEcdocAtflSeqs,
                         atflEdmsDocId          : atflEdmsDocIds,
                         fileNm                 : atflNms,
                         pgmId                  : psp.getPageInit($p).m,  //프로그램아이디
                         elctnSgntValLogin      : elctnSgntVal,
                         multiFlg               : multiFlg,
                     }, function() {
                         sucCnt++;
                     }, function() {
                         failCnt++;
                     });
                 }
                 fnSearchFile(); //du.inno.submit2실행 시 모든 반복문 수행 후 fnJchul_Success() 호출하므로 for문 바깥으로 이동
             }
         }

         const funcSbmsnAjax = function (param, funSucc, funFail) {
             com.executeAjax({
//                 passGlobalErrorHandler: ,
                 action     : "/psp/pspACom/fileElctnSgntSbmsn.on", //ECF300i02Cmd
                 requestData: JSON.stringify(param),
                 mode       : "asynchronous",
                 mediatype  : "application/json",
                 method     : "POST",
                 processMsg : "전자서명 중입니다.", // 메시지문자열
                 success    : funSucc,
                 error      : funFail
             });
         }


         //등록된 인증서로 서명했는지 먼저 검증하고 나서 서명을 진행한다.
         var result;
         var bResult=true;
         //모바일앱이 아인 경우만 처리(모바일은 라온시큐어이므로 이미 검증하고 들어옴) : 전명호
         if (false == psp.env.isMobileApp()) {
             com.executeAjax({
                action: "/psp/pspACom/verifyRegCertfSgnt.on",
                requestData: JSON.stringify({
                    signVal: signVal
                }),
                mode: "asynchronous",
                mediatype: "application/json",
                method: "POST",
                success: function (_data) {
                    result = _data.responseJSON.data.result;
                    funcSbmsnCall();
                }
             });
         }
         else {
             funcSbmsnCall();
         }
     };

     /**
      * 2-1. MultiSignFileInfo 콜백함수(성공)
      *
      * @see ecf310t9.MultiSignFileInfo_callback
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.04.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let MultiSignFileInfo_callback2 = function (aResult) {
         elctnSgntVal       = aResult;
         var signedVals     = [];
         signedVals         = elctnSgntVal.split("&");

         let allFileCnt = 0;
         if(multiFlg != true) {
             allFileCnt = atflNms.length;
         } else {
             for (let i = 0; i < signList.length; i++) {
                 for(let j = 0; j < signList[i].attList.length; j++){
                	 allFileCnt++;
                 }
             }
         }
         var arrSignedVals  = [];
         for(var i = 0; i < signedVals.length; i++){
        	 if (signedVals[i] == "" && i == signedVals.length - 1) continue;
             arrSignedVals.push(signedVals[i]);
         }
         if (arrSignedVals.length == allFileCnt) {
        	 arrSignedVals.unshift(signedVals[0]);
         }

         var signVal        = signedVals.shift();
         elctnSgntValMulti  = signVal; //다건
         let signedValIdx   = 1; // 0번째 값은 등록인증서검증용 서명값이므로 1부터 시작
         let sucCnt         = 0;
         let failCnt        = 0;
         let ofdocDvsCd     = dma_docStatCdReq.get("ofdocDvsCd");

         const funcSbmsnCall = function () {
             if(multiFlg != true){
                 funcSbmsnAjax({
                     elctnSgntVal           : arrSignedVals,
                     elpEcdocNo             : dma_docStatCdReq.get("elpEcdocNo"),
                     elpEcdocAtchDocmtSeq   : elpEcdocAtchDocmtSeqs,
                     elpEcdocAtflSeq        : elpEcdocAtflSeqs,
                     atflEdmsDocId          : atflEdmsDocIds,
                     fileNm                 : atflNms,
                     pgmId                  : psp.getPageInit($p).m,  //프로그램아이디
                     elctnSgntValLogin      : elctnSgntVal
                 }, function() {    // 성공 시
                     fnSetSngtVal(); // 문서 재조회 수행
                 }, function(e) {    // 실패 시
                     let errorMessage = "";
                     try {
                         errorMessage = JSON.parse(e.responseBody).errors.errorMessage;
                     } catch(err) {
                         _error("errorMessage 파싱 실패");
                     }
                     if (scutilo.isEmpty(errorMessage)) {
                         errorMessage = scutilo.getMsg(pspmsg.PSP.W_0306); // 전자서명이 실패하였습니다. 다시 시도해 주시기 바랍니다.
                     }
                     scutilo.showMsg(scglblo.MSG.WARN, errorMessage);
                 });
             }
             else{
                 //파일 전자서명(다건)
                 for (let i = 0; i < signList.length; i++) {
                     elctnSgntVals          = [];
                     elpEcdocNos            = [];
                     elpEcdocAtchDocmtSeqs  = [];
                     elpEcdocAtflSeqs       = [];
                     atflEdmsDocIds         = [];
                     atflNms                = [];

                     elctnSgntVals.push(signVal); // 등록인증서검증용 서명값 추가

                     for(let j = 0; j < signList[i].attList.length; j++){
                         elctnSgntVals.push(arrSignedVals[signedValIdx]);
                         elpEcdocNos.push(signList[i].attList[j].elpEcdocNo);
                         elpEcdocAtchDocmtSeqs.push(signList[i].attList[j].elpEcdocAtchDocmtSeq);
                         elpEcdocAtflSeqs.push(signList[i].attList[j].elpEcdocAtflSeq);
                         atflEdmsDocIds.push(signList[i].attList[j].atflEdmsDocId);
                         atflNms.push(psputils.unclearXss(signList[i].attList[j].atflNm));
                         signedValIdx++;
                     }

                     funcSbmsnAjax({
                         elctnSgntVal           : elctnSgntVals,
                         elpEcdocNo             : elpEcdocNos,
                         elpEcdocAtchDocmtSeq   : elpEcdocAtchDocmtSeqs,
                         elpEcdocAtflSeq        : elpEcdocAtflSeqs,
                         atflEdmsDocId          : atflEdmsDocIds,
                         fileNm                 : atflNms,
                         pgmId                  : psp.getPageInit($p).m,  //프로그램아이디
                         elctnSgntValLogin      : elctnSgntVal,
                         multiFlg               : multiFlg,
                     }, function() {
                         sucCnt++;
                     }, function() {
                         failCnt++;
                     });
                 }
                 fnSearchFile(); //du.inno.submit2실행 시 모든 반복문 수행 후 fnJchul_Success() 호출하므로 for문 바깥으로 이동
             }
         }

         const funcSbmsnAjax = function (param, funSucc, funFail) {
             com.executeAjax({
//                 passGlobalErrorHandler: ,
                 action     : "/psp/pspACom/fileElctnSgntSbmsn.on", //ECF300i02Cmd
                 requestData: JSON.stringify(param),
                 mode       : "synchronous",
                 mediatype  : "application/json",
                 method     : "POST",
                 processMsg : "전자서명 중입니다.", // 메시지문자열
                 success    : funSucc,
                 error      : funFail
             });
         }


         //등록된 인증서로 서명했는지 먼저 검증하고 나서 서명을 진행한다.
         var result;
         var bResult=true;
         //모바일앱이 아인 경우만 처리(모바일은 라온시큐어이므로 이미 검증하고 들어옴) : 전명호
         if (false == psp.env.isMobileApp()) {
             com.executeAjax({
                action: "/psp/pspACom/verifyRegCertfSgnt.on",
                requestData: JSON.stringify({
                    signVal: signVal
                }),
                mode: "synchronous",
                mediatype: "application/json",
                method: "POST",
                success: function (_data) {
                    result = _data.responseJSON.data.result;
                    funcSbmsnCall();
                }
             });
         }
         else {
             funcSbmsnCall();
         }
     };

     /**
      * 2-2. MultiSignFileInfo 콜백함수(실패)
      *
      * @see ecf310t9.MultiSignFileInfo_errcallback
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.26.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let MultiSignFileInfo_errcallback = function (e) {
         let errorMessage = "";
         try {
             errorMessage = JSON.parse(e.responseBody).errors.errorMessage;
         } catch(err) {
             _error("errorMessage 파싱 실패");
         }
         if (scutilo.isEmpty(errorMessage)) {
             errorMessage = scutilo.getMsg(pspmsg.PSP.W_0306); // 전자서명이 실패하였습니다. 다시 시도해 주시기 바랍니다.
         }
         scutilo.showMsg(scglblo.MSG.WARN, errorMessage);
     };

     /**
      * 2-3. fnMultiSignCmd (비회원 서명 후 콜백)
      *
      * @see ecf390_4.fnMultiSignCmd
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2024.09.22.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnMultiSignCmd_callback = function (aResult,envValue) {
         elctnSgntVal       = aResult;
         var signedVals     = [];
         signedVals         = elctnSgntVal.split("&");

         let allFileCnt = 0;
         allFileCnt = atflNms.length;

         var arrSignedVals  = [];
         for(var i = 0; i < signedVals.length; i++){
        	 if (signedVals[i] == "" && i == signedVals.length - 1) continue;
             arrSignedVals.push(signedVals[i]);
         }
         if (arrSignedVals.length == allFileCnt) {
        	 arrSignedVals.unshift(signedVals[0]);
         }

         var signVal        = signedVals.shift();
         elctnSgntValMulti  = signVal; //다건
         let signedValIdx   = 1; // 0번째 값은 등록인증서검증용 서명값이므로 1부터 시작
         let sucCnt         = 0;
         let failCnt        = 0;
         let ofdocDvsCd     = dma_docStatCdReq.get("ofdocDvsCd");

         var bResult=true;

         // 제출자의 인증서로 서명했는지 먼저 검증
         com.executeAjax({
             action: "/psp/pspACom/validateElctnSgntValLgnByNotUser.on",
             requestData: JSON.stringify({
                 elcSignedValLogin  : signVal
               , encVid             : envValue
               , signVal            : signVal
               , pgmId              : psp.getPageInit($p).m,  //프로그램아이디
             }),
             mode       : "asynchronous",
             mediatype  : "application/json",
             method     : "POST",
             processMsg : "인증서 검증 중입니다.", // 메시지문자열
             success    : function () {
                 com.executeAjax({
                     action     : "/psp/pspACom/fileElctnSgntSbmsn.on",
                     requestData: JSON.stringify({
                         elctnSgntVal           : arrSignedVals,
                         elpEcdocNo             : dma_docStatCdReq.get("elpEcdocNo"),
                         elpEcdocAtchDocmtSeq   : elpEcdocAtchDocmtSeqs,
                         elpEcdocAtflSeq        : elpEcdocAtflSeqs,
                         atflEdmsDocId          : atflEdmsDocIds,
                         fileNm                 : atflNms,
                         pgmId                  : psp.getPageInit($p).m,  //프로그램아이디
                         elctnSgntValLogin      : elctnSgntVal,
                     }),
                     mode       : "asynchronous",
                     mediatype  : "application/json",
                     method     : "POST",
                     processMsg : "전자서명 중입니다.", // 메시지문자열
                     success    : function () {
                         fnSearchFile();
                     },
                     error      : function (e) {
                         let errorMessage = "";
                         try {
                             errorMessage = JSON.parse(e.responseBody).errors.errorMessage;
                         } catch(err) {
                             _error("errorMessage 파싱 실패");
                         }
                         if (scutilo.isEmpty(errorMessage)) {
                             errorMessage = scutilo.getMsg(pspmsg.PSP.W_0306); // 전자서명이 실패하였습니다. 다시 시도해 주시기 바랍니다.
                         }
                         scutilo.showMsg(scglblo.MSG.WARN, errorMessage);
                         return false;
                     }
                 });
             },
             error      : function (e) {
                 bResult = false;
                 let errorMessage = "";
                 try {
                     errorMessage = JSON.parse(e.responseBody).errors.errorMessage;
                 } catch(err) {
                     _error("errorMessage 파싱 실패");
                 }
                 if (scutilo.isEmpty(errorMessage)) {
                     errorMessage = scutilo.getMsg(pspmsg.PSP.W_0306); // 전자서명이 실패하였습니다. 다시 시도해 주시기 바랍니다.
                 }
                 scutilo.showMsg(scglblo.MSG.WARN, errorMessage);
                 return false;
             },
         });
//         if(!bResult){
//             return false;
//         }
//
//         var result;
//         bResult=true;
//
//
//         if(!bResult){
//             scutilo.showMsg(scglblo.MSG.WARN, pspmsg.PSP.W_0306); // 전자서명이 실패하였습니다. 다시 시도해 주시기 바랍니다.
//             return false;
//         }
         return bResult;
     }


     /**
      * 3. 로그인한 서명값을 세팅한다.
      *
      * @see ecf310t9.fnJchulCommon
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.04.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSetSngtVal = function (isReCheck) {
         let elpEcdocNo = dma_docStatCdReq.get("elpEcdocNo");
         let docStatCd = "";

         if(isReCheck == false) {
             docStatCd = dma_docStatCdRes.getJSON(); // 전단계에서 조회했던 값 사용
         } else {
             //문서의 상태코드를 재조회한다.(서명이후)
             if ("" != elpEcdocNo) {
                 com.executeAjax({
                     action: "/psp/pspACom/selectDocStatCd.on",
                     requestData: JSON.stringify({
                         dma_docStatCdReq : dma_docStatCdReq.getJSON()
                     }),
                     mode: "synchronous",
                     mediatype: "application/json",
                     method: "POST",
                     processMsg : "문서상태 재조회 중입니다.", // 메시지문자열
                     success: function (_data) {
                         docStatCd = _data.responseJSON.data.docStat;
                     },
                     error: fnErr,
                 });
             }
         }
         //전자서명 완료 상태가 아닌 경우 제외
         if ("" == elpEcdocNo || psp.C.DOC_JC_READY != docStatCd.docStatCd) {
             scutilo.showMsg(scglblo.MSG.WARN, pspmsg.PSP.W_0031); // 제출대기 상태의 문서가 아닌 경우 제출할 수 없습니다.
             return false;
         }

         //전자서명 완료 상태가 아닌 경우 별도 분리
         if (psp.C.FINISH_ELC_SIGNED != docStatCd.elpElctnSgntStatCd) {
             scutilo.showMsg(scglblo.MSG.WARN, pspmsg.PSP.W_0044); // 모든 전자서명이 이루어진 후에 제출할 수 있습니다. 전자서명여부를 확인하시기 바랍니다.
             return false;
         }

         //법무사기록열람신청서 이고 회생파산이면 첨부파일이 존재여부를 확인시 첨부파일이 없으면 서명완료로 본다.
         if(attchYn == "N"){
             elpElctnSgntStatCd =  psp.C.FINISH_ELC_SIGNED;
         }

         if( typeof(elctnSgntVal)=="undefined" || elctnSgntVal=="" ){

             //AnySign, 라온시큐어(모바일) 인증서 공동 사용을 위한 수정 (전명호 : 2024-07-18)
             pspsoltn.openCertf(4194304, "SCMAIN", pdsv['svrCert'], "123",
                 function(signedData, envValue) {
                        elctnSgntVal=signedData;
                        fnSearchFile();
                 }
                 ,""
             );

//             Sign_without_vid_web(4194304, "SCMAIN", pdsv['svrCert'], "123", //scwin._svr_cert
//                 function (signedData) {
//                     send_vid_info(function (envValue) {
//                        elctnSgntVal=signedData;
//                        fnSearchFile();
//                     });
//                 }
//                 ,""
//             );
         } else {
             fnSearchFile();
         }
     };

     /**
      * 4. 첨부파일 정보를 조회한다.
      *
      * @see ecf310t9.fnJchulCommonNext
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.04.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSearchFile = function () {

         let objCopyTrgtFileLst = new Object();
         let objNewAtchFileLst = new Array();

         objCopyTrgtFileLst = fnGetCopyTrgtFileLst();

         // 복사대상 파일조회 성공
         if (objCopyTrgtFileLst != null) {
           let arrLen = 0;
           for (var i = 0; i < objCopyTrgtFileLst.length; i++) {

               // 한 로우에 변환파일과 변환대상파일 두건이 있으면 둘 다 대상이 됨
               // 첨부파일원본
               if (objCopyTrgtFileLst[i].atflEdmsDocId != '' && objCopyTrgtFileLst[i].atflEdmsDocId != null) {
                 objNewAtchFileLst[arrLen++] = objCopyTrgtFileLst[i].atflEdmsDocId;
               }
               // 첨부파일변환본
               if (objCopyTrgtFileLst[i].convAtflEdmsDocId != '' && objCopyTrgtFileLst[i].convAtflEdmsDocId != null) {
                   objNewAtchFileLst[arrLen++] = objCopyTrgtFileLst[i].convAtflEdmsDocId;
               }
           }

           if (objNewAtchFileLst.length > 0) {
               sprtSbmsn();
           } else{
               // 법무사기록열람신청서 이고 회생파산이면 첨부파일이 존재여부를 확인시 첨부파일이 없으면 제출처리한다.
               if(attchYn == "N"){
                   let sbmsnData = fnMakeSbmsnDataOfdoc();
                   fnSendSbmsnOfdoc(sbmsnData);
               }
           }

         }
     };

     /**
      * 4-1. 첨부문서종류코드를 포함한 파일정보 조회
      *
      * @see ecf310t9.fnCopyDsangFileList
      *      ECF320_G.fnGetCopyDsangFileList
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.04.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnGetCopyTrgtFileLst = function () {
         let result = null;
         let params = [];

         let param = null;
         if(multiFlg){
             for(let i = aplfrmLst.length; i >= 1; i--){
                 param = {elpEcdocNo : aplfrmLst[i-1].elpEcdocNo};
                 params.push(param);
             }
         } else {
             param = {elpEcdocNo : dma_docStatCdReq.get("elpEcdocNo")};
             params.push(param)
         }

         // 기존로직이 ajax로 구현되어 있어 그 로직을 이용하는것으로 수정
         com.executeAjax({
           action: "/psp/pspACom/selectAtchFileLst.on",
           requestData: JSON.stringify({
               dlt_param : params
           }),
           mode: "synchronous",
           mediatype: "application/json",
           method: "POST",
           processMsg : "파일정보 조회중입니다.", // 메시지문자열
           success: function (_data) {
               result = _data.responseJSON.data.result;
           },
           error: fnErr,
         });

         return result;
     };

     /**
      * 5. 임시/재제출 로직 분기
      *
      * @see ecf310t9.fnJchul_Success
      *      ECF320_G.fnJchul_Success
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.05.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let sprtSbmsn = async function () {

         if(docDvs == "S"){
             let sbmsnData = fnMakeSbmsnData();
             if(sbmsnData != "N/A"){
	             // 전자독촉이고 가상계좌이고, 신청사건(결정경정)이 아니면 임시제출 이면 분기
	             if(psp.C.DC == dma_docStatCdRes.get("jdcpcOfcwkTaskTypCd") && vtulpayLstCnt > 0 && psp.C.SINSA != dma_docStatCdReq.get("ofdocDvsCd")) {
	                 // 가상계좌 재제출 여부 분기
	                 if (bVtAcctStat) {
	                     fnSendSbmsn(sbmsnData);
	                 } else {
	                     fnTmpSendSbmsn(sbmsnData); // 전자독촉 가상계좌 임시제출
	                 }
	             } else {
	                 fnSendSbmsn(sbmsnData);
	             }
             }
         } else if(docDvs == "D"){

             let ofdocDvsCd = dma_docStatCdReq.get("ofdocDvsCd");
             let elpEcdocNo = (multiFlg==true ? multiElpEcdocNo : dma_docStatCdReq.get("elpEcdocNo"));
             let result = "";
             let bResult = true;

             //소송서류제출 성공후 사실조회회신서(docCd=063) || 과세정보회신서(734) || 금융거래정보회신서(115) 이면 TECF66(회보문서) 정보수정
             if(ofdocDvsCd == "063" || ofdocDvsCd == "734" || ofdocDvsCd == "115" || ofdocDvsCd == psp.C.SINYONGHOIBO){
                 com.executeAjax({
                     passGlobalErrorHandler: true,
                     action: "/psp/psp261/updateFctInqBltnRplyYn.on",
                     requestData: JSON.stringify({
                     rplyOfdocElpEcdocNo: elpEcdocNo,
                         }),
                     mode: "synchronous",
                     mediatype: "application/json",
                     method: "POST",
                     success: function (_data) {
                         result = _data.responseJSON.data.result.succYn;
                     },
                     error: function (e) {
                         //alert("error code : " + e.responseStatusCode);
                         bResult = false;
                     },
                 });
                 if(!bResult){
                     return false;
                 }
             }

             if(result){
                 hoisinJchul = "Y";
             }

             let dagunSinYn = dma_docStatCdReq.get("dagunSinYn"); //다건신청서여부
             //다건 작성된 신청서의 경우 처리(증인신청,사실조회,문서송부촉탁,과세정보,금융거래정보,신용정보)
             if(dagunSinYn == "Y"){
                 fnSelectDocStatCdMulti(fnMoveSbmsnSuccessPageMulti);
                 return false;
             }

             let sbmsnData = fnMakeSbmsnDataOfdoc();
             if(sbmsnData != "N/A"){
                 if(psp.C.DC == dma_docStatCdRes.get("jdcpcOfcwkTaskTypCd") && vtulpayLstCnt > 0 && psp.C.SINSA != dma_docStatCdReq.get("ofdocDvsCd")
                    && psp.C.JGMR_JB != dma_docStatCdReq.get("ofdocDvsCd") && psp.C.JGMR_DB != dma_docStatCdReq.get("ofdocDvsCd")) { //제증명일때 가상계좌 로직 타지 않도록 수정
                    // 가상계좌 재제출 여부 분기
                     if (bVtAcctStat) {
                         fnSendSbmsnOfdoc(sbmsnData);
                     } else {
                         fnTmpSendSbmsn(sbmsnData); // 전자독촉 가상계좌 임시제출
                     }
                 } else {
                     fnSendSbmsnOfdoc(sbmsnData);
                 }
             }
         } else if(docDvs == "T") { // 임시사용자(비회원)

             let ofdocDvsCd = dma_docStatCdReq.get("ofdocDvsCd");
             let elpEcdocNo = dma_docStatCdReq.get("elpEcdocNo");

             let sbmsnData = fnMakeSbmsnDataOfTmpUser();

             fnSendSbmsnOfTmpUser(sbmsnData);
         }
     };

     /**
      * 5-1. 내부시스템에 전송할 제출데이터 생성
      *
      * @see ecf310t9.fnSelJChulXml
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.05.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnMakeSbmsnData = function () {
    	 let sbmsnData = "N/A";
         com.executeAjax({
           action: "/psp/pspACom/selectSbmsnData.on",
           requestData: JSON.stringify({
               dma_docStatCdReq : dma_docStatCdReq.getJSON(),
           }),
           mode: "synchronous",
           mediatype: "application/json",
           method: "POST",
           processMsg : "제출데이터 생성 중입니다.", // 메시지문자열
           success: function (_data) {
        	   // sbmsnData = _data.responseJSON.data.scResult;
        	   sbmsnData = "Y";
           },
           error: fnErr,
         });
         return sbmsnData;
     };

      /**
      * 5-2. 내부시스템에 전송할 제출데이터 생성(문건)
      *
      * @see ECF320_G.fnSelJChulXml
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.26.   손수영        [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnMakeSbmsnDataOfdoc = function () {
//         let pveIssuYn = dma_docStatCdReq.get("pveIssuYn"); //수동발급여부
//         let stmpAmtExcpYn = dma_docStatCdReq.get("stmpAmtExcpYn"); //인지액예외여부

         // dataCollection에 응답값을 담기엔 데이터가 너무 다양해서 com.executeAjax 방식으로 수행
         if(multiFlg){ //다건
             dma_docStatCdReq.set("elpEcdocNo", multiElpEcdocNo);
         }

         let sbmsnData = "N/A";
         com.executeAjax({
           passGlobalErrorHandler: true,
           action: "/psp/pspACom/selectSbmsnDataOfdoc.on",
           requestData: JSON.stringify({
               dma_docStatCdReq : dma_docStatCdReq.getJSON(),
           }),
           mode: "synchronous",
           mediatype: "application/json",
           method: "POST",
           success: function (_data) {
        	   // sbmsnData = _data.responseJSON.data.scResult;
        	   sbmsnData = "Y";
           },
           error: function(_data){
               if(multiFlg){
                   sbmsnData = null;
               } else{
                   fnErr(_data);
               }
           },
         });

         return sbmsnData;
     };

     /**
      * 5-3. 내부시스템에 전송할 제출데이터 생성(임시사용자)
      *
      * @see ECF320_G.fnSelJChulXml
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.09.17.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnMakeSbmsnDataOfTmpUser = function () {
    	 let sbmsnData = "N/A";
         com.executeAjax({
             passGlobalErrorHandler: true,
             action: "/psp/pspACom/selectSbmsnDataOfTmpUser.on",
             requestData: JSON.stringify({
                 dma_docStatCdReq : dma_docStatCdReq.getJSON(),
             }),
             mode: "synchronous",
             mediatype: "application/json",
             method: "POST",
             success: function (_data) {
          	   // sbmsnData = _data.responseJSON.data.scResult;
            	 sbmsnData = "Y";
             },
             error: fnErr,
         });
         return sbmsnData;
     };

     /**
      * 6-1. 일반제출(소제기)
      *
      * @see ecf310t9.fnSendJchul
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.05.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSendSbmsn = function (sbmsnData) {
         let elpCsNmDtlVal = dma_docStatCdReq.get("elpCsNmDtlVal");
         let isExistQstPdf = dma_docStatCdReq.get("isExistQstPdf");
         let isExistJupPdf = dma_docStatCdReq.get("isExistJupPdf");
         let cntJupPdf = dma_docStatCdReq.get("cntJupPdf");
//         let fileUploadName = sbmsnData.fileUploadName;

         if (elctnSgntVal) {
             dma_sbmsnReq.set("elpEcdocNo", dma_docStatCdReq.get("elpEcdocNo"));
             dma_sbmsnReq.set("elpCsNmDtlVal", elpCsNmDtlVal);
             dma_sbmsnReq.set("elctnSgntVal", elctnSgntVal);
//             dma_sbmsnReq.set("sbmsnData", sbmsnData.sbmsnData);
             dma_sbmsnReq.set("jdcpcOfcwkTaskTypCd", dma_docStatCdReq.get("jdcpcOfcwkTaskTypCd"));
             dma_sbmsnReq.set("elctnLwstTaskTypCd", dma_docStatCdReq.get("elctnLwstTaskTypCd"));
             // 접수증명신청서가 있을경우 신청통수 저장
             if(isExistJupPdf){
                 dma_sbmsnReq.set("rcptCrtfeAplyCnt", cntJupPdf);
             }

             //  전자독촉 가상계좌 재 제출여부 추가 START
             if (bVtAcctStat) {
                 dma_sbmsnReq.set("jdcpcOfcwkTaskTypCd", dma_docStatCdReq.get("jdcpcOfcwkTaskTypCd"));
                 dma_sbmsnReq.set("payStat", psp.C.NB_STAT_T);      // 납부상태 psp.C.NB_STAT_T 로 세팅
             }
             com.executeSubmission(
                     psp.createSbm({
                         "id"                 : "sbm_excuteSbmsn", // ECF310t6i02Cmd
                         "ref"                : "data:json, {'id':'dma_sbmsnReq','key':'dma_sbmsnReq'}",         // 요청보낼 데이터
                         "target"             : "data:json, {'id':'dma_sbmsnRes','key':'data.scResult'}",        // 응답받을 데이터
                         "action"             : "/psp/pspACom/excuteSbmsn.on",
                         "mediatype"          : "application/json",
                         "mode"               : "synchronous",
                         "method"             : "post",
                         "processMsg"         : "문서 제출중입니다.", // 메시지문자열
                         "submitDoneHandler"  : fnMoveSbmsnSuccessPage,
                         "submitErrorHandler" : fnErr
                     }));
         }
     };

      /**
      * 6-2. 일반제출(문건)
      *
      * @see ECF320_G.fnSendJchul
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.26.   손수영        [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSendSbmsnOfdoc = function (sbmsnData) {
         let isExistJupPdf = dma_docStatCdReq.get("isExistJupPdf");
         let cntJupPdf = dma_docStatCdReq.get("cntJupPdf");

         if (elctnSgntVal) {
             dma_sbmsnReq.set("elpEcdocNo", dma_docStatCdReq.get("elpEcdocNo"));
             dma_sbmsnReq.set("elctnSgntVal", elctnSgntVal);
//             dma_sbmsnReq.set("sbmsnData", JSON.stringify(sbmsnData.sbmsnData));
             dma_sbmsnReq.set("elctnLwstTaskTypCd", dma_docStatCdReq.get("elctnLwstTaskTypCd")); //전자소송업무유형코드는 화면에서 넘긴 값(TB_PSP143)으로 세팅
             dma_sbmsnReq.set("ofdocDvsCd", dma_docStatCdReq.get("ofdocDvsCd"));
             dma_sbmsnReq.set("pveIssuYn", dma_docStatCdReq.get("pveIssuYn")); //제증명신청 수동발급여부 추가

             //  전자독촉 가상계좌 재 제출여부 추가
             if (bVtAcctStat) {
                 dma_sbmsnReq.set("payStat", psp.C.NB_STAT_T);  // 납부상태 ecf.c.NB_STAT_T 로 세팅
             }

             // 접수증명신청서가 있을경우 신청통수 저장
             if(isExistJupPdf){
                 dma_sbmsnReq.set("rcptCrtfeAplyCnt", cntJupPdf);
             }

             com.executeSubmission(
                     psp.createSbm({
                         "id"                 : "sbm_excuteSbmsnOfdoc", // ECF320_Gi02Cmd
                         "ref"                : "data:json, {'id':'dma_sbmsnReq','key':'dma_sbmsnReq'}",         // 요청보낼 데이터
                         "target"             : "data:json, {'id':'dma_sbmsnRes','key':'data.scResult'}",        // 응답받을 데이터
                         "action"             : "/psp/pspACom/excuteSbmsnOfdoc.on",
                         "mediatype"          : "application/json",
                         "mode"               : "synchronous",
                         "method"             : "post",
                         "processMsg"         : "문서 제출중입니다.", // 메시지문자열
                         "submitDoneHandler"  : fnMoveSbmsnSuccessPage,
                         "submitErrorHandler" : fnErr
                     }));

            }
     };

     /**
      * 6-3. 일반제출(임시사용자)
      *
      * @see ECF390_4.fnSendJchul
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.09.15.  황은관        [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSendSbmsnOfTmpUser = function (sbmsnData) {
         if (elctnSgntVal) {
             dma_sbmsnReq.set("elpEcdocNo", dma_docStatCdReq.get("elpEcdocNo"));
             dma_sbmsnReq.set("elctnSgntVal", elctnSgntVal);
             dma_sbmsnReq.set("encVid", envValue);
//             dma_sbmsnReq.set("sbmsnData", sbmsnData.sbmsnData);
             dma_sbmsnReq.set("elctnLwstTaskTypCd", dma_docStatCdReq.get("elctnLwstTaskTypCd")); //전자소송업무유형코드는 화면에서 넘긴 값(TB_PSP143)으로 세팅
             dma_sbmsnReq.set("ofdocDvsCd", dma_docStatCdReq.get("ofdocDvsCd"));

             com.executeSubmission(
                 psp.createSbm({
                     "id"                 : "sbm_excuteSbmsnOfTmpUser", // ECF390_4i02Cmd
                     "ref"                : "data:json, {'id':'dma_sbmsnReq','key':'dma_sbmsnReq'}",         // 요청보낼 데이터
                     "target"             : "data:json, {'id':'dma_sbmsnRes','key':'data.scResult'}",        // 응답받을 데이터
                     "action"             : "/psp/pspACom/excuteSbmsnOfTmpUser.on",
                     "mediatype"          : "application/json",
                     "mode"               : "synchronous",
                     "method"             : "post",
                     "processMsg"         : "문서 제출중입니다.", // 메시지문자열
                     "submitDoneHandler"  : fnMoveSbmsnSuccessPage,
                     "submitErrorHandler" : fnErr
                 }));
         }
     };

     /**
      * 6-4. 전자독촉의 임시제출
      *
      * @see ecf310t9.fnTmpSendJchul
      *      ECF320_G.fnTmpSendJchul
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.05.   황은관       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnTmpSendSbmsn = function (sbmsnData) {
         let cntJupPdf = dma_docStatCdReq.get("isExistJupPdf") == true ? dma_docStatCdReq.get("cntJupPdf") : "";

         if(docDvs == "S"){
             if (elctnSgntVal) {
                 // 접수증명신청서가 있을경우 신청통수 저장
                 if(scwin.isExistJupPdf){
                     dma_sbmsnReq.set("rcptCrtfeAplyCnt", cntJupPdf); // (as-is)jupSinCnt
                 }

                 dma_sbmsnReq.set("elpEcdocNo", dma_docStatCdReq.get("elpEcdocNo"));
                 dma_sbmsnReq.set("elpPaymDlngNo", vtulpayInfLst[0].elpPaymDlngNo);
//                 dma_sbmsnReq.set("sbmsnData", sbmsnData.sbmsnData);

                 com.executeSubmission(
                     psp.createSbm({
                         "id"                 : "sbm_excuteTmpSbmsn", // ECF310t6i04Cmd
                         "ref"                : "data:json, {'id':'dma_sbmsnReq','key':'dma_sbmsnReq'}",         // 요청보낼 데이터
                         "target"             : "data:json, {'id':'dma_sbmsnRes','key':'data.scResult'}",        // 응답받을 데이터
                         "action"             : "/psp/pspACom/vtulPaySbmsn.on",
                         "mediatype"          : "application/json",
                         "mode"               : "synchronous",
                         "method"             : "post",
                         "processMsg"         : "문서 제출중입니다.", // 메시지문자열
                         "submitDoneHandler"  : scwin.fnInitSetting,
                         "submitErrorHandler" : fnErr
                     }));
             }
         } else if (docDvs == "D") {
             let isExistJupPdf = dma_docStatCdReq.get("isExistJupPdf");

             if (elctnSgntVal) {
                 dma_sbmsnReq.set("elpEcdocNo", dma_docStatCdReq.get("elpEcdocNo"));
                 dma_sbmsnReq.set("elctnSgntVal", elctnSgntVal);
                 dma_sbmsnReq.set("sbmsnData", sbmsnData.sbmsnData);
                 dma_sbmsnReq.set("elctnLwstTaskTypCd", dma_docStatCdReq.get("elctnLwstTaskTypCd")); //전자소송업무유형코드는 화면에서 넘긴 값(TB_PSP143)으로 세팅
                 dma_sbmsnReq.set("ofdocDvsCd", dma_docStatCdReq.get("ofdocDvsCd"));
                 dma_sbmsnReq.set("elpPaymDlngNo", vtulpayInfLst[0].elpPaymDlngNo); //trdNo

                 // 접수증명신청서가 있을경우 신청통수 저장
                 if(isExistJupPdf){
                     dma_sbmsnReq.set("rcptCrtfeAplyCnt", cntJupPdf);
                 }

                 com.executeSubmission(
                         psp.createSbm({
                             "id"                 : "sbm_excuteTmpSbmsnOfdoc", // ECF320_Gi03Cmd
                             "ref"                : "data:json, {'id':'dma_sbmsnReq','key':'dma_sbmsnReq'}",         // 요청보낼 데이터
                             "target"             : "data:json, {'id':'dma_sbmsnRes','key':'data.scResult'}",        // 응답받을 데이터
                             "action"             : "/psp/pspACom/vtulPaySbmsnOfdoc.on",
                             "mediatype"          : "application/json",
                             "mode"               : "synchronous",
                             "method"             : "post",
                             "processMsg"         : "문서 제출중입니다.", // 메시지문자열
                             "submitDoneHandler"  : scwin.selectCsBasInf,
                             "submitErrorHandler" : fnErr
                         }));

                }

         }

     };

     /**
      * 7. 제출완료 화면으로 이동(fnSendSbmsn 성공 시 콜백)
      *
      * @see ecf310t9.fnSendJchul
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.07.22.          [NELS]최초 생성
      *  2026.08.27.          [26A-PSP-0104]2025년도 보안컨설팅 취약점진단 결과 시정조치 
      * ============= ============ ==========================
      */
     let fnMoveSbmsnSuccessPage = function () {
         let pageParam = dma_sbmsnRes.getJSON();
         let ofdocDvsCd = pageParam.ofdocDvsCd;
         scwin.url = "PSPA10M01"; // 제출결과확인
         //파라미터 설정
         pageParam["intgCsNmForNavi"] =  dma_docStatCdReq.get("intgCsNmForNavi");
         pageParam["lwstTaskTypNm"] =  dma_docStatCdReq.get("lwstTaskTypNm");
         pageParam["docNm"] =  dma_docStatCdReq.get("docNm");
         pageParam["nccsEcdocYn"] =  dma_docStatCdReq.get("nccsEcdocYn");
         pageParam["intgCsNmCd"] = dma_docStatCdReq.get("intgCsNmCd");
         pageParam["elctnLwstTaskTypCd"] = dma_docStatCdReq.get("elctnLwstTaskTypCd");
         pageParam["elpEcdocSbmsnNoEn"] = pageParam.elpEcdocSbmsnNoEn; //제출결과화면에서 접수증화면 호출할 때 암호화 된 파라미터를 전달하기 위해 추가(제출번호)

         if(docDvs == "D"){
             //회생파산 시부인표,추완시부인표,수정시부인표 제출시 업무테이블 insert 실패 건수 알림 추가
             if(ofdocDvsCd == psp.C.SIBUINSIN || ofdocDvsCd == psp.C.CHUSIBUINSIN || ofdocDvsCd == psp.C.MODSIBUINSIN){
                 let adjcFailcnt = dma_sbmsnRes.get("adjcFailcnt");
                 if(adjcFailcnt != 0 || adjcFailcnt != "0"){
                     scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0185, adjcFailcnt)); //"처리가 완료되었습니다.\n시부인표 미등록  <%s> 건\n (사유 - 채권자표 기생성)"
                 }
             }
             //파라미터 추가
             pageParam.hoisinJchul = hoisinJchul;
             pageParam.jdcpcOfcwkTaskTypCd =  dma_docStatCdRes.get("jdcpcOfcwkTaskTypCd");
         }
         //=====================(임시) 검증용 데이터 전달-추후삭제========================
//         pageParam.testData = dma_sbmsnRes.get("testSbmsnData");
         //=====================(임시) 검증용 데이터 전달-추후삭제========================

         psp.loadPage(scwin.url, pageParam);
         //alert("제출프로세스 종료");
     };


     /*******************************************************************************
      * 다건제출 처리
      * @see fnJchulDagun
      *      fnElcSign
      *      MultiSignFileInfo_callback
      *      fnMultiJchul
      *      fnSendJchulDagun
      *******************************************************************************/

     /**
      *
      * 8. 다건제출
      * 증인신청,사실조회,문서송부촉탁,과세정보,금융거래정보,신용정보 이고 다건으로 신청서를 제출하는 경우
      *
      * @see ECF320_G.fnJchulDagun
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.08.08.   손수영       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSbmsnMulti = async function(){

         var sbmsnMsg = pspmsg.PSP.C_0008; // "한번 제출된 문서는 수정 또는 삭제할 수 없습니다. 문서를 제출하시겠습니까?",
         //제출여부를 확인한다.
         var msg = scutilo.getMsg(sbmsnMsg);
         let rslt = await psp.showConfirm(scglblo.MSG.CONFIRM, msg);
         if (false == rslt) {
             return false;
         }

         elctnSgntValMulti = "";

         // 마지막 신청서부터 처리
         for (let i = aplfrmLst.length; i >= 1; i--){
             multiElpEcdocNo = aplfrmLst[i-1].elpEcdocNo;

           // 체크된 사건중 파일전자서명전일 경우
           if (psp.C.FINISH_ELC_SIGNED != aplfrmLst[i-1].elpElctnSgntStatCd)
           {
             // 파일 서명 처리
             if( fnElctnSgntMulti(multiElpEcdocNo, signList) == false )
             {
                 await psp.showMsg(scglblo.MSG.WARN, pspmsg.PSP.W_0306); //"전자서명이 실패하였습니다. 다시 시도해 주시기 바랍니다."
             }
           }
         }

         if(signList.length < 1){
                 //서명할 파일이 없으면 인증하고 elcSignedValLogin(fnSendJchul 에서 사용) 저장 후 넘어가기
                 //AnySign, 라온시큐어(모바일) 인증서 공동 사용을 위한 수정 (전명호 : 2024-07-18)
                 pspsoltn.openCertf(4194304, "SCMAIN", pdsv['svrCert'], "123",
                     function(signedData, envValue) {
                            elctnSgntValMulti=signedData;
                            fnSearchFile();
                     }
                     ,MultiSignFileInfo_errcallback
                 );

//                 Sign_without_vid_web(4194304, "SCMAIN", pdsv['svrCert'], "123", //scwin._svr_cert
//                     function (signedData) {
//                         send_vid_info(function (envValue) {
//                          elctnSgntValMulti=signedData;
//                          fnSearchFile();
//                         });
//                     }
//                     ,MultiSignFileInfo_errcallback
//                 );
             } else {
                 //서명용 데이터 만들기
                 let fileInfo = "";
                 let fileHash = "";
                 let fileCnt = 0;

                 for (let i = 0; i < signList.length; i++) {
                     for(let j = 0; j < signList[i].attList.length; j++){
                         fileInfo += psputils.unclearXss(signList[i].attList[j].atflNm) + "|" + signList[i].attList[j].lupdDate + "&";
                         fileHash += "SHA256|" + signList[i].attList[j].decodeFileChjVal + "&";
                         fileCnt++;
                     }
                 }
                 //애니사인, 라온시큐어 인증서 동시 적용을 위해 수정 : 모바일전자소송
                 //MultiSignFileInfo (
                 pspsoltn.multiSignFileInfo(
                     "",
                     "",
                     fileCnt,
                     "&",
                     fileInfo,
                     fileHash,
                     // 0x00000100,
                     0x00000000,
                     "",
                     "",
                     MultiSignFileInfo_callback2,
                     MultiSignFileInfo_errcallback
                 );
             }
     };

     /**
      * 9. 다건 전자서명
      *
      * @see ECF320_G.fnElcSign
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.08.08.   손수영       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnElctnSgntMulti = function(pElpEcdocNo, signList){
         let attList = []; //서명대상 파일 목록
         let bResult = true;
         com.executeAjax({
             passGlobalErrorHandler: true,
             action: "/psp/psp231/selectMltcsElctnSgntInf.on", //ECF300s06Cmd
             requestData: JSON.stringify({
                 elpEcdocNo : pElpEcdocNo,
             }),
             mode: "synchronous",
             mediatype: "application/json",
             method: "POST",
             success: function (_data) {
                 let result = _data.responseJSON.data.elcSignFileListResult; // 전자서명대상파일 목록(전자서명용);

                 for (var inx = 0; inx < result.length; inx++) {
                     if(result[inx].elctnSgntStatCd != psp.C.ELC_FINISH){
                         attList.push(result[inx]);
                     }
                 }

                 if(attList.length > 0){
                      signList.push({"elpEcdocNo":pElpEcdocNo,"attList":attList});
                 }
             },
             error: function () {
                 jchulNoList += pElpEcdocNo + ",";
                 bResult = false;
                 return false;
             },
           });
         if(!bResult){
             return false
         } else{
             return true;
         }
     };

     /**
      * 10. 작성문서의 문서상태코드 조회(다건)
      *
      * @see ECF320_G.fnMultiJchul
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.08.08.   손수영       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSelectDocStatCdMulti = function (fnMoveSbmsnSuccessPageMulti) {
         let bResult = true;
         // 마지막 신청서 부터 처리
         for(let i = aplfrmLst.length; i >= 1; i--){
             multiElpEcdocNo = aplfrmLst[i-1].elpEcdocNo;

             // 문서의 상태코드를 조회
             if(scutilo.isNotEmpty(multiElpEcdocNo)){
                 com.executeAjax({
                     action     :   "/psp/pspACom/selectDocStatCd.on", //ECF300s01Cmd
                     requestData: JSON.stringify({
                         dma_docStatCdReq : aplfrmLst[i-1],
                     }),
                     mode       :   "synchronous",
                     mediatype  :   gcm.DEFAULT_OPTIONS_MEDIATYPE,
                     method     :   "POST",
                     success    :   function(_data) {
                         let result = _data.responseJSON.data.docStat;

                         // 전자서명 완료 상태가 아닌 경우 제외
                         if(scutilo.isEmpty(multiElpEcdocNo) || result.docStatCd != psp.C.DOC_JC_READY){
                             jchulNoList += multiElpEcdocNo + ",";
                             bResult = false;
                             psp.showMsg(scglblo.MSG.WARN, pspmsg.PSP.W_0031, fnMoveSbmsnSuccessPageMulti); //제출대기 상태의 문서가 아닌 경우 제출할 수 없습니다.
                             return false;
                         }
                        // 전자서명 완료 상태가 아닌 경우 별도 분리
                        if (result.elpElctnSgntStatCd != psp.C.FINISH_ELC_SIGNED)
                        {
                            jchulNoList += multiElpEcdocNo + ",";
                            bResult = false;
                            scutilo.showMsg(scglblo.MSG.WARN, pspmsg.PSP.W_0044, fnMoveSbmsnSuccessPageMulti);  //모든 전자서명이 이루어진 후에 제출할 수 있습니다. 전자서명여부를 확인하시기 바랍니다
                            return false;
                        }
                        // 파일정보 저장
                        let sbmsnData = fnMakeSbmsnDataOfdoc();
                        if(scutilo.isNotEmpty(sbmsnData)){
                            fnSendSbmsnMulti(sbmsnData);
                        } else {
                            jchulNoList += multiElpEcdocNo + ",";
                        }
                     },
                     error :  function (_data) {
                         bResult = false;
                         fnErr(_data);
                     },
                 });
                 if(!bResult){
                     return false;
                 }
             }
         }
             fnMoveSbmsnSuccessPageMulti();
     };

     /**
      * 11. 다건제출
      *
      * @see ECF320_G.fnSendJchulDagun
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.08.08.   손수영       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnSendSbmsnMulti = function (sbmsnData) {
         let cntJupPdf = dma_docStatCdReq.get("isExistJupPdf") == true ? dma_docStatCdReq.get("cntJupPdf") : "";

         dma_sbmsnReq.set("elpEcdocNo", dma_docStatCdReq.get("elpEcdocNo"));
         dma_sbmsnReq.set("elctnSgntVal", elctnSgntValMulti);
         dma_sbmsnReq.set("sbmsnData", JSON.stringify(sbmsnData.sbmsnData));
         dma_sbmsnReq.set("elctnLwstTaskTypCd", dma_docStatCdReq.get("elctnLwstTaskTypCd")); //전자소송업무유형코드는 화면에서 넘긴 값(TB_PSP143)으로 세팅
         dma_sbmsnReq.set("ofdocDvsCd", dma_docStatCdReq.get("ofdocDvsCd"));
         dma_sbmsnReq.set("rcptCrtfeAplyCnt", cntJupPdf); // (as-is)jupSinCnt

         if (elctnSgntValMulti) {
             com.executeAjax({
                 passGlobalErrorHandler: true,
                 action     :   "/psp/pspACom/excuteSbmsnOfdoc.on", //ECF320_Gi02Cmd
                 requestData: JSON.stringify({
                     dma_sbmsnReq: dma_sbmsnReq.getJSON(),
                 }),
                 mode       :   "synchronous",
                 mediatype  :   gcm.DEFAULT_OPTIONS_MEDIATYPE,
                 method     :   "POST",
                 success    :   function(_data) {
                     let result = _data.responseJSON.data.scResult;
                     jchulNoList += result.elpEcdocSbmsnNo + ",";

                     // 다건일 때 제증명신청이 하나라도 있을 경우 카운트
                     if("Y" == result.crtfcsAplyYn){ //파라미터명 확인
                         dagunJupCnt = dagunJupCnt + 1;
                     }

                 },
                 error      :   function(e) {
                     jchulNoList += multiElpEcdocNo + ",";
                 }
             });
         }
     };

     /**
      * 12. 다건 제출완료 화면으로 이동
      *
      * @see ECF320_G.fnJchul_Success_dagun
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.08.08.   손수영       [NELS]최초 생성
      * ============= ============ ==========================
      */
     let fnMoveSbmsnSuccessPageMulti = function () {
        // 다건제출 결과화면을 호출
         scwin.url = "PSPA10M02"; // 다건제출결과확인
         let pageParam = new Object();
         pageParam.jchulNoList = jchulNoList;

         // 다건일 때 제증명신청이 하나라도 있을 경우 파라미터 셋팅
         if(dagunJupCnt > 0){
             pageParam.jjmSinYn = "Y";
         }

         //임시주석처리, 임시로직 삭제 후 주석해제 필요
         psp.loadPage(scwin.url, pageParam);
     };


     fnChkPayInfTestId(); // 0번함수부터 실행
//     fnSelectDocStatCd(); // 1번함수부터 실행

 };


 /**
  * 사건기본정보여부 체크
  *
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.07.19.  김성용        [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.validCsBas = function(dmaMap){
    //사건기본정보여부가 Y이면 전자문서번호가 있어야 저장가능하게 로직 구현
    if(dmaMap.get("csBasInfYn") == "Y"){
        if(scutilo.isEmpty(dmaMap.get("elpEcdocNo"))){
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0547), function(){
                //사건기본정보 포커스
                $p.top().pfwork.scope.wfm_csBas.getWindow().btn_save.focus();

            }); //사건기본정보를 입력후 진행해주시기 바랍니다.
            return true;
        }
    }
    return false;
 };


 /**
  * 문서 작성권한이 있는지 체크
  *
  * @see ECF378Tabinc.js - fnAuthJchul
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.07.23.  황은관        [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.fnAuthSbmsn = function() {
    if( psp.hasAtho("10")){
        return true;
    } else {
        scutilo.showMsg(scglblo.MSG.WARN,scutilo.getMsg(pspmsg.PSP.W_0653), function(){  // 문서 작성 권한이 없습니다.
            psp.go_url(); // 메인홈으로 이동
        });
        return false;
    }
 };

 /**
  * 작성문서PDF파일 변환/병합처리.
  *
  * @see ECF310t9_1.cfMergePdf
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.09.12.  손수영         [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.fnMergePdf = function(elpEcdocNo, atchDocmtKndCd, objMergeDsangList, mergeFileNm, saveFileNm) {
     psp.createDlt([
         {"dataType" : "text","id" : "jobKind",           "name" : "작업구분"},
         {"dataType" : "text","id" : "fileEdmsDocId",     "name" : "파일EDMS문서ID"},
         {"dataType" : "text","id" : "marginTop",         "name" : "상단여백"},
         {"dataType" : "text","id" : "marginBottom",      "name" : "하단여백"},
         {"dataType" : "text","id" : "marginLeft",        "name" : "왼쪽여백"},
         {"dataType" : "text","id" : "marginRight",       "name" : "오른쪽여백"},
         {"dataType" : "text","id" : "pdfMrgFileNm",      "name" : "PDF병합파일명"},
         {"dataType" : "text","id" : "userId",            "name" : "작성요청자ID"}],
         "dlt_mergePdfFiles");

     psp.createDma([
         {"dataType" : "text","id" : "fileEdmsDocId",     "name" : "파일EDMS문서ID"},
         {"dataType" : "text","id" : "fileNm",            "name" : "파일명"},
         {"dataType" : "text","id" : "fileSz",            "name" : "파일크기"},
         {"dataType" : "text","id" : "fileUnqNo",         "name" : "파일유일번호"},
         {"dataType" : "text","id" : "fileHashVal",       "name" : "파일해쉬값"},
         {"dataType" : "text","id" : "docPageCnt",        "name" : "문서장수"}],
         "dma_mergePdfFilesRes");

     psp.createDma([
         {"dataType" : "text","id" : "elpEcdocNo",        "name" : "소송포털전자문서번호"},
         {"dataType" : "text","id" : "atflEdmsDocId",     "name" : "파일EDMS문서ID"},
         {"dataType" : "text","id" : "atflHshVal",        "name" : "파일해쉬값"},
         {"dataType" : "text","id" : "atflNm",            "name" : "파일명"},
         {"dataType" : "text","id" : "atflSz",            "name" : "파일크기"},
         {"dataType" : "text","id" : "docPageCnt",        "name" : "문서장수"},
         {"dataType" : "text","id" : "atflConvTrgtYn",    "name" : "첨부파일변환대상여부"},
         {"dataType" : "text","id" : "objMergeDsangList", "name" : "PDF병합대상파일정보"},
         {"dataType" : "text","id" : "atchDocmtKndCd",    "name" : "첨부서류종류코드"}],
         "dma_mergePdfInf");

     /**
      * edocId 목록으로 최종 작성문서PDF파일 변환/병합처리.
      *
      * @see ECF310t9_1.cfMergePdf
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.09.12.  손수영         [NELS]최초 생성
      * ============= ============ ==========================
      */
      let fnMergePdfFiles = function () {
          var margins = psp.C.MARGIN.split(",");
          var tmpArr = [];
          for (var idx = 0, len = objMergeDsangList.length; idx < len; idx++) {
            var tmpData = {
              "jobKind": "PSP",                      // EDMS등록 시스템코드
              "fileEdmsDocId": objMergeDsangList[idx].fileEdmsDocId,       // 첨부파일EDMSID
              "pdfMrgFileNm": mergeFileNm,
              "marginTop": margins[1],
              "marginBottom": margins[3],
              "marginLeft": margins[0],
              "marginRight": margins[2],
              "userId": "" + psp.session()
            }
            tmpArr.push(tmpData);
          }
          dlt_mergePdfFiles.setJSON(tmpArr);

          com.executeSubmission(
                  psp.createSbm({
                      "id"                 : "sbm_mergePdfFiles",
                      "ref"                : "data:json, {'id':'dlt_mergePdfFiles','key':'dlt_mergePdfFiles'}",     // 요청보낼 데이터
                      "target"             : "data:json, {'id':'dma_mergePdfFilesRes','key':'data.dma_mergePdfFilesRes'}",         // 응답받을 데이터
                      "action"             : "/smko/smkofile/mergePdfFiles.on",
                      "mediatype"          : "application/json",
                      "mode"               : "asynchronous",
                      "method"             : "post",
                      "processMsg"         : "PDF파일을 변환 및 병합하는 중입니다.", // 메시지문자열
                      "submitDoneHandler"  : fnMergePdfFilesDone,
                      "submitErrorHandler" : fnMergePdfFilesErr
                  }));
      }

      /**
       * fnMergePdfFile 성공 후 처리 이벤트
       *
       * @see cfMergePdf_Success
       * ============= ============ ==========================
       *  Date          Author       Description
       * ============= ============ ==========================
       *  2023.09.12.  손수영         [NELS]최초 생성
       * ============= ============ ==========================
       */
      let fnMergePdfFilesDone = function () {
          if (scutilo.isEmpty(dma_mergePdfFilesRes.get("fileEdmsDocId")) || "undefined" == dma_mergePdfFilesRes.get("fileEdmsDocId")) {
                scutilo.showMsg(scglblo.MSG.INFO, "전자문서번호가 올바르지 않습니다.");
                return;
              }

              //병합결과 저장
              fnSaveMergePdf();
      }

      /**
       * fnMergePdfFile 실패 시 처리 이벤트
       *
       * @see cfMergePdf_Error
       * ============= ============ ==========================
       *  Date          Author       Description
       * ============= ============ ==========================
       *  2023.09.12.  손수영         [NELS]최초 생성
       * ============= ============ ==========================
       */
      let fnMergePdfFilesErr = function () {
          scutilo.showMsg(scglblo.MSG.ERROR, "파일병합 중 통신오류가 발생하였습니다.");
      };

      /**
       * 최종 작성문서PDF파일 DB저장.
       *
       * @see cfSaveMergePdf
       * ============= ============ ==========================
       *  Date          Author       Description
       * ============= ============ ==========================
       *  2023.09.12.  손수영         [NELS]최초 생성
       * ============= ============ ==========================
       */
      let fnSaveMergePdf = function () {
          dma_mergePdfInf.set("elpEcdocNo", elpEcdocNo);
          if (dma_mergePdfFilesRes.get("fileEdmsDocId") != "undefined") {
            dma_mergePdfInf.set("atflEdmsDocId", dma_mergePdfFilesRes.get("fileEdmsDocId"));
            dma_mergePdfInf.set("atflHshVal", dma_mergePdfFilesRes.get("fileHashVal"));
            dma_mergePdfInf.set("atflNm", saveFileNm);
            dma_mergePdfInf.set("atflSz", dma_mergePdfFilesRes.get("fileSz"));
            dma_mergePdfInf.set("docPageCnt", dma_mergePdfFilesRes.get("docPageCnt"));

            dma_mergePdfInf.set("atflConvTrgtYn", "N");
            dma_mergePdfInf.set("atchDocmtKndCd", atchDocmtKndCd);
          }

          //병합 대상 파일 목록 요청 파라미터에 추가
          var fileArr = [];
          if (objMergeDsangList != null || objMergeDsangList != undefined) {
            for (var i = 0; i < objMergeDsangList.length; i++) {
              var fileData = {
                "dfileUploadName": objMergeDsangList[i].fileUploadName,
                "dedocId": objMergeDsangList[i].fileEdmsDocId
              }
              fileArr.push(fileData);
            }
          }
          dma_mergePdfInf.set("objMergeDsangList", JSON.parse(JSON.stringify(fileArr)));

          com.executeSubmission(
                  psp.createSbm({
                      "id"                 : "sbm_saveMgrPdf",
                      "ref"                : "data:json, {'id':'dma_mergePdfInf','key':'dma_mergePdfInf'}",     // 요청보낼 데이터
                      "action"             : "/psp/pspA0z/insertMgrPdf.on",
                      "mediatype"          : "application/json",
                      "mode"               : "asynchronous",
                      "method"             : "post",
                      "processMsg"         : "PDF파일을 저장하는 중입니다.", // 메시지문자열
                      "submitDoneHandler"  : scwin.fnMergePdfDone, //각 호출화면에 정의; 결과: JSON.parse(e.responseText).data.result
                      "submitErrorHandler" : fnSaveMgrPdfErr
                  }));

      }

      /**
       * fnSaveMergePdf 실패 시 처리 이벤트
       *
       * @see
       * ============= ============ ==========================
       *  Date          Author       Description
       * ============= ============ ==========================
       *  2023.09.12.  손수영         [NELS]최초 생성
       * ============= ============ ==========================
       */
      let fnSaveMgrPdfErr = function () {
          scwin.jupSinCreIndex = -1;
          scutilo.showMsg(scglblo.MSG.ERROR, "파일저장을 실패하였습니다.");
          return false;
      };

      //함수 호출
      fnMergePdfFiles();

 };

 /**
  * 나홀로에서 작성완료 클릭 시 서류내용을 PDF로 변환하여 제공한다.
  *
  * param.put("systmCd", "LBA");               // 시스템코드
  * param.put("jdcpcOfcwkTaskTypCd", "CV");    // 재판사무업무유형코드
  * param.put("elctnLwstTaskTypCd", "PCV");    // 전자소송업무유형코드
  * param.put("elpEcdocNo", "1111" );          // 전자문서번호
  * param.put("ofdocDvsCd", "701");            // 문건구분코드
  * param.put("ecdocWrtrDvsCd", "BT");         // 전자문서작성자구분코드
  * param.put("cortCd", "000210");             // 법원코드
  * param.put("elpEcdocLclCd", "");            // 문서대분류코드
  * param.put("elpEcdocMclCd", "");            // 문서중분류코드
  * param.put("ofdocClCd", "");                // 문건분류코드
  * param.put("elpEcdocLstSeq", "");           // 문서목록순번
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.19.   우근석       [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.aloneMakeHtmlToSave = function(dma_docmt, scopeId, fnErr) {

     var fnErr = function(e) {
         if(e != undefined
                 && e.responseBody != undefined
                 && JSON.parse(e.responseBody) != undefined
                 && JSON.parse(e.responseBody).errors != undefined
                 && JSON.parse(e.responseBody).errors.errorMessage != undefined
                 && JSON.parse(e.responseBody).errors.errorMessage != "") {
             scutilo.showMsg(scglblo.MSG.ERROR, JSON.parse(e.responseBody).errors.errorMessage); //처리중오류가 발생하였습니다.
         }
         else {
             scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "작성확인")); //처리중오류가 발생하였습니다.
         }
     }
     /**
      * 1. 나홀로 작성완료및 HTML파일을 생성한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.11.20.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     var fnSaveWrtInf = function() {
         com.executeAjax({
             action      : "/psp/pspGCom/saveWrtInf.on",
             requestData : JSON.stringify({"dma_wrtInf": dma_docmt.getJSON()}),
             mode        : "asynchronous",
             mediatype   : gcm.DEFAULT_OPTIONS_MEDIATYPE,
             method      : "POST",
             success    : function(e) {
                 var list  = e.responseJSON.data.result;
                 if(scutilo.isNotEmpty(list)) {
                     fnMgrPdfFiles(list);
                 }
                 else {
                     fnErr(e);
                 }
             },
             error      : fnErr,
         });
     }
     /**
      * 2. HTML로 변환된 파일을 PDF로 변환한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.11.20.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     var fnMgrPdfFiles = function (list) {

         var fileNm = dma_docmt.get("docNm" );
         fileNm = fileNm.replace(/\s/g, "_");               // 공백을 허용하지 않음
         var reqPdfs = [];
         for(let idx = 0, len = list.length; idx < len; idx++ ) {
             var reqObj = list[idx];
             reqPdfs.push({
                 "jobKind"       : "PSP",                      // EDMS등록 시스템코드
                 "fileEdmsDocId" : reqObj.fileEdmsDocId,       // 첨부파일EDMSID
                 "pdfMrgFileNm"  : fileNm + ".pdf",
                 "marginTop"     : "35",
                 "marginBottom"  : "30",
                 "marginLeft"    : "20",
                 "marginRight"   : "20",
                 "userId"        : "" + psp.session()
             });
         }

         // 기존로직이 ajax로 구현되어 있어 그 로직을 이용하는것으로 수정
         com.executeAjax({
             action      : "/smko/smkofile/mergePdfFiles.on",
             requestData : JSON.stringify({"dlt_mergePdfFiles": reqPdfs}),
             mode        : "asynchronous",
             mediatype   : gcm.DEFAULT_OPTIONS_MEDIATYPE,
             method      : "POST",
             success     : function(e) {
                 var pdfObj  = e.responseJSON.data.dma_mergePdfFilesRes;
                 fnSaveMgrFileInf(pdfObj);
             },
             error       : fnErr
         });
     }
     /**
      * 3.PDF로 변환된 파일의 정보를 등록한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.11.20.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     var fnSaveMgrFileInf = function (resObj) {
         var param = {
             "elpEcdocNo"     : dma_docmt.get("elpEcdocNo"),
             "docNm"          : dma_docmt.get("docNm"),
             "ofdocDvsCd"     : dma_docmt.get("ofdocDvsCd"),
             "atflEdmsDocId"  : resObj.fileEdmsDocId,       //  파일EDMS문서ID
             "atflHshVal"     : resObj.fileHashVal,         //  파일해쉬값
             "atflNm"         : resObj.fileNm,              //  파일명
             "atflSz"         : resObj.fileSz,              //  파일크기
             "docPageCnt"     : resObj.docPageCnt,          //  문서장수
             "atflConvTrgtYn" : "N"                         //  첨부파일변환대상여부
         };
         // 기존로직이 ajax로 구현되어 있어 그 로직을 이용하는것으로 수정
         com.executeAjax({
             action     :   "/psp/pspACom/insertMgrPdf.on",
             requestData:   JSON.stringify(param),
             mode       :   "asynchronous",
             mediatype  :   gcm.DEFAULT_OPTIONS_MEDIATYPE,
             method     :   "POST",
             success    :   function(_data) {
                 fnGoPage();
             },
             error       :  fnErr
         });
     }
     /**
      * 4.작성완료 작업 후 후처리작업을 진행한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.11.20.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     var fnGoPage = function() {
         com.executeAjax({
             action      : "/psp/pspACom/updateDocStatCd.on",
             requestData : JSON.stringify(dma_docmt.getJSON()),
             mode        : "asynchronous",
             mediatype   : gcm.DEFAULT_OPTIONS_MEDIATYPE,
             method      : "POST",
             success     : function(_data) {
                 psp.loadPage("PSPA0WM01", dma_docmt.getJSON()); //최종문서 확인
             },
             error       : fnErr
         });
     }
     fnSaveWrtInf();
 };


 /**
  * 나홀로에서 작성완료 클릭 시 서류내용을 HTML로 변환하여 미리보기를 진행한다.
  *
  * param.put("systmCd", "LBA");               // 시스템코드
  * param.put("jdcpcOfcwkTaskTypCd", "CV");    // 재판사무업무유형코드
  * param.put("elctnLwstTaskTypCd", "PCV");    // 전자소송업무유형코드
  * param.put("elpEcdocNo", "1111" );          // 전자문서번호
  * param.put("ofdocDvsCd", "701");            // 문건구분코드
  * param.put("ecdocWrtrDvsCd", "BT");         // 전자문서작성자구분코드
  * param.put("cortCd", "000210");             // 법원코드
  * param.put("elpEcdocLclCd", "");            // 문서대분류코드
  * param.put("elpEcdocMclCd", "");            // 문서중분류코드
  * param.put("ofdocClCd", "");                // 문건분류코드
  * param.put("elpEcdocLstSeq", "");           // 문서목록순번
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.19.   우근석       [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.aloneMakeHtmlToPreview = function(dma_docmt, scopeId, fnErr) {

     var fnErr = function() {
         scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "작성확인"));
     }
     /**
      * 1. 나홀로 작성완료및 HTML파일을 생성한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.11.20.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     var fnPreView = function() {
         var popupId = "PSPG0AP01";
         var pupupNm = "미리보기";
         var paramInfo = $.extend({"popupId": popupId, "pupupNm": pupupNm}, {
             "param"    : dma_docmt.getJSON(),
             "url"      : "/psp/pspGCom/preview.on"
         }); //팝업으로 전달할 파라미터
         psp.openBrowserPopup(popupId, pupupNm, paramInfo, 800, 700, null, false);
//         com.executeAjax({
//             action      : "/psp/pspGCom/preview.on",
//             requestData : JSON.stringify(dma_docmt.getJSON()),
//             mode        : "synchronous",
//             mediatype   : gcm.DEFAULT_OPTIONS_MEDIATYPE,
//             method      : "POST",
//             success    : function(e) {
//                 var list  = e.responseJSON.data.result;
//                 if(scutilo.isNotEmpty(list)) {
//                     var popupId = "PSPG0AP01";
//                     var pupupNm = "미리보기";
//                     var paramInfo = $.extend({"popupId": popupId, "pupupNm": pupupNm}, dma_docmt.getJSON()); //팝업으로 전달할 파라미터
//                     psp.openBrowserPopup(popupId, pupupNm, paramInfo, 800, 700, null, false);
//                 }
//                 else {
//                     fnErr(e);
//                 }
//             },
//             error      : fnErr,
//         });
     }
     fnPreView();
 };



 /**
  * 첨부파일에서 위임장
  *
  * param.put("systmCd", "LBA");               // 시스템코드
  * param.put("jdcpcOfcwkTaskTypCd", "CV");    // 재판사무업무유형코드
  * param.put("elctnLwstTaskTypCd", "PCV");    // 전자소송업무유형코드
  * param.put("elpEcdocNo", "1111" );          // 전자문서번호
  * param.put("ofdocDvsCd", "701");            // 문건구분코드
  * param.put("ecdocWrtrDvsCd", "BT");         // 전자문서작성자구분코드
  * param.put("cortCd", "000210");             // 법원코드
  * param.put("elpEcdocLclCd", "");            // 문서대분류코드
  * param.put("elpEcdocMclCd", "");            // 문서중분류코드
  * param.put("ofdocClCd", "");                // 문건분류코드
  * param.put("elpEcdocLstSeq", "");           // 문서목록순번
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.19.   우근석       [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.atflMakeHtmlToPreview= function(dma_docmt, title, scopeId, fnErr) {

     var fnErr = function() {
         scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "작성"));
     }
     /**
      * 1. 나홀로 작성완료및 HTML파일을 생성한다.
      *
      * ============= ============ ==========================
      *  Date          Author       Description
      * ============= ============ ==========================
      *  2023.11.20.   우근석       [NELS]최초 생성
      * ============= ============ ==========================
      */
     var fnMakeAtflHtml = function() {
         var popupId = "PSPG0AP01";
         var pupupNm = "미리보기";
         var paramInfo = $.extend({"popupId": popupId, "pupupNm": pupupNm}, {
             "param"    : dma_docmt.getJSON(),
             "url"      : "/psp/pspA0m/makeAtflHtml.on"
         }); //팝업으로 전달할 파라미터
         psp.openBrowserPopup(popupId, pupupNm, paramInfo, 800, 700, null, false);
//         com.executeAjax({
//             action      : "/psp/pspA0m/makeAtflHtml.on",
//             requestData : JSON.stringify(dma_docmt.getJSON()),
//             mode        : "synchronous",
//             mediatype   : gcm.DEFAULT_OPTIONS_MEDIATYPE,
//             method      : "POST",
//             success    : function(e) {
//                 var list  = e.responseJSON.data.result;
//                 if(scutilo.isNotEmpty(list)) {
//                     var popupId = "PSPG0AP01";
//                     var pupupNm = "미리보기";
//                     var paramInfo = $.extend({"popupId": popupId, "pupupNm": pupupNm}, {"data" : list}); //팝업으로 전달할 파라미터
//                     psp.openBrowserPopup(popupId, pupupNm, paramInfo, 800, 700, null, false);
//                 }
//                 else {
//                     fnErr(e);
//                 }
//             },
//             error      : fnErr,
//         });
     }
     fnMakeAtflHtml();
 };
 /**
  * 서류공통 작성완료 밸리데이션
  * 일반함수/비동기함수 구분
  * @since  2023-11
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.23.   김성용       [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.dmfn_cmpValidate = async function(arrValidateFunc, msg2){
    msg2 = scutilo.isEmpty(msg2) ? "호출하려는 검증 함수는" : msg2;

    for (const {validateFunc, msg} of arrValidateFunc) {
        if (null === validateFunc || undefined === validateFunc) {
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_1026, msg, msg2), function () { }); //undefined 이거나 null 입니다
            return false;
        }

        const funcToString = Object.prototype.toString.call(validateFunc);
        switch (funcToString) {
            case "[object Function]" : //일반 함수
                if (!validateFunc()) { return false; }
                break;

            case "[object AsyncFunction]" : // 비동기 함수(async function)
                const result = await validateFunc();
                if (!result) { return false; }
                break;

            default:
                scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_1027, msg, msg2), function () { }); //함수가 아닙니다
                return false;
        };
    }

    return true;
 };


 /**
  * 서류공통 도움말 생성 함수
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.27.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.createHelpCtt = async function(wfmObj){
//     console.log(`Help Content createHelpCtt ========================> ${wfmObj.id}`);
     var helpTitlArr = wfmObj.getWindow().scwin.helpTitlArr;
     var helpIdArr = wfmObj.getWindow().scwin.helpIdArr;
     var helpCttArr = wfmObj.getWindow().scwin.helpCttArr;
     var grpTitl = wfmObj.getWindow().scwin.grpTitl;

     if(scutilo.isEmpty(helpTitlArr)) {
         helpTitlArr = new Array();
     }
     var grpHelp = $p.getComponentById("grp_help");

     var s = document.getElementsByClassName("stxt_box").length;

     for (var k = s; k < s + helpTitlArr.length; k++) {
         var id = helpIdArr[k-s];

         var grpHelpCttId = "grp_" + id;
         var helpTitlId = "titl_" + id;
         var helpCttId = "ctt_" + id;
         if (scutilo.isEmpty(document.getElementById($p.getFrameId() + "_" + grpHelpCttId))) {
             if(k==s){
                 $p.dynamicCreate("grpTitl_"+grpTitl, "textbox", { className: "help_cls tit", label: grpTitl, style: "display: none" }, grpHelp);
             }
             $p.dynamicCreate(grpHelpCttId, "group", { className: "stxt_box" }, grpHelp);
             var grpHelpCtt = $p.getComponentById(grpHelpCttId);

             $p.dynamicCreate(id, "group", { className: "help_cls", style: "display: none" }, grpHelpCtt);

             var grpHelpCttDtl = $p.getComponentById(id);
             $p.dynamicCreate(helpTitlId, "span", { className: "info_tit", label: helpTitlArr[k-s] }, grpHelpCttDtl);
             for (var j = 0; j < helpCttArr[k-s].length; j++) {
                 $p.dynamicCreate(helpCttId + "_" + j, "span", { className: "stxt al stxt_list", escape: "false", label: helpCttArr[k-s][j] }, grpHelpCttDtl);
             }
         }
    }
     // await pspdoc.scrollFloating();
 };

 /**
  * 서류공통 도움말 생성 함수(tab)
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.27.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.createHelpCttForTab = async function(wfmObj){

//     var helpTitlArr = wfmObj.getWindow().scwin.helpTitlArr;
//     var helpIdArr = wfmObj.getWindow().scwin.helpIdArr;
//     var helpCttArr = wfmObj.getWindow().scwin.helpCttArr;
//     var grpTitl = wfmObj.getWindow().scwin.grpTitl;
//
//     var s = document.getElementsByClassName("stxt_box").length;
//     for (var k = s; k < s + helpTitlArr.length; k++) {
//         var id = helpIdArr[k-s];
//
//         var grpHelpCttId = "grp_" + id;
//         var helpTitlId = "titl_" + id;
//         var helpCttId = "ctt_" + id;
//         if (scutilo.isEmpty(document.getElementById($p.getFrameId() + "_" + grpHelpCttId))) {
//             var grpHelp = $p.getComponentById($p.getFrameId() + "_grp_help");
//
//             if(k==s){
//                 $p.dynamicCreate("grpTitl_"+grpTitl, "textbox", { className: "help_cls tit", label: grpTitl, style: "display: none" }, grpHelp);
//             }
//             $p.dynamicCreate(grpHelpCttId, "group", { className: "stxt_box" }, grpHelp);
//             var grpHelpCtt = $p.getComponentById(grpHelpCttId);
//
//             $p.dynamicCreate(id, "group", { className: "help_cls", style: "display: none" }, grpHelpCtt);
//
//             var grpHelpCttDtl = $p.getComponentById(id);
//             $p.dynamicCreate(helpTitlId, "span", { className: "info_tit", label: helpTitlArr[k-s] }, grpHelpCttDtl);
//             for (var j = 0; j < helpCttArr[k-s].length; j++) {
//                 $p.dynamicCreate(helpCttId + "_" + j, "span", { className: "stxt al stxt_list", escape: "false", label: helpCttArr[k-s][j] }, grpHelpCttDtl);
//             }
//         }
//    }
//     await pspdoc.scrollFloating();
     _debug(`createHelpCttForTab => createHelpCtt 통합되어 wrapping하는 형태로 구성`);
     pspdoc.createHelpCtt(wfmObj);

 };

 /**
  * 서류공통 도움말 초기화 및 생성 함수(tab)
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.01.04.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
pspdoc.createHelpCttForTabReset = function(param) {
    //탭변경 시 도움말이 열려있으면 닫기
//     if ($(".container").hasClass("open_infos")) {
//        $(".container").removeClass("open_infos");
//    }
//
//     //탭에 해당하는 도움말 이외에는 모두 삭제 처리
//      var grp_help = $p.getComponentById("mf_pfwork_grp_help");
//     if(grp_help != null){
//         grp_help.remove();
//     }
//
//     $p.dynamicCreate("grp_help", "group", { className: "" }, $p.getComponentById("grp_help_all"));
    _debug(`이제는 사용하지 않지만 기존에 호출하는 영역이 있어 더미로 남겨놈`);
 }

 /**
  * 서류공통 도움말 영역 생성 함수(tab) -> 웹스퀘어 scope때문에 추후 문제가 발생 할 수 있어 공통화 하지 않고 M00영역에서 도움말 생성하도록 함.
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.01.04.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.createHelpTerrForTab = function(param) {
  //탭변경 시 도움말이 열려있으면 닫기
   if ($(".container").hasClass("open_infos")) {
      $(".container").removeClass("open_infos");
   }

  //현재 탭에 해당하지 않는 도움말은 모두 삭제 처리
  var grp_help = document.getElementsByClassName("help_tab_cls");
  if(grp_help.length > 0){
      for(var i = 0; i < grp_help.length; i++){
          if((grp_help[i].id).indexOf(mf_pfwork_tac_mainDoc.getSelectedTabIndex().toString()) > -1) {
              continue;
          } else {
              grp_help[i].remove();
          }
      }
  }

  //도움말 영역 생성
  var grp_help_all = $p.getComponentById("mf_pfwork_grp_help_all");
  $p.dynamicCreate("grp_help", "group", { className: "help_tab_cls" }, grp_help_all);
  param.forEach(el => pspdoc.createHelpCttForTab(el));
 };

 /**
  * 서류공통 도움말 클릭 이벤트
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.27.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.helpClick = function(id, obj) {
    let isStdWeb = !psp.env.isMobileSize(); //도움말은 화면사이즈로만 판단해야함
    let wsFrmId  = $p.getFrameId(); //== "mf_pfwork_wfm_csBas"

    //(노트) 이 함수가 호출되는 스코프가 메인에 포함된 ooFnn 으로, parent 스코프를 호출
    let prnt_bfHelpId  = $p.getParentWindow().pspdoc.constants["bfHelpId"];//$p.getParentWindow().scwin.bfHelpId;
    let prnt_allOpenYn = $p.getParentWindow().pspdoc.constants["allOpenYn"];//$p.getParentWindow().scwin.allOpenYn;
    let obj_btnShowAll = $p.getParentWindow().btn_showAll;

    let grpTitl = "";
    let titl    = "";
    let ctt     = "";
    let popName = "도움말";

    let helpCtt = document.getElementsByClassName("help_cls");
    let objId   = "#"+id.replace(id.split("_")[2]+"_"+id.split("_")[3]+"_","");
//    console.log(`helpClick===============> ${objId}`);
    // 현재 도움말id조회
    for (var i = 0; i < helpCtt.length; i++) {
        let sHelpCttId      = helpCtt[i].id.replace("mf_pfwork_", "");
        let objHelpCttId    = obj.currentTarget.id.replace("mf_pfwork_", "");
        if ( objHelpCttId.endsWith(sHelpCttId) ) {
            objId = "#mf_pfwork_"+sHelpCttId;
        }
    }

    var contents = [];
    if($(objId)[0] != undefined && $(objId)[0].children[0] != undefined) {

        let grpTitls = $(objId).parent().prevAll(".tit");
        if(grpTitls != undefined && grpTitls.length > 0) {
            grpTitl = grpTitls[0].innerHTML;
        }
//        titl = $(objId)[0].children[0].getInnerHTML();
        titl = $(objId)[0].children[0].innerHTML;
        for(var i = 1; i < $(objId)[0].childNodes.length; i++){
            var msg = `${$(objId)[0].children[i].innerHTML}`;
            contents.push(msg);
        }
        if(scutilo.isNotEmpty(grpTitl)) {
            popName = `${grpTitl} - ${titl}`;
        }
        else {
            popName = `${titl}`;
        }
        popName = `도움말`;
    }
    else {
        popName = "도움말 오류";
        contents.push(`도움말 구성이 잘못되어 있습니다.`);
    }

    var popId = `SCHelpBox${(Math.random() * 16).toString().replace(".","")}`;
    com.win.openPopup("/psp/cm/scui/SCHelpBox.xml", {
        id: popId,
        popupName: popName,
        width:  600,
        height: 400,
        className : "messagebox"
    }, {
//        "message"       : psputils.unclearXss(ctt),
        "contents"      : contents,
        "id"            : popId,
        "callbackFn"    : function() {
            if(scutilo.isNotEmpty(id)) {
                $(`#${id}`).focus();
            }
        }
    });
}

 /**
  * 서류공통 도움말 클릭 이벤트(tab)
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.27.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
 pspdoc.helpClickForTab = function(id, obj) {
     pspdoc.helpClick(id, obj);

//    let isStdWeb = !psp.env.isMobileSize();
//    let wsFrmId  = $p.getFrameId(); //== "mf_pfwork_wfm_csBas"
//
//    //(노트) 이 함수가 호출되는 스코프가 메인에 포함된 ooFnn 으로, parent 스코프를 호출
//    let prnt_bfHelpId  = $p.getParentWindow().$p.getParentWindow().pspdoc.constants["bfHelpId"];
//    let prnt_allOpenYn = $p.getParentWindow().$p.getParentWindow().pspdoc.constants["allOpenYn"];
//    let obj_btnShowAll = $p.getParentWindow().$p.getParentWindow().btn_showAll;


//  if (true==isStdWeb) {
//      if ($("#"+id).css("display") == "inline-block" && prnt_bfHelpId == id) {
//          if ($(".container").hasClass("open_infos") && prnt_allOpenYn == "N") {
//              $(".container").removeClass("open_infos");
//              return;
//          }
//      }
//
//      if (!$(".container").hasClass("open_infos")) {
//          $(".container").addClass("open_infos");
//      }
//
//      if (null!=obj_btnShowAll) {
//          obj_btnShowAll.show("");
//      }
//
//      var helpCtt = document.getElementsByClassName("help_cls");
//      for (var i = 0; i < helpCtt.length; i++) {
//          helpCtt[i].style.display = 'none';
//          let sHelpCttId = helpCtt[i].id.replace("mf_pfwork_", "");
//          let objHelpCttId = obj.currentTarget.id.replace($p.getFrameId() + "_", "");
//          if ( sHelpCttId.endsWith(objHelpCttId) ) {
//              helpCtt[i].style.display = 'block'; //지정한 '도웅말' 표시
//          }
//      }
//
//      $p.getParentWindow().$p.getParentWindow().pspdoc.constants["bfHelpId"]  = id;  // scwin.bfHelpId = id;
//      $p.getParentWindow().$p.getParentWindow().pspdoc.constants["allOpenYn"] = "N"; // scwin.allOpenYn = "N";
//
//      $(".dcmn_help").addClass('maxsize');
//      if(pspdoc.isHeaderVisible()) $(".dcmn_help").removeClass('maxsize');
//  }
//  else { //모바일이면 팝업으로 동작
//        var titl = "";
//        var ctt  = "";
//        var objId = "#"+id.replace(id.split("_")[2]+"_"+id.split("_")[3]+"_"+id.split("_")[4]+"_"+id.split("_")[5]+"_","");
//        titl = $(objId)[0].children[0].getInnerHTML();
//        for(var i = 1; i < $(objId)[0].childNodes.length; i++){
//            ctt += "- " + $(objId)[0].children[i].getInnerHTML();
//            ctt += "\n";
//        }
//
//        //scutilo.showMsg(titl, ctt);
//        // 도움말 ! 원래위치로 이동
////      var savedScrollPostion = obj.pageY - obj.clientY;
////      var restoreScrollPostion = function(){
////          window.scrollTo({left:0,top:savedScrollPostion,behavior:"smooth"});
////      }
//
//        scutilo.showMsg(titl, psputils.unclearXss(ctt));
//  }
}

 /**
  * 서류공통 도움말 열기 이벤트
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.27.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
// pspdoc.helpOpen = function (){
//     let isStdWeb = !psp.env.isMobileSize();
//     //모바일이 아니면
//     if(true==isStdWeb){
//         if (!$(".container").hasClass("open_infos")) {
//             $(".container").addClass("open_infos");
//             pspdoc.constants["allOpenYn"] = "Y";
//         } else {
//             $(".container").removeClass("open_infos");
//             pspdoc.constants["allOpenYn"] = "N";
//             return;
//         }
//
//         pspdoc.showAll();
//         btn_showAll.hide();
//     }
//
// }

 /**
  * 서류공통 도움말 열기 이벤트 (tab key 사용)
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2024.07.17.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
// pspdoc.helpByTab = function (helpId){
//     var id = helpId[0];
//     var nextTabId = helpId[1];
//
//     let isStdWeb = !psp.env.isMobileSize(); //도움말은 화면사이즈로만 판단해야함
//     let wsFrmId  = $p.getFrameId(); //== "mf_pfwork_wfm_csBas"
//
//     //(노트) 이 함수가 호출되는 스코프가 메인에 포함된 ooFnn 으로, parent 스코프를 호출
//     let prnt_bfHelpId  = pspdoc.constants["bfHelpId"];//$p.getParentWindow().scwin.bfHelpId;
//     let prnt_allOpenYn = pspdoc.constants["allOpenYn"];//$p.getParentWindow().scwin.allOpenYn;
//     let obj_btnShowAll = btn_showAll;
//
//     if (true==isStdWeb) {
//         if (!$(".container").hasClass("open_infos")) {
//             $(".container").addClass("open_infos");
//         }
//
//         if (null!=obj_btnShowAll) {
//             obj_btnShowAll.show("");
//         }
//
//         var helpCtt = document.getElementsByClassName("help_cls");
//         for (var i = 0; i < helpCtt.length; i++) {
//             helpCtt[i].style.display = 'none';
//             let sHelpCttId = helpCtt[i].id.replace("mf_pfwork_", "");
//             let objHelpCttId = id.replace("mf_pfwork_", "");
//             if ( objHelpCttId.endsWith(sHelpCttId) ) {
//                 helpCtt[i].style.display = 'block'; //지정한 '도웅말' 표시
//             }
//         }
//
//         pspdoc.constants["bfHelpId"]  = id;  // scwin.bfHelpId = id;
//         pspdoc.constants["allOpenYn"] = "N"; // scwin.allOpenYn = "N";
//
//         $(".dcmn_help").addClass('maxsize');
//         if(pspdoc.isHeaderVisible()) $(".dcmn_help").removeClass('maxsize');
//
//         btn_showAll.setNextTabID(nextTabId);
//         $p.getComponentById(id).setNextTabID(nextTabId);
//     }
//
// }


 /**
  * 서류공통 도움말 전체보기 이벤트
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2023.11.27.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
// pspdoc.showAll = function(){
//     pspdoc.constants["allOpenYn"] = "Y"; //전체보기 여부
//     let helpElement = $('.dcmn_help');
//
//        var helpCtt = document.getElementsByClassName("help_cls");
//        var displayCnt = 0;
//        for (var i = 0; i < helpCtt.length; i++) {
//            if (helpCtt[i].style.display != 'block') {
//                helpCtt[i].style.display = 'block';
//                displayCnt++;
//            }
//        }
//
//        if (displayCnt >= 1) {
//            btn_showAll.hide();
//            helpElement.removeClass('maxsize');
//            helpElement.removeClass('footersize');
//        } else {
//            btn_showAll.show('');
//        }
//
//        pspdoc.helpFloating();
// }

 /**
  * 서류공통 도움말 스크롤 이벤트
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2024.01.02.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
// pspdoc.scrollFloating = function(){
//    $(window).scroll(function () {
//        pspdoc.helpFloating();
//    });
// }

 /**
  * header visible check
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2024.01.02.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
// pspdoc.isHeaderVisible = function(){
//    let header2 = $(window).scrollTop();
//    return (header2 < 300);
// }

 /**
  * footer visible check
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2024.01.02.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
// pspdoc.isFooterVisible = function(){
//    let footer = $('.footer');
//    let footerTop = footer.offset().top;
//    let header3 = $(window).scrollTop() + $(window).height();
//    let windowHeight = $(window).height();
//    return (header3 < footerTop);
// }

 /**
  * 서류공통 도움말 플로팅 이벤트
  * ============= ============ ==========================
  *  Date          Author       Description
  * ============= ============ ==========================
  *  2024.01.02.   손수영        [NELS]최초 생성
  * ============= ============ ==========================
  */
// pspdoc.helpFloating = function(){
//     let headerVisible = pspdoc.isHeaderVisible();
//     let footerVisible = pspdoc.isFooterVisible();
//
//     if (!headerVisible && $(".container").hasClass("open_infos")) {
//        $(".dcmn_help").addClass('maxsize');
//     }
//     else if (headerVisible) {
//        $('.dcmn_help').removeClass('maxsize');
//     }
//
//     if (!footerVisible) {
//        $('.dcmn_help').addClass('footersize');
//     }
//     else {
//        $('.dcmn_help').removeClass('footersize');
//     }
// }
/**
 * 서류공통 도움말 생성 함수
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.01.24.   승형우       [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.createHelpCttAll = function(_main){
    if(scutilo.isEmpty(_main)) {
        _main = acd_mainDoc;
    }
    if(scutilo.isNotEmpty(_main)) {
        var wfms = WebSquare.util.getChildren(_main, {recursive : true, includePlugin : "wframe"});
        for(var i=0; i<wfms.length; i++) {
            pspdoc.createHelpCtt(wfms[i]);
        }
    }
};

/**
 * 소제기류 제출 유형 여부 확인
 *
 * 소제기류 제출 화면(PSPA0YM01 [asis: ECF3310t9])을 사용하는 서류 유형인지 확인한다.
 *
 * 수정 시 PspNdocSbmsnServiceImpl.java isSbmsnTypeOfLwstPrpnd도 반영 필요
 *
 *
 * (asis) ECF210_3.js isSjgDoc
 *
 * @param {Object} {ofdocDvsCd(문건구분코드), ecdocChrctrDvsCd(전자문서성격구분코드), eformYn(eform여부)}
 * @return {boolean} true 또는 false
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.03.22.   백인호        [NELS]최초 생성
 *  2025.04.09	  김부민		  [CELS]정식재판청구서 추가
 * ============= ============ ==========================
 */
pspdoc.isSbmsnTypeOfLwstPrpnd = function(param){
    // 필수 key 확인 // TODO 개발 기간 이후에는 alert -> _error로 변경
    const madatoryArr = ["ofdocDvsCd", "ecdocChrctrDvsCd", "eformYn"];
    madatoryArr.forEach(key => {
        if (param?.[key] == null || param?.[key] == "") {
            alert("pspdoc.isSbmsnTypeOfLwstPrpnd - 호출 param에 다음 key가 존재하지 않습니다: " + key);
        }
    });
    const {ofdocDvsCd, ecdocChrctrDvsCd, eformYn} = param;
    _debug("pspdoc.isSbmsnTypeOfLwstPrpnd - param", "ofdocDvsCd:", ofdocDvsCd, "ecdocChrctrDvsCd:", ecdocChrctrDvsCd, "eformYn:", eformYn);

    // 예외1 - eform이 아닐 경우 예외로 무조건 문건류 제출로 판단 (asis에서 파일첨부방식(ECF320_1.jsp)일 경우에는 문건류 제출 화면(ECF320_G)을 호출하기 때문)
    const isEform = eformYn == "Y" ? true : false;
    if (!isEform) {
        return false;
    }

    // 예외2 - 다음 문건구분은 예외로 무조건 소제기류로 취급 (asis에서 다음 문건구분에 대해서는 소제기 유형이 아니더라도 소제기류(ECF3310t9) 제출 화면을 호출하기 때문)
    const ofdocDvsCdsOfLwstPrpn = [
        psp.C.SSGESCSED, // 소송절차수계신청("058")
        psp.C.INSUCHAMSCSED, // 인수참가신청서("738")
        psp.C.BOJOCHAMSIN, // 보조참가신청서("028")
        psp.C.SSGESCSED, // 소송절차수계신청("058")
        psp.C.CHAMGAINSIN, // 참가신청서("322")
        psp.C.SOSONGCHAMSIN, // 승계참가신청서("546")
        psp.C.HJCHUNGCHAMSIN, // 소송참가신청서(행정청)("754")
        psp.C.ETCUSRCHAMSIN, // 소송참가신청서(제3자)("755")
    ];
    if (ofdocDvsCdsOfLwstPrpn.includes(ofdocDvsCd)) {
        return true;
    }

    // 일반적인 경우 전자문서성격구분코드 값에 따라 구분
    if (ecdocChrctrDvsCd == "01") { // 소제기류("01")
        return true;
    } else {
        return false;
    }
};

/**
 * 제증명 문서 여부 확인
 *
 * 문서대분류코드와 문서중분류코드를 통해 제증명 문서인지 확인한다.
 *
 *
 * @param {Object} {elpEcdocLclCd(소송포털전자문서대분류코드), elpEcdocMclCd(소송포털전자문서중분류코드)}
 * @return {boolean} true 또는 false
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.03.28.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.isCrtfcsDoc = function(param) {
    // 필수 key 확인
    const madatoryArr = ["elpEcdocLclCd", "elpEcdocMclCd"];
    madatoryArr.forEach(key => {
        if (param?.[key] == null || param?.[key] == "") {
            _error("pspdoc.isCrtfcsDoc - 호출 param에 다음 key가 존재하지 않습니다: " + key);
        }
    });
    const {elpEcdocLclCd, elpEcdocMclCd} = param;

    // 문서대분류코드와 문서중분류코드 통해 확인
    if (elpEcdocLclCd == "99" && elpEcdocMclCd == "92") { // 제증명 문서 기본 조건
        _debug("pspdoc.isCrtfcsDoc - return: true");
        return true;
    } else {
        return false;
    }
}

/**
 * 사용자용 사건번호 반환
 *
 * @param {string} csNo
 * @return {string} userCsNo
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.05.26.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.userCsNo = function(csNo) {
    sccdo.loadIntgCdLst(scglblo.SYSTM.STG + scglblo.DELIMITER.HYPHEN + "CS_DVS_CD");
    const userCsNo = sclibo.getUserCsNo(csNo, scglblo.SYSTM.STG);
    return userCsNo
}

/**
 * 사건번호를 재판사무업무유형코드로 변환한다.
 *
 * ex) 20091290020010 -> "PT"
 *
 * @param {string} csNo
 * @return {string} jdcpcOfcwkTaskTypCd
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.17.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.convertCsNoToJTypCd = function(csNo) {
    if (scutilo.isEmpty(csNo) || String(csNo).length < 7) {
        return "";
    }
    let csDvsCd = "";
    if (csNo != null && String(csNo).length >= 7) {
        csDvsCd = String(csNo).substring(4, 7);
    }
    sccdo.loadIntgCdLst(scglblo.SYSTM.STG + scglblo.DELIMITER.HYPHEN + "CS_DVS_CD");
    sccdo.setSystm(scglblo.SYSTM.STG);
    const intgCdLst = sccdo.getIntgCdLst("CS_DVS_CD");
    let jdcpcOfcwkTaskTypCd = intgCdLst.find( el => el.intgCd == csDvsCd)?.fstmIntgCdAddCtt ?? ""; // CS_DVS_CD - fstmIntgCdAddCtt: 재판사무업무유형코드
    return jdcpcOfcwkTaskTypCd;
}

/**
 * 재판사무업무유형코드를 시스템코드로 변환한다.
 *
 * ex) CV -> LBA
 *
 * @param {string} csNo
 * @return {string} systmCd
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.17.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.convertJTypCdToSystmCd = function(jdcpcOfcwkTaskTypCd) {
    if (scutilo.isEmpty(jdcpcOfcwkTaskTypCd)) {
        return "";
    }
    sccdo.loadIntgCdLst(scglblo.SYSTM.STG + scglblo.DELIMITER.HYPHEN + "JDCPC_OFCWK_TASK_TYP_CD");
    sccdo.setSystm(scglblo.SYSTM.STG);
    const intgCdLst = sccdo.getIntgCdLst("JDCPC_OFCWK_TASK_TYP_CD");
    let systmCd = intgCdLst.find( el => el.intgCd == jdcpcOfcwkTaskTypCd)?.fstmIntgCdAddCtt ?? ""; // JDCPC_OFCWK_TASK_TYP_CD - fstmIntgCdAddCtt: 시스템코드
    return systmCd;
}

/**
 * 당사자구분코드 -> 송달처구분코드(당사자 유형) 변환
 * 시스템코드 및 재판사무업무유형코드가 존재하는 경우 해당 값을 이용하여 송달처구분코드(당사자 유형) 값을 조회한다.
 * 시스템코드 또는 재판사무업무유형코드가 존재하지 않거나 이를 통해 조회하지 못한 경우 사건번호를 이용하여 송달처구분코드 값을 조회한다.
 * 최종적으로 조회하지 못할 경우 param으로 받은 코드 그대로 return한다.
 *
 * ex) 신청사무의 "청구인": ("10", "LSC", "KA") => "24"
 * ex) 사건번호로 조회: ("01", null, null, "20240011000638") => "01"
 *
 * @param {string} btprtDvsCd 당사자구분코드
 * @param {string} systmCd 시스템코드
 * @param {string} jdcpcOfcwkTaskTypCd 재판사무업무유형코드
 * @param {string} csNo 사건번호
 * @return {string} dlvrplDvsCd 송달처구분코드
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.15.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.getBtDlvrplDvsCdByBtprt = function(btprtDvsCd, systmCd, jdcpcOfcwkTaskTypCd, csNo) {
    let dlvrplDvsCdResult = "";

    // param 확인
    if (scutilo.isEmpty(btprtDvsCd)) {
        _debug("noParam - pspdoc.getBtDlvrplDvsCdByBtprt", "btprtDvsCd: ", btprtDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        return btprtDvsCd;
    }

    // 통합코드 테이블 조회: param으로 받은 시스템코드와 재판사무업무유형코드로 조회
    if (scutilo.isNotEmpty(btprtDvsCd) && scutilo.isNotEmpty(systmCd) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCd)) {
        sccdo.loadIntgCdLst(systmCd + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCd + scglblo.DELIMITER.HYPHEN + "BTPRT_DVS_CD");
        sccdo.setTask(systmCd, jdcpcOfcwkTaskTypCd);
        const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
        dlvrplDvsCdResult = intgCdLst?.filter(el => el["intgCd"] === btprtDvsCd)?.[0]?.["fstmIntgCdAddCtt"] ?? ""; // BTPRT_DVS_CD - fstmIntgCdAddCtt: 당사자 유형의 송달처구분코드
    }

    // 통합코드 테이블 조회: 앞에서 조회하지 못한경우 사건번호로 재조회
    if (scutilo.isEmpty(dlvrplDvsCdResult) && scutilo.isNotEmpty(csNo)) {
        const jdcpcOfcwkTaskTypCdByCsNo = pspdoc.convertCsNoToJTypCd(csNo);
        const systmCdByCsNo = pspdoc.convertJTypCdToSystmCd(jdcpcOfcwkTaskTypCdByCsNo);

        if (scutilo.isNotEmpty(btprtDvsCd) && scutilo.isNotEmpty(systmCdByCsNo) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCdByCsNo)) {
            sccdo.loadIntgCdLst(systmCdByCsNo + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCdByCsNo + scglblo.DELIMITER.HYPHEN + "BTPRT_DVS_CD");
            sccdo.setTask(systmCdByCsNo, jdcpcOfcwkTaskTypCdByCsNo);
            const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
            dlvrplDvsCdResult = intgCdLst?.filter(el => el["intgCd"] === btprtDvsCd)?.[0]?.["fstmIntgCdAddCtt"] ?? ""; // BTPRT_DVS_CD - fstmIntgCdAddCtt: 당사자 유형의 송달처구분코드
        }
    }

    // 예외 - 테이블로부터 얻은 값이 잘못된 경우
    if (scutilo.isNotEmpty(dlvrplDvsCdResult)) {
        if (psp.C.SAMCHEOMUJA == btprtDvsCd && "28" == dlvrplDvsCdResult) {
            // 당사자 제3채무자('34')에 대해 송달처 '28'(채무자)가 나온 경우
            // ex) HP (24-07-01 기준 제3채무자('34')의 FSTM이 채무자('28')로 잘못 등록되어 있음.)
            // 당사자 제3채무자('34') -> 송달처 제3채무자('34')
            dlvrplDvsCdResult = psp.C.SAMCHEOMUJA;
        } else if (psp.C.MSNCHILD_DS == btprtDvsCd && "8G" == dlvrplDvsCdResult) {
            // 당사자 미성년자녀('8G')에 대해 송달처 '8G'(집행관)이 나온 경우
            // ex) [ET, HJ, KA](24-07-01 기준 미성년자녀('8G')의 FSTM이 집행관('8G')로 잘못 등록되어 있음.)
            // 당사자 미성년자녀('8G') -> 송달처 기타('99')
            // 미성년자녀에 대응되는 송달처구분코드는 존재하지 않는다.
            dlvrplDvsCdResult = psp.C.SREL_ETC;
            _debug("테이블값 잘못되어 변환. 미성년자녀 - pspdoc.getBtDlvrplDvsCdByBtprt", "btprtDvsCd: ", btprtDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        }
    }

    // 예외 - 테이블에서 리턴값을 결정하지 못한 경우
    if (scutilo.isEmpty(dlvrplDvsCdResult)) {
        if (psp.C.NONE == btprtDvsCd) {
            // 당사자 없음('00') -> 송달처 없음('00') ex) HP(24-07-01 기준 FSTM 빈값)
            dlvrplDvsCdResult = psp.C.NONE;
        } else if (psp.C.GAMGSUNG_DS == btprtDvsCd) {
            // 당사자 감정인('07') -> 송달처 감정인('26') ex) GJ(24-07-01 기준 FSTM 빈값)
            dlvrplDvsCdResult = psp.C.GAMGSUNG;
        } else if (psp.C.JIKGWON_DS == btprtDvsCd) {
            // 당사자 직권('13') -> 당사자 직권('AJ') ex) HP(24-07-01 기준 FSTM 빈값)
            dlvrplDvsCdResult = psp.C.JIKGWON;
        } else if (psp.C.SEUNGGYEOIN_DS == btprtDvsCd) {
            // 당사자 승계인('15') -> 송달처 승계인('42') ex) HP(24-07-01 기준 FSTM 빈값)
            dlvrplDvsCdResult = psp.C.SEUNGGYEOIN;
        } else if (psp.C.LEEHAEGWANGYEOIN_DS == btprtDvsCd) {
            // 당사자 이해관계인('39') -> 송달처 이해관계인('1E') ex) JH(24-07-08 기준 당사자구분코드 존재하지 않음.)
            dlvrplDvsCdResult = psp.C.LEEHAEGWANGYEOIN;
        } else if (psp.C.JHGWAN_DS == btprtDvsCd) {
            // 당사자 집행관('89') -> 송달처 집행관('8G') ex) JH(24-07-01 기준 당사자구분코드에 집행관('89')이 등록이 되어있지 않음.)
            dlvrplDvsCdResult = psp.C.JHGWAN;
        } else if (psp.C.MSNCHILD_DS == btprtDvsCd) {
            // 당사자 미성년자녀('8G') -> 송달처 기타('99') 미성년자녀는 송달처구분코드가 존재하지 않으므로 기타로 변환.
            dlvrplDvsCdResult = psp.C.SREL_ETC;
            _debug("값 존재하지 않아 변환. 미성년자녀 - pspdoc.getBtDlvrplDvsCdByBtprt", "btprtDvsCd: ", btprtDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        } else if (psp.C.SREL_ETC == btprtDvsCd) {
            // 당사자 기타('99') -> 송달처 기타('99') ex) HP(24-07-01 기준 FSTM 빈값)
            dlvrplDvsCdResult == psp.C.SREL_ETC;
        } else if (psp.C.SREL_JOSA = btprtDvsCd) {
            // 당사자 조사위원('9G') -> 송달처 조사위원('9G') ex) HP(24-07-01 기준 FSTM 빈값)
            dlvrplDvsCdResult == psp.C.SREL_JOSA;
        }
    }

    // 최종적으로 리턴값을 결정하지 못한 경우 입력값 그대로 리턴
    if (scutilo.isEmpty(dlvrplDvsCdResult)) {
        _debug("notFound - pspdoc.getBtDlvrplDvsCdByBtprt", "btprtDvsCd: ", btprtDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        return btprtDvsCd;
    }

    return dlvrplDvsCdResult;
}

/**
 * 당사자구분코드 -> 송달처구분코드(대리인 유형) 변환
 * 시스템코드 및 재판사무업무유형코드가 존재하는 경우 해당 값을 이용하여 송달처구분코드(대리인 유형) 값을 조회한다.
 * 시스템코드 또는 재판사무업무유형코드가 존재하지 않거나 이를 통해 조회하지 못한 경우 사건번호를 이용하여 송달처구분코드 값을 조회한다.
 * 최종적으로 조회하지 못할 경우 param으로 받은 코드 그대로 return한다.
 *
 * ex) ("10", "LBA", "KA") => "77" (당사자-"청구인" => 송달처-"청구인대리인")
 *
 * @param {string} btprtDvsCd 당사자구분코드
 * @param {string} systmCd 시스템코드
 * @param {string} jdcpcOfcwkTaskTypCd 재판사무업무유형코드
 * @param {string} csNo 사건번호
 * @return {string} dlvrplDvsCd 송달처구분코드
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.15.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.getAgDlvrplDvsCdByBtprt = function(btprtDvsCd, systmCd, jdcpcOfcwkTaskTypCd, csNo) {
    let dlvrplDvsCdResult = "";

    // param 확인
    if (scutilo.isEmpty(btprtDvsCd)) {
        _debug("noParam - pspdoc.getAgDlvrplDvsCdByBtprt", "btprtDvsCd: ", btprtDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        return btprtDvsCd;
    }

    // 통합코드 테이블 조회: 앞에서 조회하지 못한경우 사건번호로 재조회
    if (scutilo.isNotEmpty(btprtDvsCd) && scutilo.isNotEmpty(systmCd) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCd)) {
        sccdo.loadIntgCdLst(systmCd + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCd + scglblo.DELIMITER.HYPHEN + "BTPRT_DVS_CD");
        sccdo.setTask(systmCd, jdcpcOfcwkTaskTypCd);
        const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
        dlvrplDvsCdResult = intgCdLst?.filter(el => el["intgCd"] === btprtDvsCd)?.[0]?.["scntmIntgCdAddCtt"] ?? ""; // BTPRT_DVS_CD - scntmIntgCdAddCtt: 대리인 유형의 송달처구분코드
    }

    // 통합코드 테이블 조회: 앞에서 조회하지 못한경우 사건번호로 재조회
    if (scutilo.isEmpty(dlvrplDvsCdResult) && scutilo.isNotEmpty(csNo)) {
        const jdcpcOfcwkTaskTypCdByCsNo = pspdoc.convertCsNoToJTypCd(csNo);
        const systmCdByCsNo = pspdoc.convertJTypCdToSystmCd(jdcpcOfcwkTaskTypCdByCsNo);

        if (scutilo.isNotEmpty(btprtDvsCd) && scutilo.isNotEmpty(systmCdByCsNo) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCdByCsNo)) {
            sccdo.loadIntgCdLst(systmCdByCsNo + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCdByCsNo + scglblo.DELIMITER.HYPHEN + "BTPRT_DVS_CD");
            sccdo.setTask(systmCdByCsNo, jdcpcOfcwkTaskTypCdByCsNo);
            const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
            dlvrplDvsCdResult = intgCdLst?.filter(el => el["intgCd"] === btprtDvsCd)?.[0]?.["scntmIntgCdAddCtt"] ?? ""; // BTPRT_DVS_CD - scntmIntgCdAddCtt: 대리인 유형의 송달처구분코드
        }
    }

    // 예외 - 테이블로부터 얻은 값이 잘못된 경우
    if (scutilo.isNotEmpty(dlvrplDvsCdResult)) {
        if (psp.C.GAMGSUNG_DS == btprtDvsCd && "7" == dlvrplDvsCdResult) {
            // 당사자 감정인('07')에 대해 송달처 '7'이 나온 경우
            // ex) GJ (24-07-01 기준 감정인('07')의 SCNTM이 유효하지 않은 값('7')으로 잘못 등록되어 있음.)
            // 당사자 감정인('07') -> 송달처 감정인('26')
            dlvrplDvsCdResult = psp.C.GAMGSUNG;
        } else if (psp.C.LEEHAEGWANGYEOIN_DS == btprtDvsCd && "1E" == dlvrplDvsCdResult) {
            // 당사자 이해관계인('39')에 대해 송달처 '1E'이 나온 경우
            // ex) JH (24-07-22 기준 이해관계인('39')의 SCNTM ('1E')로 잘못 등록되어 있음.)
            // 당사자 이해관계인('39') -> 송달처 이해관계인대리인('1F')
            dlvrplDvsCdResult = psp.C.LEEHAEGWANGYEOINDR;
        }
    }

    // 예외 - 테이블에서 리턴값을 결정하지 못한 경우
    if (scutilo.isEmpty(dlvrplDvsCdResult)) {
        if (psp.C.NONE == btprtDvsCd) {
            // 당사자 없음('00') -> 송달처 없음('00') ex) HP(24-07-01 기준 SCNTM 빈값)
            dlvrplDvsCdResult = psp.C.NONE;
        } else if (psp.C.GAMGSUNG_DS == btprtDvsCd) {
            // 당사자 감정인('07') -> 송달처 감정인('26') ex) GJ(24-07-01 기준 SCNTM '7'이지만 만약 null로 변경됐을 때 대비)
            dlvrplDvsCdResult = psp.C.GAMGSUNG;
        } else if (psp.C.JIKGWON_DS == btprtDvsCd) {
            // 당사자 직권('13') -> 당사자 직권('AJ') ex) HP(24-07-01 기준 SCNTM 빈값)
            dlvrplDvsCdResult = psp.C.JIKGWON;
        } else if (psp.C.SEUNGGYEOIN_DS == btprtDvsCd) {
            // 당사자 승계인('15') -> 송달처 승계대리인('42') ex) HP(24-07-01 기준 SCNTM 빈값)
            dlvrplDvsCdResult = psp.C.SEUNGGYEOINDR;
        } else if (psp.C.LEEHAEGWANGYEOIN_DS == btprtDvsCd) {
            // 당사자 이해관계인('39') -> 송달처 이해관계인대리인('1F') ex) JH(24-07-08 기준 당사자구분코드 존재하지 않음.)
            dlvrplDvsCdResult = psp.C.LEEHAEGWANGYEOINDR;
        } else if (psp.C.JHGWAN_DS == btprtDvsCd) {
            // 당사자 집행관('89') -> 송달처 집행관('8G') ex) JH(24-07-01 기준 당사자구분코드에 집행관('89')이 등록이 되어있지 않음.)
            dlvrplDvsCdResult = psp.C.JHGWAN;
        } else if (psp.C.MSNCHILD_DS == btprtDvsCd) {
            // 당사자 미성년자녀('8G') -> 송달처 기타대리인('9S') 미성년자녀는 송달처구분코드가 존재하지 않으므로 기타대리인으로 변환.
            dlvrplDvsCdResult = psp.C.SREL_ETCDR;
            log.debug("값 존재하지 않아 변환. 미성년자녀 - getAgDlvrplDvsCdByBtprt(btprtDvsCd: {}, systmCd: {}, jdcpcOfcwkTaskTypCd: {}, csNo: {}): {}", btprtDvsCd, systmCd, jdcpcOfcwkTaskTypCd, csNo, dlvrplDvsCdResult);
            log.error("값 존재하지 않아 변환. 미성년자녀 - getAgDlvrplDvsCdByBtprt(btprtDvsCd: {}, systmCd: {}, jdcpcOfcwkTaskTypCd: {}, csNo: {}): {}", btprtDvsCd, systmCd, jdcpcOfcwkTaskTypCd, csNo, dlvrplDvsCdResult);
        } else if (psp.C.SREL_ETC == btprtDvsCd) {
            // 당사자 기타('99') -> 송달처 기타대리인('9S') ex) HP(24-07-01 기준 SCNTM 빈값)
            dlvrplDvsCdResult = psp.C.SREL_ETCDR;
        } else if (psp.C.SREL_JOSA == btprtDvsCd) {
            // 당사자 조사위원('9G') -> 송달처 조사위원('9G') ex) HP(24-07-01 기준 SCNTM 빈값)
            dlvrplDvsCdResult = psp.C.SREL_JOSA;
        }
    }

    // 최종적으로 리턴값을 결정하지 못한 경우 입력값 그대로 리턴
    if (scutilo.isEmpty(dlvrplDvsCdResult)) {
        _debug("notFound - pspdoc.getAgDlvrplDvsCdByBtprt", "btprtDvsCd: ", btprtDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        return btprtDvsCd;
    }

    return dlvrplDvsCdResult;
}

/**
 * 송달처구분코드 -> 당사자구분코드 변환
 * 시스템코드 및 재판사무업무유형코드가 존재하는 경우 해당 값을 이용하여 당사자구분코드 값을 조회한다.
 * 시스템코드 또는 재판사무업무유형코드가 존재하지 않거나 이를 통해 조회하지 못한 경우 사건번호를 이용하여 송달처구분코드 값을 조회한다.
 * 최종적으로 조회하지 못할 경우 param으로 받은 코드 그대로 return한다.
 *
 * param으로 받은 시스템코드, 재판사무업무유형코드로 코드 조회에 실패할 경우에는 param으로 받은 사건번호에 대한 시스템/재판사무로 코드 재조회
 *
 * ex) 신청사무의 "청구인": ("24", "LSC", "KA") => "10"
 * ex) 신청사무의 "피고대리인": ("41", "LSC", "KA") => "02"
 * ex) 사건번호로 조회: ("01", null, null, "20240011000638") => "01"
 *
 * @param {string} dlvrplDvsCd 송달처구분코드
 * @param {string} systmCd 시스템코드
 * @param {string} jdcpcOfcwkTaskTypCd 재판사무업무유형코드
 * @param {string} csNo 사건번호
 * @return {string} btprtDvsCd 당사자구분코드
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.15.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.getBtprtDvsCdByDlvrpl = function(dlvrplDvsCd, systmCd, jdcpcOfcwkTaskTypCd, csNo) {
    let btprtDvsCdResult = "";
    let btprtIntgCdList = new Array(); // 가져온 당사자구분코드 목록
    let usedJdcpcOfcwkTaskTypCd = ""; // 최종적으로 조회하는데 사용된 재판사무업무유형코드

    // param 확인
    if (scutilo.isEmpty(dlvrplDvsCd)) {
        _debug("noParam - pspdoc.getBtprtDvsCdByDlvrpl", "dlvrplDvsCd: ", dlvrplDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", btprtDvsCdResult: ", btprtDvsCdResult);
        return dlvrplDvsCd;
    }

    // 통합코드 테이블 조회: param으로 받은 시스템코드와 재판사무업무유형코드로 조회
    if (scutilo.isNotEmpty(dlvrplDvsCd) && scutilo.isNotEmpty(systmCd) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCd)) {
        usedJdcpcOfcwkTaskTypCd = jdcpcOfcwkTaskTypCd;
        sccdo.loadIntgCdLst(systmCd + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCd + scglblo.DELIMITER.HYPHEN + 'BTPRT_DVS_CD');
        sccdo.setTask(systmCd, jdcpcOfcwkTaskTypCd);
        const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
        if (intgCdLst != null) {
            for (intgCd of intgCdLst) {
                // BTPRT_DVS_CD - fstmIntgCdAddCtt: 당사자 유형의 송달처구분코드, scntmIntgCdAddCtt: 대리인 유형의 송달처구분코드
                if(dlvrplDvsCd == intgCd["fstmIntgCdAddCtt"] || dlvrplDvsCd == intgCd["scntmIntgCdAddCtt"]) {
                    btprtIntgCdList.push(intgCd);
                }
            }
        }
    }

    // 통합코드 테이블 조회: 앞에서 조회하지 못한경우 사건번호로 재조회
    if (btprtIntgCdList.length == 0 && scutilo.isNotEmpty(csNo)) {
        const jdcpcOfcwkTaskTypCdByCsNo = pspdoc.convertCsNoToJTypCd(csNo);
        const systmCdByCsNo = pspdoc.convertJTypCdToSystmCd(jdcpcOfcwkTaskTypCdByCsNo);

        if (scutilo.isNotEmpty(dlvrplDvsCd) && scutilo.isNotEmpty(systmCdByCsNo) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCdByCsNo)) {
            usedJdcpcOfcwkTaskTypCd = jdcpcOfcwkTaskTypCdByCsNo;
            sccdo.loadIntgCdLst(systmCdByCsNo + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCdByCsNo + scglblo.DELIMITER.HYPHEN + 'BTPRT_DVS_CD');
            sccdo.setTask(systmCdByCsNo, jdcpcOfcwkTaskTypCdByCsNo);
            const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
            if (intgCdLst != null) {
                for (intgCd of intgCdLst) {
                    // BTPRT_DVS_CD - fstmIntgCdAddCtt: 당사자 유형의 송달처구분코드, scntmIntgCdAddCtt: 대리인 유형의 송달처구분코드
                    if(dlvrplDvsCd == intgCd["fstmIntgCdAddCtt"] || dlvrplDvsCd == intgCd["scntmIntgCdAddCtt"]) {
                        btprtIntgCdList.push(intgCd);
                    }
                }
            }
        }
    }

    // 조회한 결과 가져오기
    if (btprtIntgCdList.length == 1) {
        btprtDvsCdResult = btprtIntgCdList[0]["intgCd"];
    }

    // 예외 - 테이블 조회 결과가 2개 이상일 경우
    if (btprtIntgCdList.length >= 2) {
        if (psp.C.SREL_ETC == dlvrplDvsCd && psp.C.ET == usedJdcpcOfcwkTaskTypCd) {
            // 송달처 기타('99')에 대해 ET일 경우
            // ET에는 소송관계인('19')도 FSTM이 '99'(기타)로 등록되어있음.
            // 송달처 기타('99') -> 당사자 기타('99')
            btprtDvsCdResult = psp.C.SREL_ETC;
        } else {
            // 그 외의 경우에는 첫번째로 조회한 값
            btprtDvsCdResult = btprtIntgCdList[0]["intgCd"];
        }
    }

    // 예외 - 테이블로부터 얻은 값이 잘못된 경우
    if (scutilo.isNotEmpty(btprtDvsCdResult)) {
        if (psp.C.JHGWAN == dlvrplDvsCd && "8G" == btprtDvsCdResult) {
            // 송달처 집행관('8G')에 대해 당사자 '8G'(미성년자녀)가 나온 경우
            // ex) [ET, HJ, KA](24-07-01 기준 미성년자녀('8G')의 FSTM이 집행관('8G')로 잘못 등록되어 있음.)
            // 송달처 집행관('8G') -> 당사자 집행관('89')
            btprtDvsCdResult = psp.C.JHGWAN_DS;
        }
    }

    // 예외 - 테이블에서 리턴값을 결정하지 못한 경우
    if (scutilo.isEmpty(btprtDvsCdResult)) {
        if (psp.C.COURT == dlvrplDvsCd) {
            // 송달처 법원('15') -> 당사자 기타('99')
            // 일반적으로 법원은 송달처로 들어올 수 없고 대응되는 당사자구분코드도 존재하지 않는다. 만약 들어온다면 당사자 기타('99')로 결정
            btprtDvsCdResult = psp.C.SREL_ETC;
            _debug("값 존재하지 않아 변환. 법원 - pspdoc.getBtprtDvsCdByDlvrpl", "dlvrplDvsCd: ", dlvrplDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", btprtDvsCdResult: ", btprtDvsCdResult);
        } else if (psp.C.LEEHAEGWANGYEOIN == dlvrplDvsCd) {
            // 송달처 이해관계인('1E') -> 당사자 이해관계인('39') ex) JH(24-07-08 기준 당사자구분코드 존재하지 않음.)
            btprtDvsCdResult = psp.C.LEEHAEGWANGYEOIN_DS;
        } else if (psp.C.LEEHAEGWANGYEOINDR == dlvrplDvsCd) {
            // 송달처 이해관계인대리인('1F') -> 당사자 이해관계인('39') ex) JH(24-07-08 기준 당사자구분코드 존재하지 않음.)
            btprtDvsCdResult = psp.C.LEEHAEGWANGYEOIN_DS;
        } else if (psp.C.GAMGSUNG == dlvrplDvsCd) {
            // 송달처 감정인('26') -> 당사자 감정인('07') ex) GJ(24-07-01 기준 FSTM 빈값)
            btprtDvsCdResult = psp.C.GAMGSUNG_DS;
        } else if (psp.C.JHGWAN == dlvrplDvsCd) {
            // 송달처 집행관('8G') -> 당사자 집행관('89') ex) JH(24-07-01 기준 당사자구분코드에 집행관('89')이 등록이 되어있지 않음.)
            btprtDvsCdResult = psp.C.JHGWAN_DS;
        } else if (psp.C.JIKGWON == dlvrplDvsCd) {
            // 송달처 직권('AJ') -> 당사자 직권('13') ex) HP(24-07-01 기준 FSTM 빈값)
            btprtDvsCdResult = psp.C.JIKGWON_DS;
        }
    }

    // 최종적으로 리턴값을 결정하지 못한 경우 입력값 그대로 리턴
    if (scutilo.isEmpty(btprtDvsCdResult)) {
        _debug("notFound - pspdoc.getBtprtDvsCdByDlvrpl", "dlvrplDvsCd: ", dlvrplDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", btprtDvsCdResult: ", btprtDvsCdResult);
        return dlvrplDvsCd;
    }

    return btprtDvsCdResult;
}

/**
 * 송달처구분코드 -> 송달처구분코드(당사자유형) 변환
 * 대리인유형의 송달처구분코드를 당사자유형의 송달처구분코드로 변환한다. 그 외의 경우에는 일반적으로 입력값을 그대로 리턴한다.
 * 시스템코드 및 재판사무업무유형코드가 존재하는 경우 해당 값을 이용하여 송달처구분코드(당사자유형) 값을 조회한다.
 * 시스템코드 또는 재판사무업무유형코드가 존재하지 않거나 이를 통해 조회하지 못한 경우 사건번호를 이용하여 송달처구분코드(당사자유형) 값을 조회한다.
 * 최종적으로 조회하지 못할 경우 param으로 받은 코드 그대로 return한다.
 *
 * param으로 받은 시스템코드, 재판사무업무유형코드로 코드 조회에 실패할 경우에는 param으로 받은 사건번호에 대한 시스템/재판사무로 코드 재조회
 *
 * ex) 신청사무의 "청구인대리인" -> "청구인": ("77", "LSC", "KA") => "24"
 * ex) 신청사무의 "청구인" -> "청구인": ("41", "LSC", "KA") => "24"
 * ex) 사건번호로 조회: ("01", null, null, "20240011000638") => "01"
 *
 * @param {string} dlvrplDvsCd 송달처구분코드
 * @param {string} systmCd 시스템코드
 * @param {string} jdcpcOfcwkTaskTypCd 재판사무업무유형코드
 * @param {string} csNo 사건번호
 * @return {string} btprtDvsCd 당사자구분코드
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.01.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.getBtDlvrplDvsCdByDlvrpl = function(dlvrplDvsCd, systmCd, jdcpcOfcwkTaskTypCd, csNo) {
    let dlvrplDvsCdResult = "";
    let btprtIntgCdList = new Array(); // 가져온 당사자구분코드 목록
    let usedJdcpcOfcwkTaskTypCd = ""; // 최종적으로 조회하는데 사용된 재판사무업무유형코드

    // param 확인
    if (scutilo.isEmpty(dlvrplDvsCd)) {
        _debug("noParam - pspdoc.getBtDlvrplDvsCdByDlvrpl", "dlvrplDvsCd: ", dlvrplDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        return dlvrplDvsCd;
    }

    // 통합코드 테이블 조회: param으로 받은 시스템코드와 재판사무업무유형코드로 조회
    if (scutilo.isNotEmpty(dlvrplDvsCd) && scutilo.isNotEmpty(systmCd) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCd)) {
        usedJdcpcOfcwkTaskTypCd = jdcpcOfcwkTaskTypCd;
        sccdo.loadIntgCdLst(systmCd + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCd + scglblo.DELIMITER.HYPHEN + 'BTPRT_DVS_CD');
        sccdo.setTask(systmCd, jdcpcOfcwkTaskTypCd);
        const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
        if (intgCdLst != null) {
            for (intgCd of intgCdLst) {
                // BTPRT_DVS_CD - scntmIntgCdAddCtt: 대리인 유형의 송달처구분코드
                if(dlvrplDvsCd == intgCd["scntmIntgCdAddCtt"]) {
                    btprtIntgCdList.push(intgCd);
                }
            }
        }
    }

    // 통합코드 테이블 조회: 앞에서 조회하지 못한경우 사건번호로 재조회
    if (btprtIntgCdList.length == 0 && scutilo.isNotEmpty(csNo)) {
        const jdcpcOfcwkTaskTypCdByCsNo = pspdoc.convertCsNoToJTypCd(csNo);
        const systmCdByCsNo = pspdoc.convertJTypCdToSystmCd(jdcpcOfcwkTaskTypCdByCsNo);

        if (scutilo.isNotEmpty(dlvrplDvsCd) && scutilo.isNotEmpty(systmCdByCsNo) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCdByCsNo)) {
            usedJdcpcOfcwkTaskTypCd = jdcpcOfcwkTaskTypCdByCsNo;
            sccdo.loadIntgCdLst(systmCdByCsNo + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCdByCsNo + scglblo.DELIMITER.HYPHEN + 'BTPRT_DVS_CD');
            sccdo.setTask(systmCdByCsNo, jdcpcOfcwkTaskTypCdByCsNo);
            const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
            if (intgCdLst != null) {
                for (intgCd of intgCdLst) {
                    // BTPRT_DVS_CD - scntmIntgCdAddCtt: 대리인 유형의 송달처구분코드
                    if(dlvrplDvsCd == intgCd["scntmIntgCdAddCtt"]) {
                        btprtIntgCdList.push(intgCd);
                    }
                }
            }
        }
    }

    // 조회한 결과 가져오기
    if (btprtIntgCdList.length == 1) {
        dlvrplDvsCdResult = btprtIntgCdList[0]["fstmIntgCdAddCtt"];
    }

    // 예외 - 테이블 조회 결과가 2개 이상일 경우
    if (btprtIntgCdList.length >= 2) {
        if (psp.C.SREL_PISINDAE == dlvrplDvsCd && (psp.C.HS == usedJdcpcOfcwkTaskTypCd || psp.C.KS == usedJdcpcOfcwkTaskTypCd)) {
            // 송달처 피신청인대리인('14')일 경우
            // HS, KS에는 당사자 쌍방('14')도 SCNTM이 '14'(피신청인대리인)로 등록되어있음.
            // 송달처 피신청인대리인('14') -> 송달처 피신청인('06')
            dlvrplDvsCdResult = psp.C.PISINCHUNG;
        } else {
            // 그 외의 경우에는 첫번째로 조회한 값
            dlvrplDvsCdResult = btprtIntgCdList[0]["fstmIntgCdAddCtt"];
        }
    }

    // 예외 - 테이블로부터 얻은 값이 잘못된 경우
    if (scutilo.isNotEmpty(dlvrplDvsCdResult)) {

    }

    // 예외 - 테이블에서 리턴값을 결정하지 못한 경우
    if (scutilo.isEmpty(dlvrplDvsCdResult)) {
        if (psp.C.LEEHAEGWANGYEOINDR == dlvrplDvsCd) {
            // 송달처 이해관계인대리인('1F') -> 송달처 이해관계인('1E') ex) JH(24-07-08 기준 당사자구분코드 존재하지 않음.)
            dlvrplDvsCdResult = psp.C.LEEHAEGWANGYEOIN;
        } else if (psp.C.SANGSOKINDR == dlvrplDvsCd) {
            // 송달처 상속인대리인('1H') -> 송달처 상속인('1G') ex) HP(24-07-01 기준 상속인의 FSTM, SCNTM 모두 상속인('1G')임.)
            dlvrplDvsCdResult = psp.C.SANGSOKIN;
        } else if (psp.C.SEUNGGYEOINDR == dlvrplDvsCd) {
            // 송달처 승계대리인('4M') -> 송달처 승계인('42') ex) HP(24-07-01 기준 승계인의 FSTM, SCNTM 빈값)
            dlvrplDvsCdResult = psp.C.SEUNGGYEOIN;
        }
    }
    // 최종적으로 리턴값을 결정하지 못한 경우 입력값 그대로 리턴
    if (scutilo.isEmpty(dlvrplDvsCdResult)) {
        _debug("notFound - pspdoc.getBtDlvrplDvsCdByDlvrpl", "dlvrplDvsCd: ", dlvrplDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        return dlvrplDvsCd;
    }

    return dlvrplDvsCdResult;
}

/**
 * 송달처구분코드 -> 송달처구분코드(대리인) 변환
 * 당사자유형의 송달처구분코드를 대리인유형의 송달처구분코드로 변환한다. 그 외의 경우에는 일반적으로 입력값을 그대로 리턴한다.
 * 시스템코드 및 재판사무업무유형코드가 존재하는 경우 해당 값을 이용하여 송달처구분코드(대리인유형) 값을 조회한다.
 * 시스템코드 또는 재판사무업무유형코드가 존재하지 않거나 이를 통해 조회하지 못한 경우 사건번호를 이용하여 송달처구분코드(대리인유형) 값을 조회한다.
 * 최종적으로 조회하지 못할 경우 param으로 받은 코드 그대로 return한다.
 *
 * param으로 받은 시스템코드, 재판사무업무유형코드로 코드 조회에 실패할 경우에는 param으로 받은 사건번호에 대한 시스템/재판사무로 코드 재조회
 *
 * ex) 신청사무의 "청구인" -> "청구인대리인": ("24", "LSC", "KA") => "77"
 * ex) 신청사무의 "청구인대리인" -> "청구인대리인": ("77", "LSC", "KA") => "77"
 * ex) 사건번호로 조회: ("01", null, null, "20240011000638") => "40"
 *
 * @param {string} dlvrplDvsCd 송달처구분코드
 * @param {string} systmCd 시스템코드
 * @param {string} jdcpcOfcwkTaskTypCd 재판사무업무유형코드
 * @param {string} csNo 사건번호
 * @return {string} btprtDvsCd 당사자구분코드
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.01.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.getAgDlvrplDvsCdByDlvrpl = function(dlvrplDvsCd, systmCd, jdcpcOfcwkTaskTypCd, csNo) {
    let dlvrplDvsCdResult = "";
    let btprtIntgCdList = new Array(); // 가져온 당사자구분코드 목록
    let usedJdcpcOfcwkTaskTypCd = ""; // 최종적으로 조회하는데 사용된 재판사무업무유형코드

    // param 확인
    if (scutilo.isEmpty(dlvrplDvsCd)) {
        _debug("noParam - pspdoc.getAgDlvrplDvsCdByDlvrpl", "dlvrplDvsCd: ", dlvrplDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        return dlvrplDvsCd;
    }

    // 통합코드 테이블 조회: param으로 받은 시스템코드와 재판사무업무유형코드로 조회
    if (scutilo.isNotEmpty(dlvrplDvsCd) && scutilo.isNotEmpty(systmCd) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCd)) {
        usedJdcpcOfcwkTaskTypCd = jdcpcOfcwkTaskTypCd;
        sccdo.loadIntgCdLst(systmCd + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCd + scglblo.DELIMITER.HYPHEN + 'BTPRT_DVS_CD');
        sccdo.setTask(systmCd, jdcpcOfcwkTaskTypCd);
        const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
        if (intgCdLst != null) {
            for (intgCd of intgCdLst) {
                // BTPRT_DVS_CD - fstmIntgCdAddCtt: 당사자 유형의 송달처구분코드
                if(dlvrplDvsCd == intgCd["fstmIntgCdAddCtt"]) {
                    btprtIntgCdList.push(intgCd);
                }
            }
        }
    }

    // 통합코드 테이블 조회: 앞에서 조회하지 못한경우 사건번호로 재조회
    if (btprtIntgCdList.length == 0 && scutilo.isNotEmpty(csNo)) {
        const jdcpcOfcwkTaskTypCdByCsNo = pspdoc.convertCsNoToJTypCd(csNo);
        const systmCdByCsNo = pspdoc.convertJTypCdToSystmCd(jdcpcOfcwkTaskTypCdByCsNo);

        if (scutilo.isNotEmpty(dlvrplDvsCd) && scutilo.isNotEmpty(systmCdByCsNo) && scutilo.isNotEmpty(jdcpcOfcwkTaskTypCdByCsNo)) {
            usedJdcpcOfcwkTaskTypCd = jdcpcOfcwkTaskTypCdByCsNo;
            sccdo.loadIntgCdLst(systmCdByCsNo + scglblo.DELIMITER.HYPHEN + jdcpcOfcwkTaskTypCdByCsNo + scglblo.DELIMITER.HYPHEN + 'BTPRT_DVS_CD');
            sccdo.setTask(systmCdByCsNo, jdcpcOfcwkTaskTypCdByCsNo);
            const intgCdLst = sccdo.getIntgCdLst("BTPRT_DVS_CD");
            if (intgCdLst != null) {
                for (intgCd of intgCdLst) {
                    // BTPRT_DVS_CD - fstmIntgCdAddCtt: 당사자 유형의 송달처구분코드
                    if(dlvrplDvsCd == intgCd["fstmIntgCdAddCtt"]) {
                        btprtIntgCdList.push(intgCd);
                    }
                }
            }
        }
    }

    // 조회한 결과 가져오기
    if (btprtIntgCdList.length == 1) {
        dlvrplDvsCdResult = btprtIntgCdList[0]["scntmIntgCdAddCtt"];
    }

    // 예외 - 테이블 조회 결과가 2개 이상일 경우
    if (btprtIntgCdList.length >= 2) {
        if (psp.C.CHAEMOO == dlvrplDvsCd && (psp.C.HP == usedJdcpcOfcwkTaskTypCd)) {
            // 송달처 채무자('28')일 경우
            // HP에는 당사자 제3채무자('34')도 FSTM이 '28'이고 SCNTM이 '12'로 등록되어있음. ET의 당사자 채무자('28')의 SCNTM은 '11'(채무자대리인)임.
            // 송달처 채무자('28') -> 송달처 채무자대리인('11')
            dlvrplDvsCdResult = psp.C.SREL_CHAEMDAE;
        } else if (psp.C.SREL_ETC == dlvrplDvsCd && (psp.C.ET == usedJdcpcOfcwkTaskTypCd)) {
            // 송달처 기타('99')일 경우
            // ET에는 당사자 소송관계인('19')도 FSTM이 '99'이고 SCNTM이 '99'로 등록되어있음. ET의 당사자 기타('99')의 SCNTM은 '9S'임.
            // 송달처 기타('99') -> 송달처 기타대리인('9S')
            dlvrplDvsCdResult = psp.C.SREL_ETCDR;
        } else {
            // 그 외의 경우에는 첫번째로 조회한 값
            dlvrplDvsCdResult = btprtIntgCdList[0]["scntmIntgCdAddCtt"];
        }
    }

    // 예외 - 테이블로부터 얻은 값이 잘못된 경우
    if (scutilo.isNotEmpty(dlvrplDvsCdResult)) {

    }

    // 예외 - 테이블에서 리턴값을 결정하지 못한 경우
    if (scutilo.isEmpty(dlvrplDvsCdResult)) {
        if (psp.C.SEUNGGYEOIN == dlvrplDvsCd) {
            // 송달처 승계인('42') -> 송달처 승계대리인('4M') ex) HP(24-07-01 기준 승계인의 FSTM, SCNTM 빈값)
            dlvrplDvsCdResult = psp.C.SEUNGGYEOINDR;
        } else if (psp.C.LEEHAEGWANGYEOIN == dlvrplDvsCd) {
            // 송달처 이해관계인('1E') -> 송달처 이해관계인대리인('1F') ex) JH(24-07-08 기준 당사자구분코드 존재하지 않음.)
            dlvrplDvsCdResult = psp.C.LEEHAEGWANGYEOINDR;
        } else if (psp.C.SREL_ETC == dlvrplDvsCd) {
        	// 송달처 기타('99') -> 송달처 기타대리인('9S') ex) HP(24-10-10 기준 SCNTM 빈값)
            dlvrplDvsCdResult = psp.C.SREL_ETCDR;
        }
    }
    // 최종적으로 리턴값을 결정하지 못한 경우 입력값 그대로 리턴
    if (scutilo.isEmpty(dlvrplDvsCdResult)) {
        _debug("notFound - pspdoc.getAgDlvrplDvsCdByDlvrpl", "dlvrplDvsCd: ", dlvrplDvsCd, ", systmCd: ", systmCd, ", jdcpcOfcwkTaskTypCd: ", jdcpcOfcwkTaskTypCd, ", csNo: ", csNo, ", dlvrplDvsCdResult: ", dlvrplDvsCdResult);
        return dlvrplDvsCd;
    }

    return dlvrplDvsCdResult;
}

/**
 * 간이 Eform(회생파산) 유형 여부 확인
 * 간이 Eform(회생파산) 유형의 서류인지 판단한다.
 * ex) 개인회생절차 개시신청서(간), 보정서(채권자목록)(간), 보정서(변제계획안)(간) ...
 *
 * 함수사용예시: pspdoc.isEsEformHp(scwin.dmaDocmt.getJSON());
 *
 * @param {Object} param
 * @param {string} param.elpEcdocLclCd - 소송포털전자문서대분류코드
 * @param {string} param.elpEcdocMclCd - 소송포털전자문서중분류코드
 * @param {string} param.ofdocClCd - 문건분류코드
 * @param {string} param.elpEcdocLstSeq - 소송포털전자문서목록순번
 * @return {boolean} 간이 Eform(회생파산) 유형 여부
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.08.07.   백인호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.isEsEformHp = function(param) {
    if (param == null) {
        return false;
    }
    let result = false;
    const elpEcdocLclCd = param.elpEcdocLclCd ?? "";
    const elpEcdocMclCd = param.elpEcdocMclCd ?? "";
    const ofdocClCd = param.ofdocClCd ?? "";
    const elpEcdocLstSeq = param.elpEcdocLstSeq ?? "";
    const elpEcdocKey = String(elpEcdocLclCd) + String(elpEcdocMclCd) + String(ofdocClCd) + String(elpEcdocLstSeq);

    // 간이Eform (회생파산) 문서목록키 목록에서 확인
    if (psp.C.KEY_LIST_ES_EFORM_HP.includes(elpEcdocKey)) {
        result = true;
    }

    return result;
}


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //
// (아래) 서류 관련 유틸리티 함수를 모음
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //
/**
 * 서류 관련 유틸리티 함수를 모음
 *
 * @since   2023-10
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.10.23.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
pspdoc.utlt = {
    /**
     * 전달된 서류정보를 판단하여 '소장'이면 true반환
     *
     * @param   objDocmt    서류정보(예, scwin.dmaDocmt)
     * @return  '소장'이면 true
     * ============= ============ ==========================
     *  Date          Author       Description
     * ============= ============ ==========================
     *  2023.10.23.   안종광         [NELS]최초 생성
     * ============= ============ ==========================
     */
    isBlcm : function(objDocmt) {
        let ofdocClCd       = objDocmt.ofdocClCd; //10==소제기관련
        let elpEcdocLclCd   = objDocmt.elpEcdocLclCd; //01=민사,02=가사,03=행정,04=특허
        let ofdocDvsCd      = objDocmt.ofdocDvsCd; //701=소장
        _debug(`[doc.utlt#isBlcmDocmt] ofdocClCd = '${ofdocClCd}', elpEcdocLclCd = '${elpEcdocLclCd}', ofdocDvsCd = '${ofdocDvsCd}'`);
        return ( '10'==ofdocClCd && '701'==ofdocDvsCd && 4>=Number.parseInt(elpEcdocLclCd) );
    },

    /**
     * 전달된 서류정보를 판단하여 '지급명령신청서'이면 true반환
     *
     * @param   objDocmt    서류정보(예, scwin.dmaDocmt)
     * @return  '지급명령신청서'이면 true
     * ============= ============ ==========================
     *  Date          Author       Description
     * ============= ============ ==========================
     *  2023.10.23.   안종광         [NELS]최초 생성
     * ============= ============ ==========================
     */
    isGiveOrdAplfrm : function(objDocmt) {
        let ofdocClCd       = objDocmt.ofdocClCd; //40==지급명령신청 관련
        let elpEcdocLclCd   = objDocmt.elpEcdocLclCd; //01=민사,02=가사,03=행정,04=특허
        let ofdocDvsCd      = objDocmt.ofdocDvsCd; //970==지급명령신청서==psp.C.JIGUBMYUNGSIN
        _debug(`[doc.utlt#isGiveOrdAplfrmDocmt] ofdocClCd = '${ofdocClCd}', elpEcdocLclCd = '${elpEcdocLclCd}', ofdocDvsCd = '${ofdocDvsCd}'`);
        return ( '40'==ofdocClCd && '970'==ofdocDvsCd && 4>=Number.parseInt(elpEcdocLclCd) );
    },


}; //endof 'pspdoc.utlt'
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //
// (안내) 일반서류 공통함수는 pspdoc.utlt 위에 추가하세요.(2023.10.23)
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

/**
 *  문서코드 기준 공통파일첨부 기본가이드문구 숨김 목록 - "증거를 첨부서류로 입력하면 증거로서 효력이 없습니다."
 *  1. 아래에 목록 추가
 *  2. Main에 추가
 *   usage)
 *   현재문건의 재판사무업무유형코드가 가사일 때만 기본가이드문구 숨김
 *    - pspdoc.addBasGdncPhrsExcl(dma_docmt.get("ofdocDvsCd"), {jdcpcOfcwkTaskTypCd : "KS"});
 *   현재문건의 재판사무업무유형코드가 가사,민사 때만 기본가이드문구 숨김
 *    - pspdoc.addBasGdncPhrsExcl(dma_docmt.get("ofdocDvsCd"), {jdcpcOfcwkTaskTypCd : ["KS", "CV"]});
 *   현재문건 모두 기본가이드문구 숨김
 *    - pspdoc.addBasGdncPhrsExcl(dma_docmt.get("ofdocDvsCd"));
 */
var _BAS_GDNC_PHRS_EXCL_LST = {
    "080" : {},     // 송달증명
    "081" : {},     // 확정증명
}

/**
 *  공통파일첨부 기본가이드문구 숨김 처리 문건 추가 함수 - "증거를 첨부서류로 입력하면 증거로서 효력이 없습니다."
 *  추가 시 기본가이드문구가 비가시화
 *
 */
pspdoc.addBasGdncPhrsExcl = function(ofdocDvsCd, options) {
    if(!options) {
        _BAS_GDNC_PHRS_EXCL_LST[ofdocDvsCd] = {};
    } else {
        _BAS_GDNC_PHRS_EXCL_LST[ofdocDvsCd] = options;
    }
}

/**
 *  공통파일첨부 기본가이드문구 숨김 처리 여부 반환 - "증거를 첨부서류로 입력하면 증거로서 효력이 없습니다."
 *
 */
pspdoc.isShowBasGdncPhrs = function(dmaDocmt) {
    var isShow = true;
    var options = _BAS_GDNC_PHRS_EXCL_LST[dmaDocmt.get("ofdocDvsCd")];
    if(options) {
        isShow = false;
        for(var key in options) {
            var value = dmaDocmt.get(key);
            if(value) {
                if(Array.isArray(options[key])) {
                    if(!options[key].includes(value)) {
                        isShow = true;
                        break;
                    }
                } else if("string" == typeof options[key]) {
                    if(value != options[key]) {
                        isShow = true;
                        break;
                    }
                }
            }
        }
    }
    return isShow;
}



/**
 * 해당 컴포넌트에 이벤트를 바인딩한다.
 */
pspdoc.setComponetEvtBind = function(comps, fnc, type) {
    if(!$.isArray(comps)) {
        comps = [comps];
    }
    if(scutilo.isEmpty(type)) {
        type = "onclick";
    }

    for(var idx = 0, len = comps.length; idx < len ; idx++ ) {
        comps[idx].unbind(type);
        comps[idx].bind(type, fnc);
    }
}


/**
 * 도움말 내용을 수정한다.
 */
pspdoc.setReplaceCont = function(helpId, helpTitl, helpCtnts) {
//    console.log(`Help Content Replace ========================> ${helpId}`);
    var pfwork      = psp.componentById("pfwork");
    var hlpMstId    = $(".dcmn_help").attr("id");
    var grpId       = `${pfwork.id}_grp_help`;
    var isGroup     = $("#"+hlpMstId).children().filter((inx, ele) =>  ele.id == grpId).length > 0;
    var tgtGrp      = psp.componentById("grp_"+helpId, "pfwork");

//   프로미스를 넣은 이유가 생각나지 않아 일단 제외
//    if(!isGroup || !tgtGrp) {
//        return new Promise(function (resolve, reject) {
//            resolve(helpId);
//        });
//    }
    var group   = psp.componentById("grp_help", "pfwork");
    var comp = psp.componentById(helpId, "pfwork");
//    console.log(`Help Content Replace ========================> ${comp.id}`);
    if(scutilo.isNotEmpty(comp) && scutilo.isNotEmpty(comp.getAllChildren)) {
        var idx = 0;
        var titlId = `${pfwork.id}_titl_${helpId}`;
        for (cp of comp.getAllChildren() ){
            if(cp.id == titlId) {
                cp.setLabel(helpTitl);
                continue;
            }
            if(scutilo.isNotEmpty(helpCtnts[idx])) {
                cp.render.innerHTML = helpCtnts[idx];
                idx++;
            }
            else {
                cp.remove();
            }
        }
        // 내용 추가
        if(idx < helpCtnts.length) {
            for( len = helpCtnts.length; idx < len; idx++) {
                var subId = `ctt_${helpId}_${idx}`;
                var ctntId = `${pfwork.id}_${subId}`;

                var trgtComp = psp.componentById(ctntId);
                if(scutilo.isNotEmpty(trgtComp)) {
                    trgtComp.setLabel = helpCtnts[idx];
                }
                else {
                    $p.dynamicCreate(subId, "span", { className: "stxt al stxt_list", escape: "false", label: helpCtnts[idx] }, comp);
                }
            }
        }
    }
    return new Promise(function (resolve, reject) {
//        console.log(`==========>  ${helpId}`);
        resolve(helpId);
    });
}