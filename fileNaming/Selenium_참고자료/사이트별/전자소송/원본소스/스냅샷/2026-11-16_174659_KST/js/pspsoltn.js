/**
 * <pre>
 * 전자소송포털 솔루션 관련 js
 *
 * 1. 전자서명 및 인증서 관련 (AnySign)
 *
 * </pre>
 *
 * @see    cm/AnySignPlus/anySign4PCInterface.js
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.15.                [NELS]최초 생성
 *  2025.05.15.                [25A-PSP-0019]AnySign4PC 업데이트 모듈 반영 (1.1.4.4 버전)
 *  2025.10.30.                [25A-PSP-0080] 발급가능 프린터 추가에 따른 마크애니 업데이트(2.5.0.18)
 *  2026.03.26.                [26A-PSP-0041]AnySign4PC 업데이트 모듈 반영(1.1.5.0 버전)
 *  2026.06.11.                [26A-PSP-0081]AnySign4PC 업데이트 모듈 반영(1.1.5.1 버전)
 *  2025.10.30.                [25A-PSP-0112] 발급가능 프린터 추가에 따른 마크애니 업데이트(2.5.0.19)
 * ============= ============ ==========================
 */
var pspsoltn = {

    SVR_CERT : '',

    ALLOWED_DOC_FILE_EXTS: [
        "doc", "docx", "hwp", "hwpx", "pdf", "txt", "bmp", "jpg", "jpeg", "gif", "png", "tif", "tiff", "html", "xls", "xlsx", "csv"
    ],

    ALLOWED_MM_FILE_EXTS: [
        "asf", "avi", "mov", "mp3", "mp4", "m4a", "mpg", "mpeg", "mp3", "ppt", "pptx", "wma"
    ],

    ALLOWED_FILE_EXTS: [ //[].concat(pjgsoltn.ALLOWED_DOC_FILE_EXTS, ALLOWED_MM_FILE_EXTS),
        "doc", "docx", "hwp", "hwpx", "pdf", "txt", "bmp", "jpg", "jpeg", "gif", "png", "tif", "tiff", "html", "xls", "xlsx", "csv",
        "asf", "avi", "mov", "mp3", "mp4", "m4a", "mpg", "mpeg", "mp3", "ppt", "pptx", "wma"
    ],

    MAX_SIZE_DOC_FILE    : 20*1024*1024,
    MAX_SIZE_MM_FILE     : 100*1024*1024,
    MAX_COUNT_UPLOADABLE : 30,
    MAX_NORMAL_FILE      : 10*1024*1024, //파일크기가 이 크기 이하여면 /smko/~, 이상이면 /smkobig/~ 으로 업로드

    PDF_CONV_FILE_EXTS:  [
        "hwp", "hwpx", "doc", "docx", "xls", "xlsx", "txt", "bmp", "jpg", "jpeg", "gif", "tif", "tiff", "png"
    ],
    isOneLoad : false,
    uploader : null,
    downloader : null,

    MAX_CNT_PLUGIN_CHECK   : 10,   // 각 플러그인의 최대 체크회수
    PLUGIN_CHECK_INTV_SEC  : 30,   // 플러그인 체크 간격(30초)
    PLUGIN_CHECK_INTV_UNIT : 1000, // 플러그인 체크 간격 기본단위(1000==1초)

    CNT_ANYSIGN_CHECK: 0,          // 플러그인(AnySign)의 현재 체크회수
    CNT_KEYNXWIRELESS_CHECK: 0,    // 플러그인(KeynxWireless)의 현재 체크회수
    CNT_INNORIX_CHECK: 0,          // 플러그인(Innorix)의 현재 체크회수
    CNT_STRMDOC_CHECK: 0,          // 플러그인(StreamDocs)의 현재 체크회수
    CNT_MARKANY_CHECK: 0,          // 플러그인(Markcany)의 현재 체크회수
    CNT_NPROTECT_CHECK: 0,          // 플러그인(nProtect)의 현재 체크회수

    IS_ANYSIGN_INSTALLED: false,   // 플러그인(AnySign)의 현재 설치여부
    IS_KEYNXWIRELESS_INSTALLED: false,   // 플러그인(KeynxWireless)의 현재 설치여부
    IS_INNORIX_INSTALLED: false,   // 플러그인(Innorix)의 현재 설치여부
    IS_STRMDOC_INSTALLED: false,   // 플러그인(StreamDocs)의 현재 설치여부
    IS_MARKANY_INSTALLED: false,   // 플러그인(Markcany)의 현재 설치여부

    plugins: {
        names: [ "AnySign", "KeynxWireless", "Innorix", "StreamDocs", "Markany", "nProtect", "ezPDFWorkBoard"]
        ,
        AnySign: {
            plugin: 'AnySignPlus',
            version: '1.1.5.1',
            wssUrl: 'wss://localhost:10531',
            spnStat: 'spn_statAnySign',
            btnDwld: 'btn_dwldAnySign',
            excnFile: 'AnySign_Installer.exe',
            installFilePath:  '/psp/cm/AnySignPlus/AnySign_Installer_v1.1.5.1.exe', // https://download.softforum.com/Published/AnySign/v1.1.3.3/AnySign_Installer.exe
            installFilePathMac :  '/psp/cm/AnySignPlus/anysign4pc_mac_universal_v1.1.5.1.pkg',
            chkCnt: 20,
            chkIntv: 10*1000,
        },
        KeynxWireless : {
            plugin: 'KeynxWireless',
            version: '',
            wssUrl: '', //[KeynxWireless]는 자체 체크 함수
            spnStat: 'spn_statKeynxWireless',
            btnDwld: 'btn_dwldKeynxWireless',
            excnFile: 'KSCertRelay_nx_Installer_64bit.exe',
            chkCnt: 20,
            chkIntv: 10*1000,
        },
        Innorix : {
            plugin: 'Innorix',
            version: '9.2.18.509',
            wssUrl: '', //[innorix]는 자체 함수가 있어 웹소켓으로 확인 불가 따로 체크 해야함.
            spnStat: 'spn_statInnorix',
            btnDwld: 'btn_dwldInnorix',
            excnFile: 'INNORIX-Agent.exe',
            installFilePath: '/psp/cm/innorix/install/INNORIX-Agent.exe',
            chkCnt: 20,
            chkIntv: 10*1000,
        },
        StreamDocs : { // Papyrus Plugin Agent
            plugin: 'StreamDocs',
            version: '5.0.6.324',   // 변경필수 ( papyrusAgent.js )
            wssUrl: 'https://127.0.0.1:14176', //(반환값은 문자열) agentCallback('version:5.0.4.186')
            spnStat: 'spn_statStreamDocs',
            btnDwld: 'btn_dwldStreamDocs',
            excnFile: 'Papyrus-PlugIn-agent_5.0.6.324.exe',  // 'Papyrus-PlugIn-agent_5.0.6.116.exe'
            installFilePath: '/psp/cm/papyrus/Papyrus-PlugIn-agent_{version}.exe',
            chkCnt: 20,
            chkIntv: 10*1000,
        },
        Markany : { // Markany
            plugin: 'Markany',
            version: '',
            wssUrl: '',
            spnStat: 'spn_statMarkany',
            btnDwld: 'btn_dwldMarkany',
            excnFile: 'installer.exe',
            installFilePath: '/psp/cm/markany/bin/installer_20260617.exe',
            chkCnt: 20,
            chkIntv: 10*1000,
            chkFileArray: [ ["2.5.1.12" , 0x0026 , "TWFFUFNCcm9rZXIuZXhl" , "MDeJJ9yA9U1n9SV3tXQzSXI="],["2.5.0.19" , 0x0025 , "8CftXj7Y45n9gujGaefL6WN4" , ""],["1.0.0.17" , 0x0025 , "OwKnznU4ja3CKKjyOd4pfWVyLmRsbA==" , ""] ],
        },
        nProtect : { // nProtect
            plugin: 'nProtect',
            version: '2025.1.20.2',
            wssUrl: '',
            spnStat: 'spn_statNProtect',
            btnDwld: 'btn_dwldNProtect',
            excnFile: 'nos_setup(2025.1.20.2).exe',
            installFilePath: '/psp/cm/pluginfree/nos_setup({version}).exe',
            chkCnt: 20,
            chkIntv: 10*1000,
        },
        ezPDFWorkBoard : { // ezPDFWorkBoard
            plugin: 'ezPDFWorkBoard',
            version: '2.0',
            wssUrl: '',
            spnStat: '',
            btnDwld: 'btn_dwldPdfConvPgm',
            excnFile: 'ezPDF_WorkBoard_setup.exe',
            installFilePath: '/psp/install/ezPDF_WorkBoard2.0/ezPDF_WorkBoard_setup.exe',
            //installFilePath: '/psp/cm/ezPDF_WorkBoard2.0/ezPDF_WorkBoard_setup.exe',
            chkCnt: 20,
            chkIntv: 10*1000,
        }
    }
}
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

/**
 * 서버인증서 정보 조회
 *
 * @return  서버인증서 문자열
 * @see     (asis) jsp에서 구현됨
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.getSvrCert = function() {

    // 프레임웤 CORS 오류 방지
    if (window.opener!= null ){
        window.opener = null;
    }

    if ( null==pspsoltn.SVR_CERT || ''==pspsoltn.SVR_CERT ) {
        var param = {"dma_null":{}}
        try {
            com.executeAjax({
                action: psp.CONTEXT_ROOT + "/psp001/svrcert.on",
                mode: "synchronous",
                method: 'POST',
                mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
                requestData: JSON.stringify({"dma_null":{}}),
                success: function(_data) {
                    var _dma = _data.responseJSON.data.dma_svrcert;
                    respCode = _data.responseJSON.data.dma_svrcert.respCode;
                    //_debug("[svrcert] 응답결과(dma_svrcert) ", _dma);
                    if ( "00"==respCode ) {
                        eval(_dma.svrcert);
                        pspsoltn.SVR_CERT = svrcert;
                    }
                    else {
                        _error("[#getSvrCert] respCode :", respCode);
                        scutilo.showMsg("정보", scutilo.getMsg(pspmsg.PSP.W_0000, '서버인증서를 참조하지 못하였습니다.'), function() {
                           _debug('[#getSvrCert] [showMsg.콜백] 서버인증서를 참조하지 못하였습니다.');
                        });
                    }
                    //if ( "asynchronous"===_mode ) {
                        //callback.call(null, val);
                    //}
                },
            });
        }
        catch(e) {
            scutilo.showMsg("정보", scutilo.getMsg(pspmsg.PSP.W_0000, '서버인증서를 참조하지 못하였습니다.'), function() {
                _debug('[#svrcert] [showMsg.콜백] 서버인증서를 참조하지 못하였습니다.');
            });
        }
    }
    return pspsoltn.SVR_CERT;
}


/**
 * 플러그인 체크한 회수에 따라, 다음 체크할 인터벌(밀리초)을 구하여 반환한다.
 * 디폴트) 30초 간격으로 체크
 *
 * @param   currCheckCount  체크회수(1,2,...), 최대 10회로 제한
 * @return  다음 체크할 인터벌(밀리초)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.03.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.getCheckInterval = function(currCheckCount, opts) {

     _debug('[#getCheckInterval] 허용된 최대회수 이상. curr# =', currCheckCount,  '/ opts :', opts);  // 임시ㅇ

    var _cnt_limit = opts && opts.chkCnt && opts.chkCnt>0 ? opts.chkCnt : pspsoltn.MAX_CNT_PLUGIN_CHECK;

    _debug('[#getCheckInterval] 허용된 최대회수 이상. _cnt_limit# =', _cnt_limit,  '/ opts.chkCnt :', opts.chkCnt);  // 임시ㅇ

    if ( currCheckCount>=_cnt_limit ) {
        _debug('[#getCheckInterval] 허용된 최대회수 이상. curr# =', currCheckCount, '/ 허용회수 =', _cnt_limit, '/ opts :', opts);
        return -1; //최대 10회로 제한, 이후 체크하지 않도록 함.(호출하는 함수에서 체크)
    }
    var seconds = pspsoltn.PLUGIN_CHECK_INTV_SEC; //30초
    var intvMs = seconds * pspsoltn.PLUGIN_CHECK_INTV_UNIT; // (밀리초단위로 반환)
    if ( opts && opts.chkIntv && opts.chkIntv>1000 ) {
        intvMs = opts.chkIntv;

        _debug('[#getCheckInterval] 허용된 최대회수 => . curr# =', currCheckCount, '/ 허용회수 =', _cnt_limit, '/ opts :', opts);   // 임시ㅇ

    }
    //var seconds = Math.pow(2, pspsoltn.MAX_CNT_PLUGIN_CHECK - currCheckCount); //2^9, 2^5 ==> 30
    //if (seconds>60) { seconds = 30 }
    return intvMs; // (밀리초단위로 반환)
};

/**
 * AnySign 플러그인 체크
 *
 * (아래는 사용법
    pspsoltn.checkAnySignPlugin(function(r) {
        _debug("[checkAnySignPlugin] 콜백 결과 : ", r);
    });
 *
 * @param   callbackFunc    체크결과 성공시 호출할 콜백함수
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.15.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.checkAnySignPlugin = function(callbackFunc) {
    var flg = true;
    do {
        _debug('[check ASP] begin...');
        WebSquare.layer.showProcessMessage("플러그인(ASP) 파일 로드중입니다.");
        AnySignLoad.init( function() {
            WebSquare.layer.hideProcessMessage();
            AnySign.mAnySignShowImg.showImg = false; // 설치 여부 검증 처리
            AnySign.StartAnySign(true);
            setTimeout(function() {
                AnySign4PC_installCheck(function(r) {
                    _debug('[check ASP] anySign: ', r);
                    if (r === 'ANYSIGN4PC_NORMAL') {
                        callbackFunc(r);
                    }
                    else {
                        _debug('[check ASP] 플러그인(ASP)이 설치되어 있지 않습니다! ' + r);
                        scutilo.showConfirm("정보", scutilo.getMsg(pspmsg.PSP.C_0094,''), //C_0094: "[인증서] 프로그램이 설치되지 않았습니다.\n프로그램을 설치하시겠습니까?",
                            function(result) {
                                if ( result.clickValue) {
                                    psp.onMenuClick({"pgmUrl":"PSP791M01"}); //설치화면으로 이동
                                }
                            }
                        );
                        callbackFunc(r);
                    }
                });
            }, 1000);
        });
    } while (! flg);
};


/**
 * AnySign[Plus] 플러그인이 설치 되었는지 전체적으로 체크한다.
 *
 * 1. 옵션(opts)에서 지정한 회수(chkCnt)만큼 체크한다.
 * 2. 미설치시 체크간격은 pspsoltn.getCheckInterval()로 구하고, 해당 시간뒤 다시 체크한다.
 *
 * @param   opts    플러그인 체크 옵션 : (1) chkCnt=체크회수, spnStat=설치상태를 표시하는 SPAN의 ID, btnDwld=미설치시 다운로드 링크버튼의 ID,
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.03.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn._checkPluginAnySign = function(opts) {
    _debug('[AnySign체크] begin... opts :', opts);
    pspsoltn.checkPluginAnySign(opts, function(result) {
        //(예) {"status":true,"info":[{"name":"TOUCHENEX","EX":true,"client":true,"daemonVer":"1.0.2.8","daemon":true,"license":true,"EXVer":"1.0.1.1243","clientVer":"1, 0, 0, 75","isInstalled":true}]}
        if (r === 'ANYSIGN4PC_NORMAL') {
            if ( callbackFunc ) {
                callbackFunc(r);
            }
        }
        else {
            _debug('[AnySign체크] 플러그인(ASP)이 설치되어 있지 않습니다! ' + r);
            scutilo.showConfirm("정보", scutilo.getMsg(pspmsg.PSP.C_0094,''), //C_0094: "[인증서] 프로그램이 설치되지 않았습니다.\n프로그램을 설치하시겠습니까?",
                function(result) {
                    if ( result.clickValue) {
                        psp.onMenuClick({"pgmUrl":"PSP791M01"}); //설치화면으로 이동
                    }
                }
            );
        }
    });
}

/**
 * AnySign[Plus] 플러그인관련 스크립트를 로드하고 설치 되었는지 [1회] 체크하며,
 * 콜백이 지정되어 있으면, 해당 콜백함수를 호출(결과를 전달)한다.
 *
 * @param   opts            체크 옵션(실제로 사용하지 않음)
 * @param   callbackFunc    콜백함수(옵션)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.03.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.checkPluginAnySign = function(opt, callbackFunc) {
//    console.log('[AnySign체크] opt :' + JSON.stringify(opt));
    //WebSquare.layer.showProcessMessage("AnySign 파일 로드중입니다.");
    let timerId = 0;
    //@see anySign4PCInterface.js
    AnySignLoad.init( function() {
        //WebSquare.layer.hideProcessMessage();
        AnySign.mAnySignShowImg.showImg = false; // 설치 여부 검증 처리
        AnySign.StartAnySign(true);
        //setTimeout(function() {
            AnySign4PC_installCheck(function(r) {
                _debug('[AnySign체크] anySign: =>', r);
                if ( callbackFunc ) {
                    callbackFunc(r);
                }
//                if (r === 'ANYSIGN4PC_NORMAL') {
//                    if ( callbackFunc ) {
//                        callbackFunc(r);
//                    }
//                }
//                else {
//                    _debug('[AnySign체크] 플러그인(ASP)이 설치되어 있지 않습니다! ' + r);
//                    scutilo.showConfirm("정보", scutilo.getMsg(pspmsg.PSP.C_0094,''), //C_0094: "[인증서] 프로그램이 설치되지 않았습니다.\n프로그램을 설치하시겠습니까?",
//                        function(result) {
//                            if ( result.clickValue) {
//                                psp.onMenuClick({"pgmUrl":"PSP791M01"}); //설치화면으로 이동
//                            }
//                        }
//                    );
//                }
            });
        //}, opt.delay); //플러그인 JS 로드후, delay 밀리초뒤에 체크
    });
};


/**
 * Innorix 플러그인관련 스크립트를 로드하고 설치 되었는지 체크하며,
 * 콜백이 지정되어 있으면, 해당 콜백함수를 호출(결과를 전달)한다.
 *
 * (주의) Innorix의 checkVersion() 함수는 자체적으로 루핑하여 체크하고 있음. 즉, 위 [AnySign, TouchEn]과는 다른 콜백처리가 필요함.
 * (주의) 이 함수가 호출되면, http://127.0.0.1:4033/webpage 를 계속 체크함
 *
 * @param   callback        콜백함수(필수)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.03.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */

pspsoltn.checkPluginInnorix = function(callback) {
    var callbackResult = { "status": false, "message": "" };
    try {
//        innorix.checkVersion(function(result) {
//            callbackResult["status"] = result;  //result == null==false | true;
//            callback(callbackResult);
//        });
        innorix.checkAgentInstalled(function(result) { //debugger
            callbackResult["status"] = result;  //result == null==false | true;
            callback(callbackResult);
        });
    }
    catch(e) {
        callbackResult["message"] = "파일처리 스크립트가 포함되지 않았습니다!"; //화면에서 innorix.js를 포함하지 않은 경우임.
        callback(callbackResult);
    }
};


/**
 * Papyrus의 StreamDocs 플러그인이 설치 되었는지 체크하며,
 * 콜백이 지정되어 있으면, 해당 콜백함수를 호출(결과를 전달)한다.
 *
 * (주의) StreamDocs는 'https://127.0.0.1:14176/version' URL을 참조한다.
 *
 * @param   callback        콜백함수(필수)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.03.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.checkPluginStreamDocs = function(callback) {
    try {
        if ( null!=callback && 'function' == typeof callback ) {
            _streamdocs_callback_func = null;
            _streamdocs_callback_func = callback;
        }
//        var script = document.createElement("script");
//        script.id = "versionCheck";
//        script.type = "text/javascript";
//        script.src = "https://127.0.0.1:14176/version";
//        document.getElementsByTagName("head")[0].appendChild(script);
        _streamdocs_script_elem = null;
        _streamdocs_script_elem = document.createElement("script");
        _streamdocs_script_elem.id = "versionCheck";
        _streamdocs_script_elem.type = "text/javascript";
        _streamdocs_script_elem.src = "https://127.0.0.1:14176/version";
        document.getElementsByTagName("head")[0].appendChild(_streamdocs_script_elem);

        _streamdocs_script_elem.onerror = (error) => {
          //alert("14176/version Error") ; //you will get to know some errors here
            if ( null!=callback ) {
                callback({ "status": false, "message": "PDF 뷰어 플러그인이 설치되지 않았습니다!", });
            }
        }
    }
    catch(e) {
        //["message"] = "파일처리 스크립트가 포함되지 않았습니다!"; //화면에서 ~.js를 포함하지 않은 경우임.
        _error("[#checkPluginStreamDocs] (ERROR)", e);
    }
//    if ( ! included ) {
//        if ( null!=callback ) {
//            callback({ "status": false, "message": "PDF 뷰어 플러그인이 설치되지 않았습니다!", });
//        }
//    }
};

var _streamdocs_script_elem = null;
var _streamdocs_callback_func = null;

/**
 * Papyrus의 StreamDocs 플러그인이 설치 체크결과 이 함수가 콜백으로 호출된다.(함수명 변경불가)
 *
 * (주의) 기존 이 함수에서 문서 출력 처리를 위해, agentPrintSuccess(), agentPrintFail()를 호출하였는데,
 *       차세대는 이 함수가 다시 호출하는 업무쪽 콜백함수에서 처리하도록 함.
 *
 * @param   data    버전체크/문서출력 결과 문자열 (예) 'version:5.0.4.186', 'print:NonPDFFile'
 * @see     (asis) htdocs\WebContent\papyrus\js\papyrusAgent.js#agentCallback(data)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.03.   안종광        [NELS]최초 생성
 *  2023.09.07.   배흥기        version check 추가
 * ============= ============ ==========================
 */
function agentCallback(data) {
    _debug("[#agentCallback] (of StreamDocs) : ", data);
    var results = {
        "status": false, //StreamDocs플러그인(Papyrus Plugin Agent) 설치여부
        "message": "",

    };
    if ( scutilo.isNotEmpty(data) ) {
        var arr = data.split(":"); //ex) ['version', '5.0.4.186']
        if ( null!=arr && 2==arr.length ) {
            results[arr[0]] = arr[1];
            if(pspsoltn.plugins.StreamDocs.version == arr[1]){ // version 확인
                results["status"] = true;
            }

        }
    }
    // (data ex) 'version:5.0.4.186', 'print:NonPDFFile'

    if ( null!=_streamdocs_callback_func ) {
        _streamdocs_callback_func(results)
    }
}


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //


/**
 * 업로드용 이노릭스 컨트롤 객체 생성 옵션을 반환한다.
 *
 * @param   elementId   이노릭스가 바인딩될 (전체)엘리멘트ID (예) '#mf_pfwork_grp_innorix' (or) 'grp_innorix'
 * @return  업로드용 이노릭스 컨트롤 생성 옵션
 * @see     innorox.js
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.21   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.getInrxOption = function(elementId) {
    var eid = elementId.replace("#","");
    var elmId = "#" + (eid.startsWith("mf_pfwork") ? eid : psp.getScopeId() + "_" + eid);
    var inrxOptions = {
        el : elmId,             //'#mf_pfwork_grp_innorix', // 컨트롤 출력 HTML 객체 ID
        agent: false,           // true = Agent 모드, false = HTML5 모드
        transferMode : 'both',  //both 업로드 사용
        boxStyle: "detail1",
        allowType: pspsoltn.ALLOWED_FILE_EXTS,
        addDuplicateFile: false,
        maxFileCount:   pspsoltn.MAX_COUNT_UPLOADABLE,
        maxFileSize:    pspsoltn.MAX_SIZE_MM_FILE, // 문서 파일 100MB까지 첨부가능
        enableDropZone: true,
        skipErrorFile: true,
        useContextMenu: false,
        showFileListHeader: false, // 파일목록 헤더정보
        showGraph : false,
        //showTransferFileStatus: false, //
        //showTransferWindow: false, //
        //skin: "compact",

        //installUrl : '/psp/index.on?m=PSP791M01', //'http://172.25.41.44:20611/install/install.html', // Agent 설치 페이지 // 'http://172.25.40.23:20611/smko/install/install.html'
        installUrl : '/psp/cm/innorix/install.html', //'http://172.25.41.44:20611/install/install.html', // Agent 설치 페이지 // 'http://172.25.40.23:20611/smko/install/install.html'
        uploadUrl : '/smko/smkofile/uploadFilesBySoltn.on', // 업로드 URL
        // 추가기능
        filePermCnt   : pspsoltn.MAX_COUNT_UPLOADABLE,  // 허용파일수
        oneMmFileSize : pspsoltn.MAX_SIZE_MM_FILE,      // 허용하는 멀티미디어 파일 크기
        oneDocFileSize: pspsoltn.MAX_SIZE_DOC_FILE,     // 허용하는 일반파일 크기
    }

    var pdfConvTypes = psp.prpt.getPrpt("psp.convtFile", "psp.convtFile.extension").val||"";
    pspsoltn.PDF_CONV_FILE_EXTS =   pdfConvTypes.toLowerCase().split(',');
//    console.log(`===========convtFile.extension === > ${JSON.stringify(pspsoltn.PDF_CONV_FILE_EXTS)}`);
    return inrxOptions; //Object.assign(_dat, pageinfo, paramObj);
}

/**
 * 업로드용 이노릭스 컨트롤 파일 첨부전 파일정보를 체크한다.
 * 비정상 파일인 경우
 *
 * @param   elementId   이노릭스가 바인딩될 (전체)엘리멘트ID (예) '#mf_pfwork_grp_innorix'
 * @return  업로드용 이노릭스 컨트롤 생성 옵션
 * @see     innorox.js
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.21   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.checkAttachFile = function(objFileInfo, objInnorix) {

    if(!pspsoltn.cmnChkAtfl (objFileInfo, objInnorix)) {
        return false;
    }

    var fileSize = objFileInfo["fileSize"]; // (예) 933888
    var upUrl = objInnorix.getUploadUrl(); // scwin.control.getUploadUrl() == 'http://localhost/smko/smkofile/uploadFilesBySoltn.on'
    upUrl = pspsoltn.replaceSmkoBigUrl(upUrl, fileSize);
    objInnorix.setUploadUrl(upUrl);
    _debug("[#checkAttachFile] fileSize :", fileSize, "/ url :", upUrl);

    return true;
}


/**
 * 공통 업로드용 이노릭스 컨트롤 파일 첨부전 파일정보를 체크한다.
 *
 *
 * @param   elementId   이노릭스가 바인딩될 (전체)엘리멘트ID (예) '#mf_pfwork_grp_innorix'
 * @return  업로드용 이노릭스 컨트롤 생성 옵션
 * @see     innorox.js
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.01.11.   우근석        최초생성
 *  2024.02.13.   우근석        0 byte용량 체크 추가
 *  2024.07.31.   우근석        파일명 특수문자여부 추가
 * ============= ============ ==========================
 */
pspsoltn.cmnChkAtfl = function(objFileInfo, objInnorix) {
    var filePath = objFileInfo["filePath"]; // (예) "첨부파일 업로드 테스트 hwp 파일 01.hwp"
    var fileSize = objFileInfo["fileSize"]; // (예) 933888
    var fname = filePath.substring(1 + filePath.lastIndexOf("\\"));
    var fnext = fname.substring(1 + fname.lastIndexOf(".")).toLowerCase();

    var allowedExts             = [];
    var oneMmFileSize           = pspsoltn.MAX_SIZE_MM_FILE;
    var oneDocFileSize          = pspsoltn.MAX_SIZE_DOC_FILE;
    var fnamePermImprRegExp     = new RegExp(/[\/\\:*?"^<>|=%&]/i);     // 파일명내에 허용되지 않는 특수문자

    // console.log(`pspsoltn.cmnChkAtfl ==============================> `);
    if(objInnorix != undefined &&  objInnorix.option != undefined) {
        if(objInnorix.option.allowType != undefined) {       // 전체파일
            if( $.isArray(objInnorix.option.allowType) ) {
                allowedExts = objInnorix.option.allowType;
            }
            else {
                objInnorix.option.allowType.split(",").forEach(function(val) {
                    val = val.replaceAll(/[^a-zA-Z0-9]/gi, '');
                    allowedExts.push(val);
                });
            }
        }
        if(objInnorix.option.oneMmFileSize != undefined && scutilo.isNotEmpty(objInnorix.option.oneMmFileSize)) {   // 멀티미디어파일
            oneMmFileSize = objInnorix.option.oneMmFileSize;
        }
        if(objInnorix.option.oneDocFileSize != undefined && scutilo.isNotEmpty(objInnorix.option.oneDocFileSize)) { // 일반파일
            oneDocFileSize = objInnorix.option.oneDocFileSize;
        }
    }

    if (fnamePermImprRegExp.test(fname)) {        // W_0309: "<%s>에 특수문자(/, \\, :, *, ?, \", <, >, |, =, %, &)는 입력할 수 없습니다.",
        scutilo.showMsg(scglblo.MSG.WARN, psputils.unclearXss(scutilo.getMsg(pspmsg.PSP.W_0309, "파일명")), function (p) { return false; });
        return false;
    }

    // 허용하는 첨부파일 종류
    if ( ! allowedExts.includes(fnext) ) {
        var msg = scutilo.getMsg(pspmsg.PSP.W_0332, fnext, fname); //W_0332: "파일확장자(<%s>)는 허용되지 않습니다. 파일명 : <%s>",
        scutilo.showMsg(scglblo.MSG.WARN, msg);
        _debug("[#checkAttachFile] [오류] 파일확장자 :", fnext);
        return false;
    }

    // 파일사이즈가 0인 경우 검증 추가
    if(fileSize <= 0) {
        var msg = scutilo.getMsg(pspmsg.PSP.W_0000, '첨부파일 용량이 '+psputils.getByteText(limitsize, 2)+'입니다.'); //W_0000: "첨부파일 용량이 <%s>입니다.,",
        scutilo.showMsg(scglblo.MSG.WARN, msg);
        return false;
    }

    // 허용하는 단일파일 크기
    var limitsize = pspsoltn.isDocFile(fname) ? oneDocFileSize : oneMmFileSize;

    if ( fileSize > limitsize ) {
        var byteTxt = psputils.getByteText(limitsize, 2);
        var msg = scutilo.getMsg(pspmsg.PSP.W_0333, psputils.getByteText(limitsize, 2), "<br>(" + psputils.getByteText(fileSize, 2) + ")"); //W_0333: "파일 크기는 최대 <%s>까지만 허용됩니다.<%s>",
        scutilo.showMsg(scglblo.MSG.WARN, msg);
        _debug("[#checkAttachFile] [오류] 파일크기 :", fileSize, "==", byteTxt, "/ limitsize =", limitsize, "/ 파일확장자 =", fnext);
        return false;
    }
    return true;
}


pspsoltn.canAttachFile = function(filePath) {
    var fname = filePath.substring(1 + filePath.lastIndexOf("\\"));
    var fnext = pspsoltn.getFileExt(fname);

    if ( !pspsoltn.ALLOWED_FILE_EXTS.includes(fnext) ) {
        var msg = scutilo.getMsg(pspmsg.PSP.W_0332, fnext, fname); //W_0332: "파일확장자(<%s>)는 허용되지 않습니다. 파일명 : <%s>",
        scutilo.showMsg(scglblo.MSG.WARN, msg);
        return false;
    }
    return true;
}

pspsoltn.checkUploadUrl = function(filesize, objInnorix) {
    var upUrl = objInnorix.getUploadUrl(); // scwin.control.getUploadUrl() == 'http://localhost/smko/smkofile/uploadFilesBySoltn.on'
//    if ( filesize > this.MAX_NORMAL_FILE ) {
//        upUrl = upUrl.replace("/smko/", "/smkobig/");
//    }
//    else {
//        upUrl = upUrl.replace("/smkobig/", "/smko/");
//    }
    upUrl = pspsoltn.replaceSmkoBigUrl(upUrl, filesize);
    objInnorix.setUploadUrl(upUrl);
    _debug("[soltn#checkUploadUrl] filesize :", filesize, "/ url :", upUrl);
    return upUrl;
}

// 파일확장자(소문자)를 반환 // (예) "첨부파일 업로드 테스트 hwp 파일 01.hwp" to "hwp"
pspsoltn.getFileExt = function(fileName) {
    if ( scutilo.isEmpty(fileName) || 0>fileName.indexOf(".") ) { return "";}
    var ext = null;
    try {
        ext = fileName.substring(1 + fileName.lastIndexOf(".")).toLowerCase(); //hwp
    }
    catch(e) {
        ext = "";
        _error("[soltn#getFileExt] fileName :", fileName, "/ message :", e.message);
    }
    return ext; //txt(소문자) (or) 오류시 ""
}

// 일반 서식 파일이면 true
pspsoltn.isDocFile = function(fileName) {
    if ( scutilo.isEmpty(fileName) ) { return null; }
    var fnext = pspsoltn.getFileExt(fileName);
    return pspsoltn.ALLOWED_DOC_FILE_EXTS.includes(fnext);
}

// 멀티미디어 파일이면 true
pspsoltn.isMmFile = function(fileName) {
    if ( scutilo.isEmpty(fileName) ) { return null; }
    var fnext = pspsoltn.getFileExt(fileName);
    return pspsoltn.ALLOWED_MM_FILE_EXTS.includes(fnext);
}

// 업로드 가능한 파일크기이면 true : 일반파일 (20M까지), 멀티미디어파일 (100M까지)
pspsoltn.isAllowedFileSize = function(fileSize, fileName) {
    var isMmFile = pspsoltn.isMmFile(fileName);
    if (true==isMmFile) {
        return pspsoltn.MAX_SIZE_MM_FILE > fileSize;
    }
    return pspsoltn.MAX_SIZE_DOC_FILE > fileSize;
}

// 파일유형에 따라 최대 업로드 가능한 파일크기를 반환 : 일반파일 (20M까지), 멀티미디어파일 (100M까지)
pspsoltn.getMaxUploadableSizeByFileType = function(fileName) {
    var isMmFile = pspsoltn.isMmFile(fileName);
    return true==isMmFile ? pspsoltn.MAX_SIZE_MM_FILE : pspsoltn.MAX_SIZE_DOC_FILE;
}


/**
 * 업로드용 이노릭스 컨트롤 객체 생성하고, 디폴트 이벤트 핸들러 설정.
 *
 * 1. 객체 생성
 * 2. 파일선택 전처리 : 허용할 파일확장자 필터
 * 3. 파일선택 후처리 : (업로드)
 * 4. 업로드 완료 : 전체 파일크기 표시
 * 5. 업로드 오류
 *
 * (참고) 각 업무화면에서 추가적인 이벤트 처리가 필요한 경우,
 * 이 pspsoltn.initInrx() 로 반환된 객체에서 해당 이벤트를 재정의 하여 사용
 *
 * (사용예 예, @see PSP000M03.xml)
 *
 * var btnFileDelHeaderObj = psp.componentById("grdAtchFile_btnFileDel", "pfwork");
 * var fileSizeDispObj = $(btnFileDelHeaderObj).children()[0];
 * scwin.control = pspsoltn.initInrx('#mf_pfwork_grp_innorix', dlt_gvfiles, fileSizeDispObj);
 *
 * scwin.control.on('afterAddFiles', function(files) {
 *     //각 화면에서 재정의하여 사용함.
 * }
 *
 *
 * @param   elemId  이노릭스가 바인딩될 (전체)엘리멘트ID (예) '#mf_pfwork_grp_innorix'
 * @param   dltObj  업로드된 파일정보가 저장되는 데이터리스트 객체
 * @param   fileSizeDispObj  업로드후 전체 파일사이즈를 표시할 객체
 * @param   inrxOption  이노릭스를 생성할 경우 필요한 옵션 - 별도처리를 위한

 * @return  업로드용 이노릭스 컨트롤 객체
 * @see     PSP000M03.xml
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.24   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.initInrx = function(elemId, dltObj, fileSizeDispObj, inrxOption) {
    var isInnorixIncluded = false;
    try {
        if ( ! innorix ) {
            _error("[soltn#initInrx] can NOT load innorix!");
        }
        isInnorixIncluded = true;
    }
    catch(e) {
        isInnorixIncluded = false;
    }
    if ( ! isInnorixIncluded ) {
        scutilo.showMsg("오류", "파일처리 객체를 로드하지 못하였습니다!"); //, function(p) { return false; });
        return null;
    }

    // 외부에서 이노릭스 옵션을 줄 경우 처리방안
    if(!inrxOption) {
        inrxOption = pspsoltn.getInrxOption(elemId);
    }

    if(scutilo.isNotEmpty(inrxOption.allowType)) {
//        console.log(`===================> ${inrxOption.allowType}`);
        if($.isArray(inrxOption.allowType)) {
            inrxOption.allowExtension = inrxOption.allowType;
        }
        else {
            inrxOption.allowExtension = inrxOption.allowType.replaceAll(/[\s\"]/g, '').split(',');
        }
    }

    // #1. 업로드용 이노릭스 컨트롤 객체 생성
    var _innoControl = innorix.create(inrxOption);
    _innoControl.setSize("99.5%", "120px"); //(생성시 설정안됨) boxHeight: 250,  boxWidth: "100%",
    // #2. 파일추가 전처리 이벤트 핸들러 : 파일상자에 파일을 추가하기 전 체크로직
    _innoControl.on('beforeAddFile', function(p) {
//        console.log(`===================beforeAddedFile `);
        _debug("[soltn#initInrx] before :", p);
        // 공통파일 검증
        if(!pspsoltn.cmnChkAtfl(p, _innoControl)) {
            return false;
        }
        var fpath = p.filePath;
        var fname = fpath.substring( 1+fpath.lastIndexOf("\\") );
        var fnext = fname.substring( 1+fname.lastIndexOf(".") ).toLowerCase();

        if(dltObj.getMatchedIndex('clientFileName', fname).length > 0) {
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0335, `<br>(${fname})`), function(p) {return false;});
            return false;
        }

        // 멀티미디어 파일은 단건만 등록가능함
        if(pspsoltn.isMmFile(fname)) {
            dltObj.setColumnFilter({
                type: 'func',
                colIndex: 'clientFileName',
                key: function(cellData, tmpParam, rowIdx) {
                    return pspsoltn.isMmFile(cellData);
                },
                condition: 'and'
            });
            if( dltObj.getRowCount() > 0) {
                dltObj.clearFilter();
                scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0256), function(p) {return false;});
                return false;
            }
            dltObj.clearFilter();
        }
        var filePermCnt = inrxOption.filePermCnt;

        if(dltObj.getRowCount() >= filePermCnt) {   // 기존에 등록한 값이 허용 수 보다 같거나 많으면
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0212,  filePermCnt), function(e) {
                return false;
            });
            return false;
        }
        // 단일파일을 위한 처리
        var fileSz = dltObj.getColData('fileSize').reduce((acc, curr) => { return acc+curr}, 0);

        if(fileSz > inrxOption.maxFileSize) {
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0125, psputils.getByteText(inrxOption.maxFileSize, 2)), function(p) {return false;});
            return false;
        }
    });

    // #3. 파일추가 후처리 이벤트 핸들러 : 파일상자에 파일을 추가하기 후 처리할 내용, (디폴트) 파일을 바로 업로드함
    _innoControl.on('afterAddFiles', function(files) {

//        console.log(`=================> ${JSON.stringify(files)}`);
        var fileCurrCnt = files.length + dltObj.getRowCount();
        var filePermCnt = _innoControl.option.filePermCnt;
        // 한번에 등록 가능한 수를 검증
        if(fileCurrCnt > filePermCnt) { // 허용가능한 수보다 많으면,
            fileCurrCnt = filePermCnt - dltObj.getRowCount();

            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0354,  filePermCnt, fileCurrCnt), function(e) {

            });
            // 컨트롤에서 파일 삭제
            for(var idx = files.length-1; idx >= fileCurrCnt; idx--) {
                _innoControl.removeFileByIndex(idx);
            }
            // 올리는 파일에서 삭제
            files.splice(0, fileCurrCnt);
        }

        var oneDocFileSize  = pspsoltn.MAX_SIZE_DOC_FILE;
        if(_innoControl.option.oneDocFileSize != undefined && scutilo.isNotEmpty(_innoControl.option.oneDocFileSize)) { // 일반파일
            oneDocFileSize = _innoControl.option.oneDocFileSize;
        }

        var currFileSz  = 0;
        var compSize    = 0;
        // 파일크기에 따른 업로드URL
        for(var idx=0, len=files.length; idx < len; idx++) {
//            if(files[idx].fileSize > pspsoltn.MAX_NORMAL_FILE) {
//                files[idx].uploadUrl =  files[idx].uploadUrl.replace("/smko/", "/smkobig/");
//            }
//            else {
//                files[idx].uploadUrl =  files[idx].uploadUrl.replace("/smkobig/", "/smko/");
//            }
            if(files[idx].fileSize > compSize) {
                compSize = files[idx].fileSize;
            }
            currFileSz += files[idx].fileSize;
        }
        pspsoltn.checkUploadUrl(compSize, _innoControl);
//        console.log(`====================> URL : ${_innoControl.getUploadUrl()},   FILE_SIZE : ${compSize}`);
        // 한번에 등록 가능한 파일 사이즈
        var fileSz = dltObj.getColData('fileSize').reduce((acc, curr) => { return acc+curr}, 0);
        fileSz = fileSz + currFileSz;
//        console.log(`====================> fileSz : ${fileSz}`);
        if(fileSz > _innoControl.option.maxFileSize) {
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0125, psputils.getByteText(_innoControl.option.maxFileSize, 2)), function(p) {return false;});
            _innoControl.removeAllFiles();
            return false;
        }

        // 시스템에 등록 가능한 파일 사이즈
        var isSucc = pspsoltn.getElpUserByAtflSz(fileSz);

        if(isSucc) {
            _innoControl.upload(); //(디폴트) 파일을 바로 업로드함
        }
        else {
            _innoControl.removeAllFiles();
            return false;
        }
    });

    // #4. 업로드 완료 이벤트 핸들러 : 업로드 완료후, 전체 파일사이즈 등 표시
    _innoControl.on('uploadComplete', function (p) {
        _debug("[soltn#initInrx] uploadComplete :", p);
        var files       = p.files;
        var currSize    = dltObj.getRowCount();
        var totalSize   = 0;

        for (var i = 0; i < files.length; i++ ) {
            _debug("[soltn#initInrx] uploadComplete :", i, "(파일정보)", files[i]);
            var rowdata0 = {
                "transferID"    : p.transferID,
                "fileSizeTxt"   : psputils.getByteText(files[i].fileSize, 2)
            };
            var rowdata = Object.assign({}, rowdata0, files[i]); //$.extend(rowdata, files[i]);
            totalSize += files[i].fileSize;
            var rowidx = i+currSize;

            dltObj.insertRow(rowidx);
            dltObj.setRowJSON(rowidx, rowdata, true);
            _debug("[soltn#initInrx] uploadComplete : i=", i, ", 행인덱스 =",  rowidx, ", (업로드정보)", dltObj.getRowJSON(rowidx));
        }
        _debug("[soltn#initInrx] uploadComplete : totalSize", totalSize);

        //#scwin.setTotalFileSizeText();
        if ( null != fileSizeDispObj ) {
            var totalSize2 = 0;
            for(var i = 0; i < dltObj.getRowCount(); i++) {
                var rowdata = dltObj.getRowJSON(i);
                totalSize2 += rowdata["fileSize"];
            }
            fileSizeDispObj.textContent = psputils.getByteText(totalSize2, 1);
        }
        _innoControl.removeAllFiles(); //업로드 완료후, 파일상자의 파일들은 삭제함

        //if ( scutilo.isEmpty(ibxDocNm.getValue()) ) {
        //    ibxDocNm.focus();
        //}
    });

    // #5. 업로드 오류 이벤트 핸들러 : 오류시 처리 핸들러
    _innoControl.on('uploadError', function(p) {
        _error("[soltn#initInrx] uploadError : [파일전송오류]", p);
        _innoControl.transferCancel();      // 전송 취소
        _innoControl.closeTransferWindow(); // 전송창 닫기
        _innoControl.removeAllFiles();      // 파일상자의 파일들은 삭제함
        dltObj.removeAll();                 // 파일업로드 된것을 삭제한다.
        var files = p.files;
        var strErrMsg = "";
        for (var i = 0; i < f.length; i++ ) {
            if (files[i].errorMessage !== undefined)
            strErrMsg += "\n" + files[i].errorMessage; //<br>
        }

        var m = "업로드 중 에러가 발생했습니다!";
            m+= strErrMsg;
        scutilo.showMsg("파일확인", m, function(p) { return false; });
    });

    return _innoControl;
}

pspsoltn.redefine = function(_innoControl, eventName, func) {
    if ( null==_innoControl ) {
        _error("[soltn#edefineInrx] innrix object is null!");
        return false;
    }
    if ( scutilo.isEmpty(eventName) ) {
        _error("[soltn#edefineInrx] event name is empty!");
        return false;
    }
    if ( null==func ) {
        _error("[soltn#edefineInrx] handler function is null!");
        return false;
    }

}


/**
 * 다운로드용 이노릭스 컨트롤 객체 생성하고, 디폴트 이벤트 핸들러 설정.
 * (참고) 파일업로드후 EDMS 등록하면, smko 임시파일이 삭제됨.
 * (참고) 이 다운로드 처리는 EDMS 등록전에만 가능함.
 *
 * 1. 객체 생성
 * 2. 객체로드 완료시
 * 3. 다운로드 완료시
 *
 * (사용예 예, @see PSP000M03.xml)
 *
 * scwin.ctrl4dl = pspsoltn.initInrxDn('#mf_pfwork_grp_innorix_dl', serverFilePath, serverFileName);
 * setTimeout(() => scwin.ctrl4dl.download(), 500);
 *
 *
 * @param   elemId  다운로드이노릭스가 바인딩될 (전체)엘리멘트ID (예) '#mf_pfwork_grp_innorix_dl'
 * @param   serverFilePath  서버파일경로(문자열)
 * @param   serverFileName  서버파일명(문자열)
 * @param   {boolean} isCallDownload 초기화 완료 후 다운로드 바로 호출할 것인지 여부 (기본값: false)
 * @param
 * @return  다운로드용 이노릭스 컨트롤 객체
 * @see     PSP000M03.xml
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.24   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.initInrxDn = function(elemId, serverFilePath, serverFileName, isCallDownload) {
    var isInnorixIncluded = false;
    try {
        if ( ! innorix ) {
            _error("[soltn#initInrxDn] can NOT load innorix!");
        }
        isInnorixIncluded = true;
    }
    catch(e) {
        isInnorixIncluded = false;
    }
    if ( ! isInnorixIncluded ) {
        scutilo.showMsg("오류", "파일처리 객체를 로드하지 못하였습니다!"); //, function(p) { return false; });
        return null;
    }

    var downfiles = [];
    var svrDir = serverFilePath.replace(serverFileName, "");
    //_debug("[soltn#initInrxDn] svrDir :", svrDir);
    _debug("[soltn#initInrxDn] serverFileName :", serverFileName);

    var fileinfo = {
        "printFileName": serverFileName,
        "downloadUrl": "/smko/smkofile/downloadFilesBySoltn.on?fileNm=" + serverFileName + "&filePath=" + svrDir
    };
    downfiles.push(fileinfo);
    _debug("[soltn#initInrxDn]", fileinfo);

    // #1. 다운로드 객체 생성
    _innoControlDn = innorix.create({
        el : elemId, // 컨트롤 출력 HTML 객체 ID
        agent: false, // true = Agent 모드, false = HTML5 모드
        transferMode : 'download', //both 업로드 사용
        installUrl : '/psp/cm/innorix/install.html',//'http://172.25.41.44:20611/smko/install/install.html', // Agent 설치 페이지
        isHighSpeed: true,
    });
    _innoControlDn.setSize("99.5%", "120px"); //(생성시 설정안됨) boxHeight: 250,  boxWidth: "100%",

    // #2. 객체로드 완료시
    _innoControlDn.on('loadComplete', function (p) { // 다운로드 파일 추가
        _innoControlDn.presetDownloadFiles(downfiles);
        if (isCallDownload === true) {
        	_innoControlDn.download(); //다운로드 실행
        }
    });

    // #3. 다운로드 완료시
    _innoControlDn.on('downloadComplete', function (p) { // 다운로드 전송완료 이벤트 처리
        _debug("[soltn#initInrxDn] downloadComplete :", p);
        //scwin.ctrl4dl = null; //scwin.ctrl4dl.destory();
    });
    return _innoControlDn;
}

/**
 * nas에 업로드된 파일을 pdf컨버팅및 edms에 등록하고 후처리 정보를 등록한다.
 *
 * 1. nas 업로드된 파일을 EDMS로 전송한다.
 * 2. EDMS에 등록된 파일의 정보를 DB에 저장한다.
 *
 * @param  {dmaAtflInf  : 첨부파일 기본정보,
 *          dltObj      : 첨부파일목록,
 *          pdfConvYn   : PDF변환 여부
 *          isSaveYn    : 기본저장여부
 *          fnSuccess   : 콜백함수,
 *          fnErr       : 에러시 함수}
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.08.02.   우근석       [NELS]최초 생성
 *  2024.02.07.   우근석       PNG,GIF 확장자 제거 삭제
 * ============= ============ ==========================
 */
pspsoltn.fileUpload = function(dmaAtflInf, dltObj, pdfConvYn, isSaveYn, fnSuccess, fnErr, isExtPdfYn) {

    isExtPdfYn = scutilo.isEmpty(isExtPdfYn) ? "N":isExtPdfYn;
    // 실행기능
    var fnUpload = function () {
        var elpEcdocNo      = dmaAtflInf.elpEcdocNo;        //  소송포털전자문서번호
        var atchDocmtKndCd  = dmaAtflInf.atchDocmtKndCd;    //  첨부서류종류
        var elpUserId       = dmaAtflInf.elpUserId;         //  소송포털사용자
        var frameId         = dmaAtflInf.frameId;           //  프레임ID

        var sScopeId        = psp.getScopeId(frameId);

        dmaAtflInf.atchDocmtRegMthdCd = dmaAtflInf.atchDocmtRegMthdCd || "1";
//        var sPdfTrgt        = psp.prpt.getPrpt("psp.convtFile", "psp.convtFile.extension"); // PDF변환대상
//        var sPdfConvTrgt    = sPdfTrgt.val.split(",").join("|");
//        var sPdfTrgt        = "hwp,hwpx,doc,docx,xls,xlsx,txt,bmp,jpg,jpeg,gif,tif,tiff,png";
        var sPdfConvTrgt    = pspsoltn.PDF_CONV_FILE_EXTS.join("|");
//        console.log(`===============fileUpload > ${sPdfConvTrgt}`);
        // PDF변환 요청
        var dltPdfConvReqObj = psp.createDlt([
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
            { "dataType":"text",   "id":"userId",                  "name":"작성요청자ID" },
            { "dataType":"text",   "id":"docIssuNo",               "name":"문서발급번호" }],
            "dlt_convReq", sScopeId);

        // PDF변환 응답
        var dltPdfConvResObj = psp.createDlt([
            { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
            { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
            { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
            { "dataType":"text",   "id":"fileEdmsDocId",           "name":"파일EDMS문서ID" },
            { "dataType":"text",   "id":"fileNm",                  "name":"파일명" },
            { "dataType":"text",   "id":"fileSz",                  "name":"파일크기" },
            { "dataType":"text",   "id":"fileUnqNo",               "name":"파일유일번호" },
            { "dataType":"text",   "id":"fileHashVal",             "name":"파일해쉬값" },
            { "dataType":"number", "id":"docPageCnt",              "name":"문서장수" },
            { "dataType":"text",   "id":"docIssuNo",               "name":"문서발급번호" }],
            "dlt_convRes", sScopeId);

        // 파일목록정보 -- 임시저장 정보
        var dltFileSaveInf = psp.createDlt([
            { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
            { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
            { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
            { "dataType":"text",   "id":"elpUserId",               "name":"소송포털사용자ID" },
            { "dataType":"text",   "id":"atchDocmtNm",             "name":"첨부서류명" },
            { "dataType":"text",   "id":"atchDocmtKndCd",          "name":"첨부서류종류코드" },
            { "dataType":"text",   "id":"atchDocmtRegMthdCd",      "name":"첨부서류등록방법코드" },
            { "dataType":"text",   "id":"atflEdmsDocId",           "name":"첨부파일EDMS문서ID" },
            { "dataType":"text",   "id":"atflHshVal",              "name":"첨부파일해쉬값" },
            { "dataType":"text",   "id":"atflNm",                  "name":"첨부파일명" },
            { "dataType":"text",   "id":"atflSz",                  "name":"첨부파일사이즈" },
            { "dataType":"text",   "id":"atflConvTrgtYn",          "name":"첨부파일변환대상여부" },
            { "dataType":"text",   "id":"convAtflEdmsDocId",       "name":"변환첨부파일EDMS문서ID" },
            { "dataType":"text",   "id":"convAtflHshVal",          "name":"변환첨부파일해쉬값" },
            { "dataType":"text",   "id":"convAtflNm",              "name":"변환첨부파일명" },
            { "dataType":"text",   "id":"convAtflSz",              "name":"변환첨부파일사이즈" },
            { "dataType":"number", "id":"docPageCnt",              "name":"문서장수" },
            { "dataType":"text",   "id":"docIssuNo",               "name":"문서발급번호" }],
            "dlt_tmpAtfl", sScopeId);


        // fnErr가 입력되어 있는지 확인 후 없으면 기본function으로 생성한다.
        if(fnErr === undefined ) {
            var fnErr = function () {
                WebSquare.layer.hideProcessMessage();
                scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "첨부파일 등록")); //처리중오류가 발생하였습니다.
                dltObj.removeAll();
            }
        }
        // EDMS파일을 전송한다.
        var fnEdmsUpload = function () {
            psputils.regEdms(elpUserId, dltObj.getAllJSON(), function(edmsFileLst) {
                var isPdfTrgtYn  = false;

                if(edmsFileLst.length > 0) {
                    for(var idx = 0, len = edmsFileLst.length; idx < len; idx++ ) {
                        var fileObj     = edmsFileLst[idx];
                        var fileNm      = fileObj.fileNm;
                        var fileExt     = fileNm.substring(fileNm.lastIndexOf('.') + 1).toLowerCase();
                        var atflTrgtYn  = fileExt.match(sPdfConvTrgt) ? "Y" : "N";
                        var docIssuNo   = "";

                        if(fileObj.docIssuNo != undefined ) {
                            docIssuNo = fileObj.docIssuNo;
                        }

                        if(atflTrgtYn == "Y") {
                            isPdfTrgtYn = true;
                        }
                        dltFileSaveInf.insertJSON(idx, [{
                            "elpEcdocNo"     : elpEcdocNo,                   // 소송포털 전자문서번호
                            "atchDocmtNm"    : fileObj.docNm,
                            "atchDocmtKndCd" : atchDocmtKndCd,
                            "atflEdmsDocId"  : fileObj.fileEdmsDocId,        // 첨부파일EDMSID
                            "atflHshVal"     : fileObj.fileHashVal,
                            "atflNm"         : fileObj.fileNm,
                            "atflSz"         : fileObj.fileSz,
                            "docPageCnt"     : fileObj.docPageCnt,
                            "elpUserId"      : elpUserId,
                            "atflConvTrgtYn" : atflTrgtYn,
                            "docIssuNo"      : docIssuNo
                        }]);
                    }

                    if(pdfConvYn == "Y" && isPdfTrgtYn) {
                        fnConvertPdf();
                    }
                    else {
                        fnSaveInf();
                    }
                }
                else {
                    fnErr.call(null);
                }
            },
            function(resObj) {
                dltObj.removeAll();
            });
        }

        // PDF변환이 필요한 파일을 PDF로 변환한다.
        var fnConvertPdf = function () {
            // WebSquare.layer.showProcessMessage(scutilo.getMsg(pspmsg.PSP.I_0000, "첨부파일을 등록중입니다."));
            dltPdfConvReqObj.removeAll();
            var jdx = 0;
            for(var idx=0, len=dltFileSaveInf.getRowCount(); idx < len; idx++) {
                var fileObj = dltFileSaveInf.getRowJSON(idx);

                if(fileObj.atflConvTrgtYn == "Y") {
                    var fileNm  = fileObj.atflNm;
                    fileNm      = fileNm.replace(/\s/g, "_");                   // 공백을 허용하지 않음
//                    fileNm      = fileNm.replace(/(.png|.gif)$/, '');           // PNG/GIF 제거
                    fileNm      = fileNm.substring(0, fileNm.lastIndexOf('.')); // 확장자 제거

                    dltPdfConvReqObj.insertJSON(jdx++, [{
                        "jobKind"        : "PSP",                        // EDMS등록 시스템코드
                        "fileEdmsDocId"  : fileObj.atflEdmsDocId,        // 첨부파일EDMSID
                        "pdfConvFileNm"  : fileNm + ".pdf",
                        "userId"         : elpUserId
                    }]);
                }
            }

            if(dltPdfConvReqObj.getRowCount() > 0) {
                var convUrl = "/smko/smkofile/convertPdfFiles.on";
                var maxSize = 0;
                for(var idx = 0, len = dltPdfConvResObj.getRowCount(); idx < len; idx++) {
                    if(dldltPdfConvReqObj.gegetCellData(idx, "atflSz") >= maxSize) {
                        maxSize = dldltPdfConvReqObj.gegetCellData(idx, "atflSz");
                    }
                }
                convUrl = pspsoltn.replaceSmkoBigUrl(convUrl, maxSize);
                com.executeSubmission(
                        psp.createSbm({
                            "mode"               : "asynchronous",
                            "processMsg"         : "PDF변환대상파일을 변환하는 중입니다.",     // 메시지문자열
                            "submitErrorHandler" : fnErr
                        },
                        "sbm_convertPdfFiles",
                        "data:json, {'id':'dlt_convReq','key':'dlt_convertPdfFiles'}",          // 요청
                        "data:json, {'id':'dlt_convRes','key':'data.dlt_convertPdfFilesRes'}",  // 응답
                        convUrl,
                        sScopeId,
                        function(e){
                            for(var idx = 0, len = dltPdfConvResObj.getRowCount(); idx < len; idx++) {
                                var reqFileObj = dltPdfConvReqObj.getRowJSON(idx);
                                var resFileObj = dltPdfConvResObj.getRowJSON(idx);

                                var objs= dltFileSaveInf.getMatchedIndex("atflEdmsDocId", reqFileObj.fileEdmsDocId);

                                dltFileSaveInf.setCellData(objs[0], "convAtflEdmsDocId",    resFileObj.fileEdmsDocId);
                                dltFileSaveInf.setCellData(objs[0], "convAtflNm",           resFileObj.fileNm);
                                dltFileSaveInf.setCellData(objs[0], "convAtflHshVal",       resFileObj.fileHashVal);
                                dltFileSaveInf.setCellData(objs[0], "convAtflSz",           resFileObj.fileSz);
                                dltFileSaveInf.setCellData(objs[0], "docPageCnt",           resFileObj.docPageCnt);
                            }
                            fnSaveInf();
                        }));
            }
            else {
                fnSaveInf();
            }
        }
        //
        var fnSaveInf = function() {
            var dltFile = dltFileSaveInf.getAllJSON();
            dltFileSaveInf.removeAll();
            dltPdfConvReqObj.removeAll();
            dltPdfConvResObj.removeAll();
            if(isSaveYn !== "N") {
                pspsoltn.fnRegAtchDocmt(dmaAtflInf, dltFile, fnSuccess, fnErr);
            }
            else {
                if ( null!=fnSuccess && 'function' == typeof fnSuccess ) {
                    fnSuccess.call(this, dltFile);
                }
            }
        }
        if(dmaAtflInf.atchDocmtRegMthdCd == "1") {
            fnEdmsUpload();
        }
        else {
            dltFileSaveInf.setJSON(dltObj.getAllJSON);
            fnSaveInf();
        }
    }
    // WebSquare.layer.showProcessMessage(scutilo.getMsg(pspmsg.PSP.I_0000, "첨부파일을 등록중입니다."));
    if(scutilo.isEmpty(isExtPdfYn) || isExtPdfYn === "N") {
        pspsoltn.fnPdfValidate(dltObj, function () {
            fnUpload();
        });
    }
    else {
        pspsoltn.fnPdfExtractTxtYn(dltObj, function () {
            fnUpload();
        });
    }
};


/**
 *
 * @param  {edmsFileIds : 첨부파일EDMS_ID,
 *          elpUserId   : 사용자ID,
 *          scopeId     : 화면스코프ID,
 *          callback    : 콜백함수,
 *          fnErr       : 에러시 함수}
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.08.07.   우근석       [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.deleteAtch = function(oFileEdmsDocId, elpUserId,  scopeId, callback, fnErr) {
    if ( ! $.isArray(oFileEdmsDocId) ) {
        oFileEdmsDocId = [oFileEdmsDocId];
    }
    psputils.delEdms(elpUserId, oFileEdmsDocId, callback);
};


/**
 * WAS에 있는 파일을 삭제한다.
 *
 * @param  {serverFilePath : 서버파일경로}
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.08.10.    우근석       [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.deleteFileOnServer = function(filePath) {
    var param = {
            "serverFilePath" : filePath
    };

    com.executeAjax({
      action: "/psp/pspcom/deleteFileOnServer.on",
      requestData: JSON.stringify({
          "dma_fileInf" : param
      }),
      mode: "synchronous",
      mediatype: "application/json",
      method: "POST",
      processMsg : "임시파일을 삭제하고 있습니다.", // 메시지문자열
      success: function (_data) {
//          console.log(_data);
      },
      error: function (e) {
          console.error(e);
      },
    });
};


/**
 * StreamDocs 뷰어 빈화면 URL
 *
 * @param
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.09.06.    배흥기       [NELS]최초 생성
 *  2024.01.09.    배흥기       도메인 현행화
 *  2025.02.27.    백인호       IOS croos 문제 해결위해 psputils함수로 환경 판단
 * ============= ============ ==========================
 */
pspsoltn.selectInitUrl = function() {
	debugger;
    if (psputils.isLocal()) { //localhost
        streamDocsInitUrl = "https://ntpvo-psp.scourt.go.kr/streamdocs/view/sd"
    }
    else if(psputils.isDev()) { //dev
        streamDocsInitUrl = "https://ntpvo-psp.scourt.go.kr/streamdocs/view/sd"
    }
    else if(psputils.isStag()) { //stag
        streamDocsInitUrl = "https://nvpvo-psp.scourt.go.kr/streamdocs/view/sd"
    }
    else { //운영
        streamDocsInitUrl = "https://pvo-psp.scourt.go.kr/streamdocs/view/sd"
    }
    return streamDocsInitUrl;
};


/**
 * 일반대상파일을 PDF로 변환후 변환정보를 저장한다.
 *
 * 1. PDF변환이 필요한 파일은 PDF로 변환한다.
 * 2. PDF변환 정보를 수정한다.
 *
 * @param  {dmaAtflInf: 첨부파일 기본정보, dltObj: 첨부파일목록, fnSuccess : 콜백함수, fnErr : 에러시 함수, 변환여부}
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.09.25.   우근석       [NELS]최초 생성
 *  2023.10.05.   우근석       PDF변환시 파일 확장자 제거
 *  2024.02.07.   우근석       PNG, GIF 확장자 제거 삭제
 * ============= ============ ==========================
 */
pspsoltn.pdfConvert = function(dmaAtflInf, dltObj, fnSuccess, fnErr) {

    var elpEcdocNo      = dmaAtflInf.elpEcdocNo;        //  소송포털전자문서번호
    var elpUserId       = dmaAtflInf.elpUserId;         //  소송포털사용자
    var frameId         = dmaAtflInf.frameId;           //  프레임ID

    var sScopeId        = psp.getScopeId(frameId);

    var dmaResult = psp.createDma([
        { "dataType":"text",   "id":"respCode",                "name":"결과코드" },
        { "dataType":"text",   "id":"respMesg",                "name":"결과내용" }],
        "dma_response", sScopeId);

    // PDF변환 요청
    var dltPdfConvReqObj = psp.createDlt([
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
        { "dataType":"text",   "id":"userId",                  "name":"작성요청자ID" },
        { "dataType":"text",   "id":"docIssuNo",               "name":"문서발급번호" }],
        "dlt_convReq", sScopeId);

    // PDF변환 응답
    var dltPdfConvResObj = psp.createDlt([
        { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
        { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
        { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
        { "dataType":"text",   "id":"fileEdmsDocId",           "name":"파일EDMS문서ID" },
        { "dataType":"text",   "id":"fileNm",                  "name":"파일명" },
        { "dataType":"text",   "id":"fileSz",                  "name":"파일크기" },
        { "dataType":"text",   "id":"fileUnqNo",               "name":"파일유일번호" },
        { "dataType":"text",   "id":"fileHashVal",             "name":"파일해쉬값" },
        { "dataType":"number", "id":"docPageCnt",              "name":"문서장수" },
        { "dataType":"text",   "id":"docIssuNo",               "name":"문서발급번호" }],
        "dlt_convRes", sScopeId);

    // 파일목록정보
    var dltFileSaveInf = psp.createDlt([
        { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
        { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
        { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
        { "dataType":"text",   "id":"elpUserId",               "name":"소송포털사용자ID" },
        { "dataType":"text",   "id":"atchDocmtNm",             "name":"첨부서류명" },
        { "dataType":"text",   "id":"atchDocmtKndCd",          "name":"첨부서류종류코드" },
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
        { "dataType":"number", "id":"docPageCnt",              "name":"문서장수" },
        { "dataType":"text",   "id":"docIssuNo",               "name":"문서발급번호" }],
        "dlt_atchfiles", sScopeId);

    // fnErr가 입력되어 있는지 확인 후 없으면 기본function으로 생성한다.
    if(fnErr === undefined ) {
        var fnErr = function () {
            scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, "PDF변환")); //처리중오류가 발생하였습니다.
        }
    }
    WebSquare.layer.showProcessMessage(scutilo.getMsg(pspmsg.PSP.I_0000, "PDF변환대상파일을 변환하는 중입니다."));
    // PDF변환이 필요한 파일을 PDF로 변환한다.
    var fnConvertPdf = function (dltLst) {
        dltPdfConvReqObj.removeAll();
        var compSz = 0;
        for(var idx = 0, len = dltLst.length; idx < len; idx++ ) {
            var fileObj = dltLst[idx];
            var fileNm  = fileObj.atflNm;
            fileNm      = fileNm.replace(/\s/g, "_");                   // 공백을 허용하지 않음
//            fileNm      = fileNm.replace(/(.png|.gif)$/, '');           // PNG/GIF 제거
            fileNm      = fileNm.substring(0, fileNm.lastIndexOf('.')); // 확장자 제거
            var docIssuNo = "";
            if(fileObj.docIssuNo != undefined ) {
                docIssuNo = fileObj.docIssuNo;
            }
            if(compSz < fileObj.atflSz) {
                compSz = fileObj.atflSz;
            }

            dltPdfConvReqObj.insertJSON(idx, [{
                "elpEcdocNo"            : fileObj.elpEcdocNo,           // 소송포털전자문서번호
                "elpEcdocAtchDocmtSeq"  : fileObj.elpEcdocAtchDocmtSeq, // 소송포털전자문서첨부서류순번
                "elpEcdocAtflSeq"       : fileObj.elpEcdocAtflSeq,      // 소송포털전자문서첨부파일순번
                "jobKind"               : "PSP",                        // EDMS등록 시스템코드
                "fileEdmsDocId"         : fileObj.atflEdmsDocId,        // 첨부파일EDMSID
                "pdfConvFileNm"         : fileNm + ".pdf",
                "docIssuNo"             : docIssuNo,                    // 문서발급번호
                "userId"                : elpUserId
            }]);
        }


        var url = "/smko/smkofile/convertPdfFiles.on";
        url = pspsoltn.replaceSmkoBigUrl(url, compSz);
        com.executeSubmission(
                psp.createSbm({
                    "processMsg"         : "PDF변환대상파일을 변환하는 중입니다.",     // 메시지문자열
                    "submitErrorHandler" : fnErr
                },
                "sbm_convertPdfFiles",
                "data:json, {'id':'dlt_convReq','key':'dlt_convertPdfFiles'}",          // 요청
                "data:json, {'id':'dlt_convRes','key':'data.dlt_convertPdfFilesRes'}",  // 응답
                url,
                sScopeId,
                fnSavePdfFiles));
    }

    // PDF로 변환된 정보를 수정한다.
    var fnSavePdfFiles = function () {

        dltFileSaveInf.removeAll();
        for(var idx = 0, len = dltPdfConvResObj.getRowCount(); idx < len; idx++ ) {
            var reqObj = dltPdfConvReqObj.getRowJSON(idx);
            var resObj = dltPdfConvResObj.getRowJSON(idx);

            dltFileSaveInf.insertJSON(idx, [{
                "elpEcdocNo"            : reqObj.elpEcdocNo,             // 소송포털전자문서번호
                "elpEcdocAtchDocmtSeq"  : reqObj.elpEcdocAtchDocmtSeq,   // 소송포털전자문서첨부서류순번
                "elpEcdocAtflSeq"       : reqObj.elpEcdocAtflSeq,        // 소송포털전자문서첨부파일순번
                "atflEdmsDocId"         : reqObj.fileEdmsDocId,
                "atflHshVal"            : reqObj.fileHashVal,
                "atflNm"                : reqObj.fileNm,
                "atflSz"                : reqObj.fileSz,
                "docIssuNo"             : reqObj.docIssuNo,             // 문서발급번호

                "convAtflEdmsDocId"     : resObj.fileEdmsDocId,
                "convAtflHshVal"        : resObj.fileHashVal,
                "convAtflNm"            : resObj.fileNm,
                "convAtflSz"            : resObj.fileSz,
                "docPageCnt"            : resObj.docPageCnt
            }]);
        }

        com.executeSubmission(
                psp.createSbm({
                    "processMsg"         : "PDF변환정보를 저장하는 중입니다.",     // 메시지문자열
                    "submitErrorHandler" : fnErr
                },
                "sbm_updateConvPdfLst",
                "data:json, {'id':'dlt_atchfiles',  'key':'cvtInfList'}",   // 요청
                "data:json, {'id':'dma_response',   'key':'message'}",      // 응답
                "/psp/pspACom/updateConvPdfLst.on",
                sScopeId,
                function(){
                    if ( null!=fnSuccess && 'function' == typeof fnSuccess ) {
                        fnSuccess.call(null, dltFileSaveInf.getAllJSON());
                    }
                } ));
    }
    fnConvertPdf(dltObj);
}

/**
 * 파일을 EDMS에 등록한 후 PSP027, 028테이블에 저장한다.
 * @param  {{elpEcdocNo     : 소송포털전자문서번호,
 *          elpUserId       : 소송포털사용자ID,
 *          atchDocmtKndCd  : 첨부서류종류코드},
 *          dltAtflLst      : 첨부파일목록,
 *          fnSuccess       : 콜백함수,
 *          fnErr           : 에러시 함수}
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.27.   우근석
 * ============= ============ ==========================
 */
pspsoltn.fnRegAtchDocmt = function (dmaAtflInf, dltAtflLst, fnSuccess, fnErr) {
//    console.log(`=====================================> fnRegAtchDocmt `);
    pspsoltn.fnRegAtchDocmtExtend(dmaAtflInf, dltAtflLst, "asynchronous", fnSuccess, fnErr);
}

/**
 * 파일을 EDMS에 등록한 후 PSP027, 028테이블에 저장한다.
 * @param  {{elpEcdocNo     : 소송포털전자문서번호,
 *          elpUserId       : 소송포털사용자ID,
 *          atchDocmtKndCd  : 첨부서류종류코드},
 *          dltAtflLst      : 첨부파일목록,
 *          mode            : Sync,Async 모드,
 *          fnSuccess       : 콜백함수,
 *          fnErr           : 에러시 함수}
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.01.18.   우근석
 * ============= ============ ==========================
 */
pspsoltn.fnRegAtchDocmtExtend = function (dmaAtflInf, dltAtflLst, mode, fnSuccess, fnErr) {

//    console.log(`=====================================> fnRegAtchDocmtExtend  :: ${mode}`);
//    console.log(`=====================================> fnRegAtchDocmtExtend  :: ${JSON.stringify(dmaAtflInf, null, '\t')}`);
    var elpEcdocNo          = dmaAtflInf.elpEcdocNo;            //  소송포털전자문서번호
    var atchDocmtKndCd      = dmaAtflInf.atchDocmtKndCd;        //  첨부서류종류
    var atchDocmtRegMthdCd  = dmaAtflInf.atchDocmtRegMthdCd;    //  첨부서류등록방법코드
    var fileNmSameYn        = dmaAtflInf.fileNmSameYn;          //  파일명 동일여부
    var elpUserId           = dmaAtflInf.elpUserId;             //  프레임ID
    var frameId             = dmaAtflInf.frameId;               //  스코프ID
    var sScopeId            = psp.getScopeId(frameId);
    //[#증거] 형사추가 star
    // 증거서류 : 증거신청유형코드 smk에 조회조건에 추가 하기 위해 송달처구분코드 추가
    var dlvrplDvsCd    = "";
    var docmt          = psp.componentById("dma_docmt", "pfwork");

    if(scutilo.isNotEmpty(docmt)) {
    	dlvrplDvsCd    = docmt.get("dlvrplDvsCd");
    }
    //[#증거] 형사추가 end

    // 파일목록정보
    var dltAtfl = psp.createDlt([
        { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
        { "dataType":"text",   "id":"elpEcdocAtchDocmtSeq",    "name":"소송포털전자문서첨부서류순번" },
        { "dataType":"text",   "id":"elpEcdocAtflSeq",         "name":"소송포털전자문서첨부파일순번" },
        { "dataType":"text",   "id":"elpUserId",               "name":"소송포털사용자ID" },
        { "dataType":"text",   "id":"atchDocmtNm",             "name":"첨부서류명" },
        { "dataType":"text",   "id":"atchDocmtKndCd",          "name":"첨부서류종류코드" },
        { "dataType":"text",   "id":"atchDocmtRegMthdCd",      "name":"첨부서류등록방법코드" },
        { "dataType":"text",   "id":"atflEdmsDocId",           "name":"첨부파일EDMS문서ID" },
        { "dataType":"text",   "id":"atflHshVal",              "name":"첨부파일해쉬값" },
        { "dataType":"text",   "id":"atflNm",                  "name":"첨부파일명" },
        { "dataType":"text",   "id":"atflSz",                  "name":"첨부파일사이즈" },
        { "dataType":"text",   "id":"atflConvTrgtYn",          "name":"첨부파일변환대상여부" },
        { "dataType":"text",   "id":"convAtflEdmsDocId",       "name":"변환첨부파일EDMS문서ID" },
        { "dataType":"text",   "id":"convAtflHshVal",          "name":"변환첨부파일해쉬값" },
        { "dataType":"text",   "id":"convAtflNm",              "name":"변환첨부파일명" },
        { "dataType":"text",   "id":"convAtflSz",              "name":"변환첨부파일사이즈" },
        { "dataType":"number", "id":"docPageCnt",              "name":"문서장수" },
        { "dataType":"text",   "id":"docIssuNo",               "name":"문서발급번호" }],
        "dlt_atflLst", sScopeId);

    // 파일기본정보  //[#증거] dlvrplDvsCd 추가
    var dmaAtchDocmt = psp.createDma([
        { "dataType":"text",   "id":"elpEcdocNo",              "name":"소송포털전자문서번호" },
        { "dataType":"text",   "id":"atchDocmtKndCd",          "name":"첨부서류종류코드" },
        { "dataType":"text",   "id":"atchDocmtRegMthdCd",      "name":"첨부서류등록방법코드" },
        { "dataType":"text",   "id":"ofdocDvsCd",              "name":"문건구분코드" },
        { "dataType":"text",   "id":"dcmevdMarkDvsCd",         "name":"서증부호구분코드" },
        { "dataType":"text",   "id":"dcmevdBrncMarkNm",        "name":"가지부호명" },
        { "dataType":"text",   "id":"dlvrplDvsCd",             "name":"송달처구분코드" },
        { "dataType":"text",   "id":"fileNmSameYn",            "name":"파일명과동일여부"}],
        "dma_atchDocmt", sScopeId);
    if(fnErr === undefined ) {
        fnErr = function () {
            scutilo.showMsg(scglblo.MSG.ERROR, scutilo.getMsg(pspmsg.PSP.E_0400, '첨부서류 저장'));
        }
    }
    if(fnSuccess === undefined ) {
        fnSuccess = function() {
            scutilo.showMsg(scglblo.MSG.INFO, scutilo.getMsg(pspmsg.PSP.W_0638, dltAtflLst.length));
        }
    }
    WebSquare.layer.showProcessMessage(scutilo.getMsg(pspmsg.PSP.I_0000, "첨부서류 정보를 저장하는 중입니다."));
    var regAtchDocmtUrl =  "/psp/pspA0m/saveAtchLst.on";
    //
    dmaAtchDocmt.setJSON({
        "elpEcdocNo"            : elpEcdocNo,               // 소송포털전자문서번호
        "atchDocmtKndCd"        : atchDocmtKndCd,           // 첨부서류종류
        "atchDocmtRegMthdCd"    : atchDocmtRegMthdCd,       // 첨부서류등록방법코드
        "fileNmSameYn"          : fileNmSameYn              // 파일명과동일여부
    });

    if( psp.C.ADK_JG === atchDocmtKndCd) {
        dmaAtchDocmt.set("ofdocDvsCd",          dmaAtflInf.ofdocDvsCd);
        dmaAtchDocmt.set("dcmevdMarkDvsCd",     dmaAtflInf.dcmevdMarkDvsCd);
        dmaAtchDocmt.set("dcmevdBrncMarkNm",    dmaAtflInf.dcmevdBrncMarkNm);
        dmaAtchDocmt.set("dlvrplDvsCd",         dlvrplDvsCd); //[#증거]

        regAtchDocmtUrl =  "/psp/pspA0l/saveDcmevdAtflLst.on";
    }
    dltAtfl.setJSON(dltAtflLst);

    com.executeSubmission(
            psp.createSbm({
                "mode"               : mode,
                "processMsg"         : "첨부서류 정보를 저장하는 중입니다.",     // 메시지문자열
                "submitErrorHandler" : function() {
                    dltAtfl.removeAll();
                    fnErr();
                    WebSquare.layer.hideProcessMessage();
                }
            },
            "sbm_saveAtchLst",
            "data:json, [{'id':'dlt_atflLst',   'key':'dlt_atchfiles'}, " +
                        "{'id':'dma_atchDocmt', 'key':'dma_atflInf'}]",         // 요청
            "data:json, [{'id':'dma_response',  'key':'data.dma_response'}, " +
                        "{'id':'dlt_atflLst',   'key':'data.atflLst'}]",        // 응답
            regAtchDocmtUrl,
            sScopeId,
            function() {
//                console.log(`============> fnRegAtchDocmtSucc `);
                fnSuccess(dltAtfl.getAllJSON());
                dltAtfl.removeAll();
                WebSquare.layer.hideProcessMessage();
            }));
}

/**
 * 1개파일에 대한 업로드용 이노릭스 컨트롤 객체 생성하고, 디폴트 이벤트 핸들러 설정.
 * @param  {elemId          : 첨부파일 객체ID
 *          dltObj          : 첨부파일목록 객체
 *          dispElemObj     : 첨부파일안내메시지 객체 }
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.01.18.   우근석
 * ============= ============ ==========================
 */
pspsoltn.initOneInrx = function(elemId, dltObj, dispElemObj) {
//    var sAllowType   = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.typeAttachForNotMulti").val;          //첨부 가능 대상파일
//    var sAllowCont   = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.typeAttachGongGi").val;               //첨부 가능 안내메시지용
//    var permDocSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSize").val||'10';                 //첨부 가능 1개 파일 용량
//    var totAtflSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.totSizeForAttach").val||'50';         //첨부 가능 전체 파일 용량
//
//    var expendYn     = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.expendAllYn").val||'Y';
//    var expendId     = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.expendID").val||'';
//
//    if(expendYn == "Y" ||
//                   (scutilo.isNotEmpty(expendId) &&
//                    scutilo.isNotEmpty(psp.session()) &&
//                    expendId.split(',').indexOf(psp.session()) > -1)) {
//        permDocSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSizeNew").val||'20';
//        totAtflSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.totSizeForAttachNew").val||'100'; //첨부 가능 전체 파일 용량
//    }
//    var inrxOpts = pspsoltn.getInrxOption(elemId);
//    inrxOpts.allowType          = sAllowType;    // 허용파일 확장자
//    inrxOpts.filePermCnt        = 1;    // 허용파일 1개 허용
//    inrxOpts.maxFileCount       = 1;    // 전체파일 1개 허용
//    inrxOpts.oneDocFileSize     = permDocSz*1024*1024;
//    inrxOpts.maxFileSize        = totAtflSz*1024*1024;
//
//    dispElemObj.setLabel(`※ 첨부가능한 파일 형식 : ${sAllowCont} (PDF파일로 자동변환, ${permDocSz}MB까지 첨부가능)`);
//    return pspsoltn.initInrx(elemId, dltObj, null, inrxOpts);

    var sAllowType   = "";          //첨부 가능 대상파일
    var sAllowCont   = "";          //첨부 가능 안내메시지용
    var permDocSz    = "10";        //첨부 가능 1개 파일 용량
    var totAtflSz    = "50";        //첨부 가능 전체 파일 용량

    var fileInfoJson = pspsoltn.getFileInfo("I");

    sAllowType  = fileInfoJson["allowTpIlBan"];
    sAllowCont  = fileInfoJson["allowContIlBan"];
    permDocSz   = fileInfoJson["permDocSz"];
    totAtflSz   = fileInfoJson["totAtflSz"];

    var inrxOpts = pspsoltn.getInrxOption(elemId);

    inrxOpts.allowType          = sAllowType;    // 허용파일 확장자
    inrxOpts.filePermCnt        = 1;    // 허용파일 1개 허용
    inrxOpts.maxFileCount       = 1;    // 전체파일 1개 허용
    inrxOpts.oneDocFileSize     = permDocSz*1024*1024;
    inrxOpts.maxFileSize        = totAtflSz*1024*1024;

    dispElemObj.setLabel(`※ 첨부가능한 파일 형식 : ${sAllowCont} (PDF파일로 자동변환, ${permDocSz}MB까지 첨부가능)`);
    return pspsoltn.initInrx(elemId, dltObj, null, inrxOpts);

}


/**
 * EDMS파일 관련 정보 조회
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.28.   우근석
 * ============= ============ ==========================
 */
pspsoltn.getFileInfo = function(arg) {
    var data = {};
    com.executeAjax({ //
        action      : "/psp/pspA0m/getFileInfo.on",
        mode        : "synchronous",
        mediatype   : gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData : JSON.stringify({ type : arg }),
        success     : function(e) {
            data = e?.responseJSON?.data?.fileInfo;
        },
    });
    return data;
}

/**
 *  5개파일에 대한 업로드용 이노릭스 컨트롤 객체 생성하고, 디폴트 이벤트 핸들러 설정.
 * @param  {elemId          : 첨부파일 객체ID
 *          dltObj          : 첨부파일 임시 목록 객체
 *          dmaAtflInf      : 첨부파일 등록시 기본정보 객체
 *          dlt_atchList    : 첨부파일 목록 객체
 *          fnSucc          : 콜백함수
 *          fnCrtElpEcdocNo : 첨부파일 등록 시 전자소송포털문서번호생성 함수
 *          inrxOption      : 첨부파일 생성옵션 - 옵션 (값이 없을 경우 기본값으로 처리)
 *          eleDropBoxId    : 드롭박스존 객체ID - 옵션 (값이 없을 경우 드롭박스 처리를 하지 않음)}
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.01.18.   우근석
 *  2024.07.30.   우근석       첨부서류명이 없을 경우 파일명을 첨부서류명으로 처리
 * ============= ============ ==========================
 */
pspsoltn.initInrxExt = function(elemId, dltObj, dmaAtflInf, dlt_atchList, fnSucc, fnCrtElpEcdocNo, inrxOption, isPdfExtYn) {

    var isInnorixIncluded = false;
    try {
        if ( ! innorix ) {
            _error("[soltn#initInrx] can NOT load innorix!");
        }
        isInnorixIncluded = true;
    }
    catch(e) {
        isInnorixIncluded = false;
    }
    if ( ! isInnorixIncluded ) {
        scutilo.showMsg("오류", "파일처리 객체를 로드하지 못하였습니다!"); //, function(p) { return false; });
        return null;
    }

    if(scutilo.isEmpty(dmaAtflInf.atchDocmtNm) && scutilo.isEmpty(dmaAtflInf.atchDocmtNmId)) {
        scutilo.showMsg("오류", "설정값을 확인하세요."); //, function(p) { return false; });
        return null;
    }
    // 외부에서 이노릭스 옵션을 줄 경우 처리방안
    if(!inrxOption) {
        inrxOption = pspsoltn.getInrxOption(elemId);
        // 초기값 선언
//        var permDocSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSize").val||'10';                 //첨부 가능 1개 파일 용량
//        var totAtflSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.totSizeForAttach").val||'50';         //첨부 가능 전체 파일 용량
//
//        var expendYn     = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.expendAllYn").val||'Y';
//        var expendId     = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.expendID").val||'';
//        if(expendYn == "Y" || (scutilo.isNotEmpty(expendId) &&
//                              scutilo.isNotEmpty(psp.session()) &&
//                              expendId.split(',').indexOf(psp.session()) > -1)) {
//              permDocSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSizeNew").val||'20';
//              totAtflSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.totSizeForAttachNew").val||'100'; //첨부 가능 전체 파일 용량
//        }
//        inrxOption.allowType        = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.typeAttachForNotMulti").val;   // 멀티미디어를 제외한다.
//        inrxOption.oneDocFileSize   = permDocSz*1024*1024;
//        inrxOption.maxFileSize      = totAtflSz*1024*1024;

        var fileInfoJson = pspsoltn.getFileInfo("I");

        var permDocSz   = fileInfoJson["permDocSz"];
        var totAtflSz   = fileInfoJson["totAtflSz"];
        var allowCont   = fileInfoJson["allowContIlBan"];

        inrxOption.allowType        = fileInfoJson["allowTpIlBan"];    // 허용파일 확장자
        inrxOption.allowExtCont     = `첨부가능한 파일 형식 (${permDocSz}MB까지 첨부가능) : ${allowCont}`;
        inrxOption.oneDocFileSize   = permDocSz*1024*1024;
        inrxOption.maxFileSize      = totAtflSz*1024*1024;

    }

    if(scutilo.isNotEmpty(inrxOption.allowType)) {
//        console.log(`===================> ${inrxOption.allowType}`);
        if($.isArray(inrxOption.allowType)) {
            inrxOption.allowExtension = inrxOption.allowType;
        }
        else {
            inrxOption.allowExtension = inrxOption.allowType.replaceAll(/[\s\"]/g, '').split(',');
        }
    }

    var _innoControl =  pspsoltn.initInrxCtrl(elemId, dltObj, inrxOption, function () {
        if(dltObj.getRowCount() > 0) {

            var atchDocmtNm = "";
            if(scutilo.isNotEmpty(dmaAtflInf.atchDocmtNmId)) {
                atchDocmtNm =   psp.componentById(dmaAtflInf.atchDocmtNmId, dmaAtflInf.frameId).getValue();
            }
            else if(scutilo.isNotEmpty(dmaAtflInf.atchDocmtNm)) {
                atchDocmtNm = dmaAtflInf.atchDocmtNm;
            }
            // 전자소송포털문서번호가 없을 경우
            if(scutilo.isEmpty(dmaAtflInf.elpEcdocNo)) {
                fnCrtElpEcdocNo.call(null);
                var dmaDocmt = psp.componentById("dma_docmt", "pfwork");
                dmaAtflInf.elpEcdocNo = dmaDocmt.get("elpEcdocNo");
            }
//            console.log(`pspsoltn.initInrxCtrl(===================> ${JSON.stringify(dmaAtflInf)}`);
            pspsoltn.fileUpload(dmaAtflInf, dltObj, "Y", "N", function(dltAtflLst) {
                dltObj.removeAll();
                var elpEcdocAtchDocmtSeq = "";

                if(dlt_atchList.getRowCount() > 0) {
                    elpEcdocAtchDocmtSeq = dlt_atchList.getCellData(0, "elpEcdocAtchDocmtSeq");
                }

                for(var idx=0,len=dltAtflLst.length; idx < len; idx++) {
                    dltAtflLst[idx]["elpEcdocAtchDocmtSeq"]  = elpEcdocAtchDocmtSeq;
                    dltAtflLst[idx]["atchDocmtNm"]           = scutilo.isEmpty(atchDocmtNm) ? dltAtflLst[idx]["atchNm"]: atchDocmtNm;
                }
                pspsoltn.fnRegAtchDocmt(dmaAtflInf, dltAtflLst, fnSucc);
            }, null, isPdfExtYn);
        }
    });

    _innoControl.on('afterAddFiles', function (files) {
        if(_innoControl.fileList.files.length > 0 ) {
            var fileCnt = dlt_atchList.getRowCount();
            var fileCurr = _innoControl.fileList.files.length;
            if(_innoControl.option.filePermCnt < (fileCnt+fileCurr)) {
                scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0212,  _innoControl.option.filePermCnt), function(e) {
                });
                _innoControl.removeAllFiles();
                return false;
            }
            else {
                _innoControl.upload();
            }
        }
    });


    if(scutilo.isNotEmpty(dmaAtflInf.dropZoneId)) {
        // 드래그앤 드롭 존 설정
        var innoJquery = innorix._load("innoJquery");
        innoJquery("#" + dmaAtflInf.dropZoneId).on({
            "dragenter": function (e) {
                _innoControl.setDropZone(e, this); // DropZone 으로 지정
            }
        });
    }
    return _innoControl;
}

/**
 * 대용량파일 처리를 위한 URL을 구성한다.
 *
 * @param   url         대상URL
 * @param   size        비교크기
 * @return  대용량처리 URL
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.01.29   우근석        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.replaceSmkoBigUrl = function(url, size) {
//    console.log(`replaceSmkoBigUrl Befor -->  url :: ${url} , size :: ${size}`);

    var maxNormalFile = this.MAX_NORMAL_FILE;
    var maxNormalSize = psp.prpt.getFilePropVal(psp.C.FPPKEY_MAX_NORMAL_FILE)||10;

    maxNormalFile = maxNormalSize*1024*1024;
    if(size > maxNormalFile) {
        url = url.replace("/smko/", "/smkobig/");
    } else {
    	url = url.replace("/smkobig/", "/smko/");
    }
//    console.log(`replaceSmkoBigUrl After -->  url :: ${url} , compSize ::  ${maxNormalSize} , size :: ${size}`);
    return url;
};

/**
 * 업로드용 이노릭스 컨트롤 객체 생성하고, 디폴트 이벤트 핸들러 설정.
 *
 * 1. 객체 생성
 * 2. 파일선택 전처리 : 허용할 파일확장자 필터
 * 3. 파일선택 후처리 : (업로드)
 * 4. 업로드 완료 : 전체 파일크기 표시
 * 5. 업로드 오류
 *
 * (참고) 각 업무화면에서 추가적인 이벤트 처리가 필요한 경우,
 * 이 pspsoltn.initInrx() 로 반환된 객체에서 해당 이벤트를 재정의 하여 사용
 *
 * (사용예 예, @see PSP000M03.xml)
 *
 * scwin.control = pspsoltn.initInrxCtrl('#mf_pfwork_grp_innorix', null, {
 *  gridTrgt:"grdAtchFile",     // 대상그리드
 *  btnInq:"btn_searchFile",    // 파일찾기버튼
 *  btnDel:"btn_selectFileDel", // 파일삭제버튼
 *  mltcsYn:"Y"                 // 다건파일여부
 * },
 * function(){});
 *
 * scwin.control.on('afterAddFiles', function(files) {
 *     //각 화면에서 재정의하여 사용함.
 * }
 *
 *
 * @param   elemId      이노릭스가 바인딩될 (전체)엘리멘트ID (예) '#mf_pfwork_grp_innorix'
 * @param   dltObj      업로드된 파일정보가 저장되는 데이터리스트 객체
 * @param   inrxOption  이노릭스를 생성할 경우 필요한 옵션 - 별도처리를 위한
 * @param   innoParam   {
 *  gridTrgt,        대상 그리드
 *  btnInq,         파일찾기 버튼
 *  btnDel,         파일삭제 버튼
 *  mltcsYn,        여러파일 선택여부
 *  oneMmFileYn     멀티미디어 단건제한여부
 * }
 * @param   uploadYn    업로드 바로등록여부
 * @return  업로드용 이노릭스 컨트롤 객체
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.01.29   우근석        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.initInrxCtrl = function(elemId, dltObj, inrxOption, fnSucc, innoParam, uploadYn) {
    var isInnorixIncluded = false;
    try {
        if ( ! innorix ) {
            _error("[soltn#initInrx] can NOT load innorix!");
        }
        isInnorixIncluded = true;
    }
    catch(e) {
        isInnorixIncluded = false;
    }
    if ( ! isInnorixIncluded ) {
        scutilo.showMsg("오류", "파일처리 객체를 로드하지 못하였습니다!"); //, function(p) { return false; });
        return null;
    }

    // 외부에서 이노릭스 옵션을 줄 경우 처리방안
    if(!inrxOption) {
        inrxOption = pspsoltn.getInrxOption(elemId);
        // 초기값 선언
//        var permDocSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSize").val||'10';                 //첨부 가능 1개 파일 용량
//        var totAtflSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.totSizeForAttach").val||'50';         //첨부 가능 전체 파일 용량
//
//        var expendYn     = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.expendAllYn").val||'Y';
//        var expendId     = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.expendID").val||'';
//        if(expendYn == "Y" || (scutilo.isNotEmpty(expendId) &&
//                              scutilo.isNotEmpty(psp.session()) &&
//                              expendId.split(',').indexOf(psp.session()) > -1)) {
//              permDocSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSizeNew").val||'20';
//              totAtflSz    = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.totSizeForAttachNew").val||'100'; //첨부 가능 전체 파일 용량
//        }
//        inrxOption.allowType        = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.typeAttach").val;             //첨부 가능 대상파일
//        inrxOption.oneDocFileSize   = permDocSz*1024*1024;
//        inrxOption.maxFileSize      = totAtflSz*1024*1024;

        var sAllowType  =   "";
        var permDocSz   =   "";
        var totAtflSz   =   "";

        var fileInfoJson = pspsoltn.getFileInfo("");

        sAllowType  = fileInfoJson["allowTpAtfl"];
        permDocSz   = fileInfoJson["permDocSz"];
        totAtflSz   = fileInfoJson["totAtflSz"];

        inrxOption.allowType        = sAllowType;
        inrxOption.oneDocFileSize   = permDocSz*1024*1024;
        inrxOption.maxFileSize      = totAtflSz*1024*1024;
    }

    if(scutilo.isNotEmpty(inrxOption.allowType)) {
//        console.log(`===================> ${inrxOption.allowType}`);
        if($.isArray(inrxOption.allowType)) {
            inrxOption.allowExtension = inrxOption.allowType;
        }
        else {
            inrxOption.allowExtension = inrxOption.allowType.replaceAll(/[\s\"]/g, '').split(',');
        }
    }

    // #1. 업로드용 이노릭스 컨트롤 객체 생성
    var _innoControl = innorix.create(inrxOption);
    _innoControl.setSize("0px", "0px"); //(생성시 설정안됨) boxHeight: 250,  boxWidth: "100%",

    // #3. 파일추가 전처리 이벤트 핸들러 : 파일상자에 파일을 추가하기 전 체크로직
    _innoControl.on('beforeAddFile', function(p) {
        _debug("[soltn#initInrx] before :", p);
        // 공통파일 검증
        if(!pspsoltn.cmnChkAtfl(p, _innoControl)) {
            return false;
        }
        var fpath = p.filePath;
        var fname = fpath.substring( 1+fpath.lastIndexOf("\\") );
        var fnext = fname.substring( 1+fname.lastIndexOf(".") ).toLowerCase();

        var files = _innoControl.fileList.files;
        // 동일파일 등록여부확인
        if (files.filter(v => v.printFileName == fname).length > 0) {
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0335, `<br>(${fname})`), function (p) { return false; });
            return false;
        }
        if(innoParam != undefined) {
            var mmMltYn = innoParam.oneMmFileYn || "N";
            // 멀티미디어 주장서면의 경우 멀티미디어 파일은 단건만 등록가능함
            if (pspsoltn.isMmFile(fname) && mmMltYn == "Y") {
                if (files.filter(v => pspsoltn.isMmFile(v.printFileName)).length > 0) {
                    scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0256), function (p) { return false; });
                    return false;
                }
            }
        }

        var filePermCnt = inrxOption.filePermCnt;
        if (files.length >= filePermCnt) {   // 기존에 등록한 값이 허용 수 보다 같거나 많으면
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0212,  filePermCnt), function(e) {
                return false;
            });
            return false;
        }
        // 단일파일을 위한 처리
        // 2024.01.31. 현재까지 올라간 용량을 체크
        var fileSz = 0;
        fileSz = dltObj.getColData('fileSize').reduce((acc, curr) => { return acc+curr}, 0);
        if(fileSz > inrxOption.maxFileSize) {
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0125, psputils.getByteText(inrxOption.maxFileSize, 2)), function(p) {return false;});
            return false;
        }
    });

    // #3. 파일추가 후처리 이벤트 핸들러 : 파일상자에 파일을 추가하기 후 처리할 내용
    _innoControl.on('afterAddFiles', function(files) {

        _debug("[soltn#initInrx] afterAddFiles :", files);
        // files와 컨트롤 파일을 확인해봐야함
        var fileCurrCnt = files.length;
        var filePermCnt = _innoControl.option.filePermCnt;
        // 한번에 등록 가능한 수를 검증
        if(fileCurrCnt > filePermCnt) { // 허용가능한 수보다 많으면,
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0354,  filePermCnt, fileCurrCnt), function(e) {

            });
            // 컨트롤에서 파일 삭제
            for(var idx = files.length-1; idx >= fileCurrCnt; idx--) {
                _innoControl.removeFileByIndex(idx);
            }
            // 올리는 파일에서 삭제
            files.splice(0, fileCurrCnt);
        }

        var oneDocFileSize  = pspsoltn.MAX_SIZE_DOC_FILE;
        if(_innoControl.option.oneDocFileSize != undefined && scutilo.isNotEmpty(_innoControl.option.oneDocFileSize)) { // 일반파일
            oneDocFileSize = _innoControl.option.oneDocFileSize;
        }

        var currFileSz  = 0;
        var compSize    = 0;
        // 파일크기에 따른 업로드URL
        for(var idx=0, len=files.length; idx < len; idx++) {
//            if(files[idx].fileSize > pspsoltn.MAX_NORMAL_FILE) {
//                files[idx].uploadUrl =  files[idx].uploadUrl.replace("/smko/", "/smkobig/");
//            }
//            else {
//                files[idx].uploadUrl =  files[idx].uploadUrl.replace("/smkobig/", "/smko/");
//            }
            if(files[idx].fileSize > compSize) {
                compSize = files[idx].fileSize;
            }
            currFileSz += files[idx].fileSize;
        }
        pspsoltn.checkUploadUrl(compSize, _innoControl);
//        console.log(`====================> URL : ${_innoControl.getUploadUrl()},   FILE_SIZE : ${compSize}`);
        // 한번에 등록 가능한 파일 사이즈
        // 파일컨트롤로 처리해야 하지 않을까?
        var fileSz = dltObj.getColData('fileSize').reduce((acc, curr) => { return acc+curr}, 0);
        fileSz = fileSz + currFileSz;
//        console.log(`====================> fileSz : ${fileSz}`);
        if(fileSz > _innoControl.option.maxFileSize) {
            scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0125, psputils.getByteText(_innoControl.option.maxFileSize, 2)), function(p) {return false;});
            _innoControl.removeAllFiles();
            return false;
        }
        // 시스템에 등록 가능한 파일 사이즈
        var isSucc = pspsoltn.getElpUserByAtflSz(fileSz);

        if(isSucc) {
            if(uploadYn == "Y") {
                _innoControl.upload(); //(디폴트) 파일을 바로 업로드함
            }
            else {
                pspsoltn.moveInnorixFiles(_innoControl, dltObj);
            }
        }
        else {
            _innoControl.removeAllFiles();
            return false;
        }
    });

    // #4. 업로드 완료 이벤트 핸들러 : 업로드 완료후, 전체 파일사이즈 등 표시
    _innoControl.on('uploadComplete', function (p) {
        _debug("[soltn#initInrxCtrl] uploadComplete :", p);
        var files       = p.files;
        // 기존 목록 제거 후 처리
        dltObj.removeAll();
        for (var idx = 0, len=files.length; idx < len; idx++ ) {
            _debug("[soltn#initInrxCtrl] uploadComplete :", idx, "(파일정보)", files[idx]);
            var rowdata0 = {
                "transferID"    : p.transferID,
                "fileSizeTxt"   : psputils.getByteText(files[idx].fileSize, 2)
            };
            var rowdata = Object.assign({}, rowdata0, files[idx]); //$.extend(rowdata, files[i]);
            dltObj.insertRow(idx);
            dltObj.setRowJSON(idx, rowdata, true);
            _debug("[soltn#initInrxCtrl] uploadComplete : 행인덱스 =",  idx, ", (업로드정보)", dltObj.getRowJSON(idx));
        }
        _innoControl.removeAllFiles(); //업로드 완료후, 파일상자의 파일들은 삭제함
        fnSucc(dltObj.getAllJSON());
    });

    // #5. 업로드 오류 이벤트 핸들러 : 오류시 처리 핸들러
    _innoControl.on('uploadError', function(p) {
        _error("[soltn#initInrxCtrl] uploadError :[파일전송오류]", p);
        _innoControl.transferCancel();      // 전송 취소
        _innoControl.closeTransferWindow(); // 전송창 닫기
        _innoControl.removeAllFiles();      // 파일상자의 파일들은 삭제함
        dltObj.removeAll();                 // 파일업로드 된것을 삭제한다.
        var files = p.files;
        var strErrMsg = "";
        for (var i = 0; i < f.length; i++ ) {
            if (files[i].errorMessage !== undefined)
            strErrMsg += "\n" + files[i].errorMessage; //<br>
        }

        var m = "업로드 중 에러가 발생했습니다!";
            m+= strErrMsg;
        scutilo.showMsg("파일확인", m, function(p) { return false; });
    });


    if(innoParam != undefined) {
        var gridTrgt    = innoParam["gridTrgt"];
        // #6. Target Grid에서 cellclick을 할 경우 처리
        if(gridTrgt != undefined) {
            gridTrgt.unbind("oncellclick");
            gridTrgt.bind("oncellclick", function(rowIdx, col, colId) {
                if(colId.match('btn_atfl_del|btn_atfl_up|btn_atfl_down'))  {
                    if (colId === 'btn_atfl_del') {
                        _innoControl.removeFileById(dltObj.getCellData(rowIdx, 'rowID'));
                    }
                    else {
                        var files       = _innoControl.fileList.files;
                        var fileMaxIdx  = files.length - 1;
                        var elem        = files[rowIdx];

                        if (colId === 'btn_atfl_up' && rowIdx > 0) {
                            files.splice(rowIdx, 1);
                            files.splice(rowIdx - 1, 0, elem);
                        }
                        else if (colId === 'btn_atfl_down' && rowIdx < fileMaxIdx) {
                            files.splice(rowIdx, 1);
                            files.splice(rowIdx + 1, 0, elem);
                        }
                    }
                    pspsoltn.moveInnorixFiles(_innoControl, dltObj);
                }
            });
        }

        var btnInq      = innoParam["btnInq"];
        // 파일찾기 버튼객체가 있는 경우
        if(btnInq != undefined) {
//            console.log(`===================== BTN_INQ =`);
            var mltcsYn     = innoParam["mltcsYn"]||"Y";
            btnInq.unbind("onclick");
            btnInq.bind("onclick", function(e) {
//                console.log(`===================== mltcsYn = ${mltcsYn}`);
                if(mltcsYn == "Y") {
                    _innoControl.openFileDialog();
                }
                else {
                    _innoControl.openFileDialogSingle();
                }
            });
        }
        var btnDel      = innoParam["btnDel"];
        // 파일삭제 버튼객체가 있는 경우
        if(btnDel != undefined ) {
            btnDel.unbind("onclick");
            btnDel.bind("onclick", function(e) {
//                console.log(`===================== BTN_DEL =`);
                var arrChecked = gridTrgt.getCheckedIndex('transferID');
                if (arrChecked.length > 0) {
                    //  서버에 임시저장된 파일을 삭제한다.
                    for (var rowIdx of arrChecked) {
                        _innoControl.removeFileById(dltObj.getCellData(rowIdx, "rowID"));
                    }
                    pspsoltn.moveInnorixFiles( _innoControl, dltObj);
                }
            });
        }
    }
    return _innoControl;
}


/**
 * 이노릭스 객체의 파일순서에 맞춰 해당하는 데이터 소스에 적용한다.
 *
 *
 * @param   vInnoCtrl  이노릭스 컨트롤
 * @param   dltFiles   이노릭스 파일을 적용할 데이터리스트 객체
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.01.29   우근석        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.moveInnorixFiles  = function(vInnoCtrl, dltFiles) {
    dltFiles.removeAll();
    var stIdx       = dltFiles.getRowCount();
    for (var idx = 0, len = vInnoCtrl.fileList.getFileCount(); idx < len; idx++) {
        var fileObj = vInnoCtrl.fileList.files[idx];
        dltFiles.insertRow(idx)
        dltFiles.setRowJSON(idx, {
            "rowID": fileObj.rowID,
            "clientFileName": fileObj.printFileName,
            "fileSizeTxt": psputils.getByteText(fileObj.fileSize, 2)
        }, true);
    }
}


/**
 * 계정별로 등록가능한 용량 검증
 *
 * @param   fileSz   비교하려는 파일 크기
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.14   우근석        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.getElpUserByAtflSz = function(fileSz) {
    var isSucc = true;
    var isTest = true;
    com.executeAjax({
        action      : "/psp/pspA0m/selectElpUserByAtflSize.on",
        requestData : {},
        mode        : "synchronous",
        mediatype   : gcm.DEFAULT_OPTIONS_MEDIATYPE,
        method      : "POST",
        success     : function(_data) {
            var respObj = _data.responseJSON.data.elpUserAtflSz;
            var avlAtflSz   = respObj.elpUserAvlbAtflSz || 0;     // 계정별 가용용량
            var permAtflSz  = respObj.elpUserPermAtflSz || 0;     // 계정별 허용용량
            var useAtflSz   = respObj.elpUserUseAtflSz || 0;      // 계정별 사용용량

            if(fileSz > avlAtflSz && !isTest) {
                // W_0355: "주의사항!!!\t\n\n첨부파일의 용량(<%s>)이 초과되어 더이상 파일을 등록할 수 없습니다.\n현재 사용중인 용량은 <%s>이며 첨부가능한 용량은 <%s>입니다.",
                // scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0355, psputils.getByteText(permAtflSz, 2), psputils.getByteText(useAtflSz, 2), psputils.getByteText(avlAtflSz, 2)), function(p) {return false;});

                permAtflSz = (Math.round((permAtflSz / 1024 / 1024) * 100) / 100);
                avlAtflSz = (Math.round((avlAtflSz / 1024 / 1024) * 100) / 100);
                useAtflSz = (Math.round((useAtflSz / 1024 / 1024) * 100) / 100);

                // W_0045: "전체 용량(<%s>MB)이 초과되어 파일을 더이상 등록할 수 없습니다. \t\n\n추가첨부 가능한 파일용량은 <%s>MB입니다.\t\n\n작성중 서류에 등록된 문서를 제출 및 삭제해 주시기 바랍니다.",
                scutilo.showMsg(scglblo.MSG.WARN, scutilo.getMsg(pspmsg.PSP.W_0045, permAtflSz, avlAtflSz), function(p) {return false;});
                isSucc = false;
//                return false;
            }
        },
        error       : function(_data) {
            var respObj = _data.responseJSON;
            _error(`ERROR ========> ${JSON.stringify(respObj)}`);
        }
    });
    return isSucc;
//    return true;
}


/**
 * 인증서(AnySign, Raonsecure) 팝법화면 호출.분기처리
 *
 * @param   aOption     4194304
 * @param   aPlain      "SCMAIN"
 * @param   aSvrCert    서버인증서
 * @param   aIdn        "123"
 * @param   aUserCallback   callback function
 * @param   aErrorCallback  error function
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.16.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.openCertf = function(aOption, aPlain, aSvrCert, aIdn, aUserCallback, aErrorCallback) {


    if (true == psp.env.isMobileApp()) {

        pspsoltn.raonCertf(aOption, aPlain, aSvrCert, aIdn, aUserCallback, aErrorCallback);
    }
    else {

        Sign_without_vid_web(aOption, aPlain, aSvrCert, aIdn,
             function(signedData) {
                send_vid_info(function(envValue) {
                    aUserCallback(signedData, envValue);
                });
            },
            aErrorCallback);
    }
}

/**
 * Raonsecure 인증서 팝법화면 호출.
 *
 * @param   aOption     4194304
 * @param   aPlain      "SCMAIN"
 * @param   aSvrCert    서버인증서
 * @param   aIdn        "123"
 * @param   aUserCallback   callback function
 * @param   aErrorCallback  error function
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.16.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.raonCertf = function(aOption, aPlain, aSvrCert, aIdn, aUserCallback, aErrorCallback) {
    const url = "/psp/ui/psp100/PSP101P13.xml";
    const paramData = {
        "isMultiSignFileInfo": false,
        "randomkey": "",
        "serialNum": "",
        "signVal": "",
        "encVid": "",
        "svrCert" : aSvrCert,
        "idn" : aIdn
    };

    const options = {
        "popupName": "인증서 팝업",
        "id": "pspsoltn.openCertfPopup",
        "width": window.screen.width,
        "height": window.screen.height,
        "type" : "wframePopup", // 레이어
        // "type": "browserPopup", // 팝업
        "modal": true, // modal 여부
        "disableClosebutton": false, // 레이어 우측 상단 x버튼
    };
    _raonCallBack       = aUserCallback;    //pspsoltn.okCallbackFn 에서 호출
    _raonErrorCallBack  = aErrorCallback;   //pspsoltn.errorCallbackFn 에서 호출

    //pspsoltn.okCallbackFn 에서 pspsoltn.paramOkCallBack 호출
    //pspsoltn.errorCallbackFn 에서 pspsoltn.paramErrorCallBack 호출
    com.win.openPopup(url, options, {
        "callbackFn": "pspsoltn._raonCallbackFn",
        "errorCallbackFn": "pspsoltn._raonErrorCallbackFn",
        "data": paramData,
    });
//  const param = {
//          "callbackFn": "pspsoltn.raonCallbackFn",
//          "errorCallbackFn": "pspsoltn.raonErrorCallbackFn",
//          "data": paramData,
//      };
//    com.win.openPopup(url, options, param);
}

var _raonCallBack = null;
var _raonErrorCallBack = null;

/**
 * 인긍결과를 받아 사용자callback에 전달하기 위한 임시 콜백함수
 *
 * @param   param   인증결과 값들 signedData, encVid 등
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.16.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn._raonCallbackFn = function(param) {
//    console.log("pspsoltn._raonCallbackFn", param);

    if(scutilo.isNotEmpty(_raonCallBack)) {
        _raonCallBack(param.data.signVal, param.data.encVid);
    }
}

/**
 * 인긍오류결과를 받아 사용자callback에 전달하기 위한 임시 콜백함수
 *
 * @param   param   인증오류결과 값들
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.16.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn._raonErrorCallbackFn = function(param) {
//    console.log("pspsoltn._raonErrorCallbackFn", param);

    if(scutilo.isNotEmpty(_raonErrorCallBack)) {
        _raonErrorCallBack(param);
    }
}

/**
 * Raonsecure 인증서 파일서병.
 *
 * @param   aOption     4194304
 * @param   aPlain      "SCMAIN"
 * @param   aSvrCert    서버인증서
 * @param   aIdn        "123"
 * @param   aUserCallback   callback function
 * @param   aErrorCallback  error function
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.28.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.raonMultiSignFileInfo = function(aXgateAddress, aCAList, aTotal, aDelimeter, aFileInfo, aFileHash, aOption, aDescription, aLimitedTrial, aUserCallback, aErrorCallback) {
//(aOption, aPlain, aSvrCert, aIdn, aUserCallback, aErrorCallback) {
    const url = "/psp/ui/psp100/PSP101P13.xml";
    const paramData = {
//        "randomkey": "",
//        "serialNum": "",
//        "signVal": "",
//        "encVid": "",
//      "svrCert" : aSvrCert,
//      "idn" : aIdn,
        "fileCnt": aTotal,
        "delimeter": aDelimeter,
        "fileInfo": aFileInfo,
        "fileHash": aFileHash,
        "isMultiSignFileInfo": true,
    };

    const options = {
        "popupName": "인증서  파일서명 팝업",
        "id": "pspsoltn.openMultiSignFileInfoPopup",
        "width": window.screen.width,
        "height": window.screen.height,
        "type" : "wframePopup", // 레이어
        // "type": "browserPopup", // 팝업
        "modal": true, // modal 여부
        "disableClosebutton": false, // 레이어 우측 상단 x버튼
    };
    _raonCallBack       = aUserCallback;    //pspsoltn.okCallbackFn 에서 호출
    _raonErrorCallBack  = aErrorCallback;   //pspsoltn.errorCallbackFn 에서 호출

    //pspsoltn.okCallbackFn 에서 pspsoltn.paramOkCallBack 호출
    //pspsoltn.errorCallbackFn 에서 pspsoltn.paramErrorCallBack 호출
    com.win.openPopup(url, options, {
        "callbackFn": "pspsoltn._raonMultiSignFileInfoCallbackFn",
        "errorCallbackFn": "pspsoltn._raonMultiSignFileInfoErrorCallbackFn",
        "data": paramData,
    });
//  const param = {
//          "callbackFn": "pspsoltn.raonCallbackFn",
//          "errorCallbackFn": "pspsoltn.raonErrorCallbackFn",
//          "data": paramData,
//      };
//    com.win.openPopup(url, options, param);
}

/**
 * 인긍결과를 받아 사용자callback에 전달하기 위한 임시 콜백함수
 *
 * @param   param   인증결과 값들 signedData, encVid 등
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.28.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn._raonMultiSignFileInfoCallbackFn = function(param) {
//    console.log("pspsoltn._raonMultiSignFileInfoCallbackFn", param);

    if(scutilo.isNotEmpty(_raonCallBack)) {
        _raonCallBack(param);   //서명값 리스트 , 구분자 &
    }
}

/**
 * 인긍오류결과를 받아 사용자callback에 전달하기 위한 임시 콜백함수
 *
 * @param   param   인증오류결과 값들
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.28.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn._raonMultiSignFileInfoErrorCallbackFn = function(param) {
//    console.log("pspsoltn._raonMultiSignFileInfoErrorCallbackFn", param);

    if(scutilo.isNotEmpty(_raonErrorCallBack)) {
        _raonErrorCallBack(param);
    }
}

// 0x00000100,
// 0x00000000,

/**
 * 인증서(AnySign, Raonsecure) 파일 서명
 *
 * @param   aXgateAddress   ""
 * @param   aCAList         ""
 * @param   aTotal          fileCnt
 * @param   aDelimeter      ""&"
 * @param   aFileInfo       fileInfo
 * @param   aFileHash       fileHash
 * @param   aOption         0x00000000
 * @param   aDescription    ""
 * @param   aLimitedTrial   ""
 * @param   aUserCallback   callback function
 * @param   aErrorCallback  error function
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.26.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.multiSignFileInfo = function(aXgateAddress, aCAList, aTotal, aDelimeter, aFileInfo, aFileHash, aOption, aDescription, aLimitedTrial, aUserCallback, aErrCallback) {

    if (true == psp.env.isMobileApp()) {

        pspsoltn.raonMultiSignFileInfo (
                aXgateAddress,
                aCAList,
                aTotal,
                aDelimeter,
                aFileInfo,
                aFileHash,
                aOption,
                aDescription,
                aLimitedTrial,
                aUserCallback,
                aErrCallback
            );
    }
    else {

        MultiSignFileInfo (
                aXgateAddress,
                aCAList,
                aTotal,
                aDelimeter,
                aFileInfo,
                aFileHash,
                aOption,
                aDescription,
                aLimitedTrial,
                aUserCallback,
                aErrCallback
            );

    }
}


/**
 * 인증서(AnySign, Raonsecure) 파일 서명
 * 비회원의 경우 파일및 신원정보를 동시에 확인 하기 위해 별도의 옵션으로 처리
 *
 * @param   aXgateAddress   ""
 * @param   aCAList         ""
 * @param   aTotal          fileCnt
 * @param   aDelimeter      ""&"
 * @param   aFileInfo       fileInfo
 * @param   aFileHash       fileHash
 * @param   aOption         0x00000010
 * @param   aDescription    ""
 * @param   aLimitedTrial   ""
 * @param   aIdn            ""
 * @param   aServerCert     ""
 * @param   aUserCallback   callback function
 * @param   aErrorCallback  error function
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.26.   전명호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.multiSignFileInfoVid = function(aXgateAddress, aCAList, aTotal, aDelimeter, aFileInfo, aFileHash, aOption, aDescription, aLimitedTrial, aIdn, aServerCert, aUserCallback, aErrCallback) {

    if (true == psp.env.isMobileApp()) {

        pspsoltn.raonMultiSignFileInfo (
                aXgateAddress,
                aCAList,
                aTotal,
                aDelimeter,
                aFileInfo,
                aFileHash,
                aOption,
                aDescription,
                aLimitedTrial,
                aUserCallback,
                aErrCallback
            );
    }
    else {

        MultiSignFileInfoWithVID (
                aXgateAddress,
                aCAList,
                aTotal,
                aDelimeter,
                aFileInfo,
                aFileHash,
                aOption,
                aDescription,
                aLimitedTrial,
                aIdn,
                aServerCert,
                aUserCallback,
                aErrCallback
            );

    }
}
/**
 * 파일첨부 관련 화면안내 메시지
 *
 * @param   isType          화면에 표헌한 안내메시지 종류 [D : 기본파일, M : 멀티미디어파일, A : 전체파일, A : 전체파일(PDF변환X)]
 * @param   dispElement     화면에 표현할 대상 Object element
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.24.   우근석        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.allowTypeCont = function(isType, dispElement) {
    try{
//        var sAllowContDefault   = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.typeAttachGongGi").val;               //첨부 가능 일반파일   안내메시지용
//        var sAllowContMulti     = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.typeAttachGongGiMulti").val;          //첨부 가능 멀티미디어 안내메시지용


//        var permDocSz           = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSize").val||'10';                 //첨부 가능 1개 일반파일 용량
//        var permMultiSz         = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSizeForMulti").val||'50';         //첨부 가능 1개 멀티미디어파일 용량
//
//        var expendYn            = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.expendAllYn").val||'Y';
//        var expendId            = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.expendID").val||'';
//
//        if(expendYn == "Y" ||
//                       (scutilo.isNotEmpty(expendId) &&
//                        scutilo.isNotEmpty(psp.session()) &&
//                        expendId.split(',').indexOf(psp.session()) > -1)) {
//            permDocSz       = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSizeNew").val||'20';
//            permMultiSz     = psp.prpt.getPrpt("psp.attachFile", "psp.attachFile.fileSizeForMultiNew").val||'100';
//        }


        var fileInfoJson = pspsoltn.getFileInfo();
        var sAllowContDefault   = fileInfoJson["allowContNotMulti"];    //첨부 가능 일반파일   안내메시지용
        var sAllowContMulti     = fileInfoJson["allowContMulti"];       //첨부 가능 멀티미디어 안내메시지용
        var permDocSz           = fileInfoJson["permDocSz"];
        var permMultiSz         = fileInfoJson["permMultiSz"];

        var rtnMsg = "";
        isType = isType||"D";
        var sAllowCont = "";

        if(isType === "M") {    // 멀티미디어파일의 경우
            rtnMsg = scutilo.getMsg("※ 첨부가능한 파일 형식 : <%s> (<%s>MB까지 첨부가능)", sAllowContMulti, permMultiSz);
        }
        else if(isType === "A") { // 전체파일의 경우
            rtnMsg = scutilo.getMsg("<p class=\"fc_green\">※ 첨부가능한 파일 형식</p><p>- 일반문서 : <%s> (PDF파일로 자동변환, <%s>MB까지 첨부가능)</p><p>- 멀티미디어자료(<%s>MB까지 첨부가능) : <%s></p>", sAllowContDefault, permDocSz, permMultiSz, sAllowContMulti);
        }
        else if(isType === "AN") { // 전체파일(PDF변환X)의 경우
            rtnMsg = scutilo.getMsg("<p class=\"fc_green\">※ 첨부가능한 파일 형식</p><p>- 일반문서(<%s>MB까지 첨부가능) : <%s> </p><p>- 멀티미디어자료(<%s>MB까지 첨부가능) : <%s></p>", permDocSz, sAllowContDefault, permMultiSz, sAllowContMulti);
        }
        else {
            rtnMsg = scutilo.getMsg("※ 첨부가능한 파일 형식 : <%s> (PDF파일로 자동변환, <%s>MB까지 첨부가능)", sAllowContDefault, permDocSz);
        }

        if(dispElement != null && dispElement.setLabel != null) {
            dispElement.setLabel(rtnMsg);
        }

        return rtnMsg;
    }
    catch (e) {
        _error("pspsoltn.allowTypeCont", "error", e.stack);
    }
}

/**
*
* @param  {edmsFileIds : 첨부파일EDMS_ID,
*          elpUserId   : 사용자ID,
*          scopeId     : 화면스코프ID,
*          callback    : 콜백함수,
*          fnErr       : 에러시 함수}
* @return
* ============= ============ ==========================
*  Date          Author       Description
* ============= ============ ==========================
*  2023.08.07.   우근석       [NELS]최초 생성
* ============= ============ ==========================
*/
pspsoltn.fnPdfValidate = function(dltObj, fnSucc) {
    dltObj.setColumnFilter({
        type: 'func', colIndex: "serverFileName", key: function (cellData, tmpParam, rowIdx) {
            return pspsoltn.getFileExt(cellData) === "pdf";
        }, condition: 'and'
    });
    let dltFilteredData = dltObj.getAllFilteredJSON();
    dltObj.clearFilter();

    if(dltFilteredData.length > 0) {
        com.executeAjax({
            action: "/psp/pspcom/selectPdfValidate.on",
            requestData: JSON.stringify({
                "dlt_fileLst" : dltFilteredData
            }),
            mode: "asynchronous",
            mediatype: "application/json",
            method: "POST",
            success: function (_data) {
                var dltFileObj = _data?.responseJSON?.data?.dltFileLst;
                var targetLst = dltFileObj.filter((fileObj)=> fileObj.errPdfYn == "Y");

                if(targetLst.length > 0) {
                    var fileNms = "";
                    for(var idx=0, len=targetLst.length; idx < len; idx++ ) {
                        fileNms += "<br>"+targetLst[idx].serverFileName+ "("+targetLst[idx].errPdMsg+")";
                    }
                    for(var fileObj of targetLst) {
                        // filePath
                        var idx = dltObj.getMatchedIndex("rowID", fileObj.rowID);
                        dltObj.removeRow(idx);
                        pspsoltn.deleteFileOnServer(fileObj.serverFilePath);
                    }
                    if(targetLst.length == dltObj.getRowCount()) {
                        scutilo.showMsg(scglblo.MSG.CONFIRM, scutilo.getMsg(pspmsg.PSP.I_0484, fileNms));
                    }
                    else {
                        scutilo.showMsg(scglblo.MSG.CONFIRM, scutilo.getMsg(pspmsg.PSP.I_0483, fileNms), function(result) {
                            if(dltObj.getRowCount() > 0) {
                                fnSucc.call(this);
                            }
                        });
                    }
                }
                else {
                    fnSucc.call(this);
                }
            },
            error: function (e) {
                console.error(e);
            },
        });
  }
  else {
      fnSucc.call(this);
  }
};


/**
 * PDF 텍스트추출여부 확인
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.07.18.   우근석        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspsoltn.fnPdfExtractTxtYn = function(dltObj, fnSucc) {

    var fnErr = function() {

    }
    dltObj.setColumnFilter({
        type: 'func', colIndex: "serverFileName", key: function (cellData, tmpParam, rowIdx) {
            return pspsoltn.getFileExt(cellData) === "pdf";
        }, condition: 'and'
    });
    let dltFilteredData = dltObj.getAllFilteredJSON();
    dltObj.clearFilter();

    if(dltFilteredData.length > 0) {
          com.executeAjax({
              action: "/psp/pspcom/selectPdfExtractTxt.on",
              requestData: JSON.stringify({
                  "dlt_fileLst" : dltFilteredData
              }),
              mode: "asynchronous",
              mediatype: "application/json",
              method: "POST",
              // processMsg : "PDF파일의 문자정보의 검색 및 추출여부를 확인하고 있습니다.", // 메시지문자열
              success: function (_data) {

                  var dltFileObj = _data?.responseJSON?.data?.dltFileLst;
                  var errtLst = dltFileObj.filter((fileObj)=> fileObj.errPdfYn == "Y");
                  var targetLst = dltFileObj.filter((fileObj)=> fileObj.txtExtractYn == "N" && fileObj.errPdfYn != "Y");
                  if(errtLst.length > 0 || targetLst.length > 0) {
                      var errfileNms    = "";
                      var fileNms       = "";
                      for(var idx=0, len=errtLst.length; idx < len; idx++ ) {
                          errfileNms += "<br>"+errtLst[idx].serverFileName+ "("+errtLst[idx].errPdMsg+")";
                      }
                      for(var idx=0, len=targetLst.length; idx < len; idx++ ) {
                          fileNms += "<br>"+targetLst[idx].serverFileName+ "("+targetLst[idx].errPdMsg+")";
                      }

                      var showMsg   = "";
                      var isType    = true;
                      // 첨부파일이 전부 오류인경우
                      if(errtLst.length > 0  && targetLst.length == 0) {
                          showMsg   = scutilo.getMsg(pspmsg.PSP.I_0484, errfileNms);
                          isType    = false;
                      } // 텍스트만 추출안된 경우
                      else if(errtLst.length == 0  && targetLst.length > 0) {
                          showMsg = scutilo.getMsg(pspmsg.PSP.I_0482, fileNms);
                      }// PDF오류이면서 텍스트가 추출안된경우
                      else {
                          showMsg = scutilo.getMsg(pspmsg.PSP.I_0482, fileNms);
                          showMsg += "<br>"+scutilo.getMsg(pspmsg.PSP.I_0484, errfileNms);
                      }

                      if(scutilo.isNotEmpty(showMsg) ) {
                          for(var fileObj of errtLst) {
                              // filePath
                              var idx = dltObj.getMatchedIndex("rowID", fileObj.rowID);
                              dltObj.removeRow(idx);
                              pspsoltn.deleteFileOnServer(fileObj.serverFilePath);
                          }

                          if(isType) {
                              scutilo.showConfirm(scglblo.MSG.CONFIRM, showMsg, function(result) {
                                  if (result.clickValue) {
                                      fnSucc.call(this);
                                  }
                                  else {
                                      // 첨부파일 삭제
                                      for(var fileObj of targetLst) {
                                          // filePath
                                          var idx = dltObj.getMatchedIndex("rowID", fileObj.rowID);
                                          dltObj.removeRow(idx);
                                          pspsoltn.deleteFileOnServer(fileObj.serverFilePath);
                                      }
                                      if(dltObj.getRowCount() > 0) {
                                          fnSucc.call(this);
                                      }
                                  }
                              });
                          }
                          else {
                              scutilo.showMsg(scglblo.MSG.CONFIRM, showMsg);
                          }
                      }
                  }
                  else {
                      fnSucc.call(this);
                  }
              },
              error: function (e) {
                  console.error(e);
              },
          });
    }
    else {
        fnSucc.call(this);
    }
};
