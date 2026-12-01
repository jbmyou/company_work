/**
 * <pre>
 * 전자소송포탈 '화면' 처리와 관련된 공통 js 
 * </pre>
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2022.10.20.                   [NELS]최초 생성
 *  2026.03.01.                   [26A-PSP-0025]대전대구광주회생법원 개원에 따른 개선
 *  2026.06.22.                   [PDRB]2025년 사법업무전산화시스템 고도화 사업(개인정보보호조치 등)
 *  2026.11.12.                   [26A-PSP-0144]형사공판 재모,재치노 사건부호 추가
 * ============= ============ ==========================
 */

var pspscrn = {
  SYSTEM : "PSP",
  BANNER_DISPLAY_IMG_COUNT : 5,
  CD_DATA_ID: "dlt_aaoMainCode",
  CORT_DATA_ID: "dlt_aaoMainCort",
  PAGE_INQ_CNT_YN: false
};

/**
 * <pre>
 * 법원목록 DATASET ID - 화면에서 세팅할 임시 DATASET ID
 * </pre>
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.getCortDataId = function() {
    return pspscrn.CORT_DATA_ID;
};

/**
 * <pre>
 * 웹스퀘어 데이터 콜렉션(dataList,dataMap,linkedDataList) 객체를 찾아 반환한다.
 *
 * @return {String} - 웹스퀘어 데이터 콜렉션 객체
 * </pre>
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.getMainDataClct = function(dataLstId) {
    var dataClct = scutilo.getSCMain().$p.top()[dataLstId];

    if(! dataClct) {
        console.error("존재하지 않는 데이터콜렉션 ID입니다. dataLstId-->", dataLstId);
    }
    return dataClct;
}

/**
 * <pre>
 * 전자소송포털 화면상 데이터 component 초기 binding 처리
 *  - 샘플 처리용
 * </pre>
 *
 * @parameter
 *     - initParam : 바인딩 데이터(필수)
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.setInitComponent = function(initParam){
  var comp = null;

  for(var i = 0;  i < initParam.length; i++){
    comp = initParam[i];

    if(comp.dataSetKnTyp == "sccdo" && comp.uprElpPrptId == "lwstDvs"){
      sccdo.loadIntgCdLst(scglblo.SYSTM.STG + scglblo.DELIMITER.HYPHEN + comp.intgGrpCd); //DOC_CL_CD , CS_DVS_CD
      sccdo.setSystm(scglblo.SYSTM.STG);
      sccdo.bindIntgCdLst(comp.compId, comp.intgGrpCd);
    }else if(comp.dataSetKnTyp == "sccdo" && comp.uprElpPrptId == "moblDvs"){
      sccdo.loadIntgCdLst(scglblo.SYSTM.STG + scglblo.DELIMITER.HYPHEN + comp.intgGrpCd); //DOC_CL_CD , CS_DVS_CD
      sccdo.setSystm(scglblo.SYSTM.STG);
      pspscrn.bindIntgCdLstCdToVal(comp.compId, comp.intgGrpCd);

    }else if(comp.dataSetKnTyp == "sccorto" && comp.uprElpPrptId == "cort"){
      sccorto.bindCortLstByTyp(comp.compId, comp.filter); //60708090, 65, 71 유형도 있음.
    }else{
      if(comp.dataSetKnTyp == "comCd"){
        var params = {
                "dma_param" : {
                        "uprElpPrptId"  : comp.uprElpPrptId
                }
            };

        pspscrn.initCommCd(params, comp.compId, comp.dataSetId);
      }
    }
  }
};


/**
 * <pre>
 * 전자소송포털 공통코드 목록 조회 - component binding 처리
 * label값을 value값과 동일하게 출력
 * </pre>
 *
 * @parameter
 *     - compId(바인딩할 component id) : 필수
 *     - intgGrpCd(공통그룹코드) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.bindIntgCdLstCdToCd = function(compId, intgGrpCd){
  var scopeId = $p.getFrameId();
  var _self = sccdo;
  if(null == scopeId){
    scopeId = "mf_pfwork";
  }

  var comp = psp.componentById(compId, "");

  compId = comp.id.replace(scopeId + "_", "");

  var dataId = compId + String(Math.random());

  var dataLstId = pspscrn.createDataLst({
    scopeId: scopeId,
    dataId: dataId,
    dataLstFieldInf: pspscrn.getMainDataClct(pspscrn.CD_DATA_ID).cellIdList,
    getDataFunc: _self.getIntgCdLst.bind(_self, intgGrpCd),
  });

  pspscrn.bindComponentData({
        scopeId: scopeId,
        compId: compId,
        dataLstId: dataLstId,
        label: 'intgCdNm',
        value: 'intgCdNm',
    });
};


/**
 * <pre>
 * 전자소송포털 공통코드 목록 조회 - component binding 처리
 * label값을 value값과 동일하게 출력
 * sub프레임 구조일 경우 sub프레임 id값을 같이 변수 처리
 * </pre>
 *
 * @parameter
 *     - compId(바인딩할 component id) : 필수
 *     - intgGrpCd(공통그룹코드) : 필수
 *     --frameId(sub프레임 id) : 선택
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.bindIntgCdLstCdToVal = function(compId, intgGrpCd, frameId){
  if(scutilo.isEmpty(frameId)){
    pspscrn.bindIntgCdLstCdToCd(compId, intgGrpCd);
  }else{
    var scopeId = $p.getFrameId();
    var _self = sccdo;
    if(null == scopeId){
      scopeId = "mf_pfwork_" + frameId;
    }

    var comp = psp.componentById(frameId + "_" + compId, "");
    compId = comp.id.replace(scopeId + "_" + frameId + "_", "");
    var dataId = compId + String(Math.random());

    var dataLstId = pspscrn.createDataLst({
      scopeId: scopeId,
      dataId: dataId,
      dataLstFieldInf: pspscrn.getMainDataClct(pspscrn.CD_DATA_ID).cellIdList,
      getDataFunc: _self.getIntgCdLst.bind(_self, intgGrpCd),
    });
    pspscrn.bindComponentData({
      scopeId: scopeId,
      compId: compId,
      dataLstId: dataLstId,
      label: 'intgCdNm',
      value: 'intgCdNm',
    });
  }
};


/**
 * <pre>
 * 전자소송포털 공통코드 목록 조회 - component binding 처리
 * </pre>
 *
 * @parameter
 *     - params(공통코드 테이블 상위 그룹 코드) : 필수
 *     - compId(바인딩할 component id) : 필수
 *     - dsId(바인딩할 dataList id) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.initCommCd = function(params, compId, dsId){
  var comCd = null;
  var url = psp.CONTEXT_ROOT + "/pspcom/comcd.on";

  com.executeAjax({
    action: url,
    mode: "synchronous",
    mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
    requestData: JSON.stringify(params),
    success: function(_data) {
      comCd = _data.responseJSON.data.dlt_comCd;
    },
  });


  var comp = psp.componentById(compId);
  var ds = psp.componentById(dsId);

  ds.setJSON(comCd);
};


/**
 * <pre>
 * 전자소송포털 공통코드 목록 조회 - component binding 처리
 * </pre>
 *
 * @parameter
 *     - params(공통코드 테이블 상위 그룹 코드) : 필수
 *     - compId(바인딩할 component id) : 필수
 *     - dsId(바인딩할 dataList id) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.initCommCdChild = function(params, compId, dsId, frameId){
  var comCd = null;
  var url = psp.CONTEXT_ROOT + "/pspcom/comcd.on";

  com.executeAjax({
    action: url,
    mode: "synchronous",
    mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
    requestData: JSON.stringify(params),
    success: function(_data) {
      comCd = _data.responseJSON.data.dlt_comCd;
    },
  });


  var comp = psp.componentById(frameId + "_" + compId);
  var ds = psp.componentById(frameId + "_" +dsId);

  ds.setJSON(comCd);
};


/**
 * <pre>
 * 전자소송포털 공통코드 목록 조회 -wframe의 component binding 처리
 * </pre>
 *
 * @parameter
 *     - params(공통코드 테이블 상위 그룹 코드) : 필수
 *     - compId(바인딩할 component id) : 필수
 *     - dsId(바인딩할 dataList id) : 필수
 *     - wframe(WFRAME id) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.initCommCdWframe = function(params, compId, dsId, wframe){
  var comCd = null;
  var url = psp.CONTEXT_ROOT + "/pspcom/comcd.on";

  com.executeAjax({
    action: url,
    mode: "synchronous",
    mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
    requestData: JSON.stringify(params),
    success: function(_data) {
      comCd = _data.responseJSON.data.dlt_comCd;
    },
  });

  var wFName = "mf_pfwork_"+wframe+".getWindow()."+dsId;
  var ds = eval(wFName);

  ds.setJSON(comCd);
};


/**
 * <pre>
 * 전자소송포털 공통코드(상위코드가 PSP) 목록 조회 - component binding 처리
 * </pre>
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.initPspCommCd = function(){
  var comCd = null;
  var url = psp.CONTEXT_ROOT + "/pspcom/comcd.on";
  var params = {
            "dma_param": {
                    "uprElpPrptId"  : "psp"
            }
        };

  com.executeAjax({
    action: url,
    mode: "synchronous",
    mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
    requestData: JSON.stringify(params),
    success: function(_data) {
      comCd = _data.responseJSON.data.dlt_comCd;
    },
  });


  return comCd;
};

/**
 * <pre>
 * 사건번호 조회 사건연도 자동 세팅
 * </pre>
 * @parameter
 *     - compId(component id) : 필수
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.initCsYr = function(compId){
  var comCd = pspscrn.initPspCommCd();
  var idx = 0;
  var initCsYr = null;
  var today = new Date();
  var todayYear = today.getFullYear();

  for(var i = 0; i < comCd.length; i++){
    if(comCd[i].elpPrptId == "psp.case.init.year"){
      idx = i;
    }
  }

  initCsYr = parseInt(comCd[idx].elpPrptVal);

  var comp = psp.componentById(compId);
  comp.removeAll(true);

  var listCnt = todayYear - initCsYr + 1;
  idx = 0;

  for(var i = 0; i < listCnt; i++){
    comp.addItem( todayYear - i, todayYear -i,  idx + i);
  }

};



/**
 * <pre>
 * 전자소송포털 공통코드 목록 조회 - dataset binding 처리
 * </pre>
 *
 * @parameter
 *     - params(공통코드 테이블 상위 그룹 코드) : 필수
 *     - ds(바인딩할 dataLis) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.setPspDsCommCd = function(params, ds){
  var comCd = null;
  var url = psp.CONTEXT_ROOT + "/pspcom/comcd.on";

  com.executeAjax({
    action: url,
    mode: "synchronous",
    mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
    requestData: JSON.stringify(params),
    success: function(_data) {
      comCd = _data.responseJSON.data.dlt_comCd;
    },
  });

  ds.setJSON(comCd);
};


/**
 * <pre>
 * STG 시스템 공통코드 목록 조회 - dataset binding 처리
 * </pre>
 *
 * @parameter
 *     - intgGrpCd(공통코드 테이블 상위 그룹 코드) : 필수
 *     - ds(바인딩할 dataList) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.setSccdoDsCommCd = function(intgGrpCd, ds){
  sccdo.loadIntgCdLst(scglblo.SYSTM.STG + scglblo.DELIMITER.HYPHEN + intgGrpCd); //DOC_CL_CD , CS_DVS_CD
  sccdo.setSystm(scglblo.SYSTM.STG);

  var comCd = null;

  comCd = sccdo.getIntgCdLst(intgGrpCd);
  var jsonComCd = JSON.stringify(comCd);
  var jsonData = JSON.parse(jsonComCd);

  ds.setJSON(jsonData);
};

/**
 * <pre>
 * 시스템별 공통코드 목록 조회 - dataset binding 처리
 * </pre>
 *
 * @parameter
 *     - systemCd(시스템 코드) : 필수
 *     - intgGrpCd(공통코드 테이블 상위 그룹 코드) : 필수
 *     - ds(바인딩할 dataList) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.setSccdoDsCommCdBySystemCd = function(systemCd, intgGrpCd, ds){
  sccdo.loadIntgCdLst(systemCd + scglblo.DELIMITER.HYPHEN + intgGrpCd); //DOC_CL_CD , CS_DVS_CD
  sccdo.setSystm(systemCd);

  var comCd = null;

  comCd = sccdo.getIntgCdLst(intgGrpCd);
  var jsonComCd = JSON.stringify(comCd);
  var jsonData = JSON.parse(jsonComCd);

  ds.setJSON(jsonData);
};


/**
 * <pre>
 * 시스템별/task별 공통코드 목록 조회 - dataset binding 처리
 * </pre>
 *
 * @parameter
 *     - systemCd(시스템 코드) : 필수
 *     - taskCd(테스크 코드) : 필수
 *     - intgGrpCd(공통코드 테이블 상위 그룹 코드) : 필수
 *     - ds(바인딩할 dataList) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.setSccdoDsCommCdByTaskCd = function(systemCd, taskCd, intgGrpCd, ds){
  sccdo.loadIntgCdLst(systemCd +  scglblo.DELIMITER.HYPHEN + taskCd + scglblo.DELIMITER.HYPHEN + intgGrpCd); //DOC_CL_CD , CS_DVS_CD
  sccdo.setTask(systemCd, taskCd);

  var comCd = null;

  comCd = sccdo.getIntgCdLst(intgGrpCd);

  var jsonComCd = JSON.stringify(comCd);
  var jsonData = JSON.parse(jsonComCd);

  ds.setJSON(jsonData);
};


/**
 * <pre>
 * 시스템, TASK에 관계없이 - dataset binding 처리
 * </pre>
 *
 * @parameter
 *     - systemCd(시스템 코드) : 필수
 *     - taskCd(테스크 코드) : 필수
 *     - intgGrpCd(공통코드 테이블 상위 그룹 코드) : 필수
 *     - ds(바인딩할 dataList) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.08.22.   우근석         [NELS] 최초생성
 * 2025.10.14.   김정순         [CELS] 영장,즉결 추가
 * ============= ============ ==========================
 */
pspscrn.setIntgGrpDsCommCd =  function (systmCd, jdcpcOfcwkTaskTypCd, intgGrpCd, ds) {
    var systmCds = [
        scglblo.SYSTM.LBA // 본안사무
      , scglblo.SYSTM.LDC // 독촉사무
      , scglblo.SYSTM.LHB // 형사보호사무
      , scglblo.SYSTM.LHG // 형사공판사무
      , scglblo.SYSTM.LHP // 회생파산사무
      , scglblo.SYSTM.LHY // 형사약식사무
      , scglblo.SYSTM.LJH // 집행사무
      , scglblo.SYSTM.LKS // 기타사건사무
      , scglblo.SYSTM.LKT // 공탁사무
      , scglblo.SYSTM.LSC // 신청사무
      , scglblo.SYSTM.LYJ // 영장
      , scglblo.SYSTM.LGS // 즉결
    ].join("|");

    var intgGrpCds = [
        "DXDY_RSLT_CD"          // 기일결과코드
        ,"DXDY_KND_CD"          // 기일종류코드
        ,"DXDY_LTR_DSGN_RSN_CD" // 기일추후지정사유코드
        ,"BTPRT_DVS_CD"         // 당사자구분코드
        ,"ORDDCS_DVS_CD"        // 명령결정구분코드
        ,"OFDOC_DVS_CD"         // 문건구분코드
        ,"DOC_CL_CD"            // 문서분류코드
        ,"DLVRBL_DVS_CD"        // 송달물구분코드
        ,"DLVRPL_DVS_CD"        // 송달처구분코드
        ,"INVRCD_KND_CD"        // 조서종류코드
        ,"ULTMT_DVS_CD"         // 종국구분코드
        ,"ENTRS_KND_CD"         // 촉탁종류코드
        ,"APLY_CS_KND_CD"       // 신청사건종류코드
        ,"AUCTN_CS_NM_CD"       // 경매사건명코드
        ,"ETEXEC_CS_NM_CD"      // 기타집행사건명코드
    ].join("|");

     if(systmCd.match(systmCds) && intgGrpCd.match(intgGrpCds)) {
         // 타입코드
         pspscrn.setSccdoDsCommCdByTaskCd (systmCd, jdcpcOfcwkTaskTypCd, intgGrpCd, ds);
     }
     else {
         // 시스템코드ds
         pspscrn.setSccdoDsCommCdBySystemCd (systmCd, intgGrpCd, ds);
     }
}


/**
 * <pre>
 * 통합코드 형태별 바인딩 일괄처리
 * </pre>
 *
 * @parameter
      [ ["LBA-CV",    [
            "BTPRT_DVS_CD-" + rad_btprtDvsCd.getID()]],             // 당사자구분코드
        ["LBA",  [
            "BTPRT_PRSNL_DVS_CD-" + sbx_btprtPrsnlDvsCd.getID(),    // 인격구분코드
            "AGNT_DVS_CD-" + sbx_agntDvsCd.getID()]],               // 대리인구분코드
        ["STG", [
            "NTNLTY_CD-"+ sbx_btprtNtnltyCd.getID(),                // 국적코드
            "MBL_TPHN_IDNT_NO_CD-" + sbx_mblTelno.getID(),          // 휴대번국번조회
            "GNRL_TPHN_AREA_NO_CD-"+ sbx_telno.getID() + scglblo.DELIMITER.COMMA + sbx_workPlcFaxno.getID(),
            "EML_DMN_ADDR_DVS_CD-" + sbx_eml1.getID() + scglblo.DELIMITER.COMMA + sbx_eml2.getID()]],
        ["PSP", ["RPRSV_JBGRD_CD-" + sbx_orgnzRprs.getID()]]]; *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.08.22.   우근석         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.setIntgCdBnd = function (intgGrpCds) {
    var isDataList = function (compId) {
        var objType = "";
        try {
            objType = $p.getComponentById(compId).getObjectType();
        }
        catch {
            objType = "";
        }
        return scutilo.isNotEmpty(objType) && objType == "dataList";
    }

    var isValbyLabel = function() {

    }


    if (scutilo.isNotEmpty(intgGrpCds)) {
        var reqGrpCds = [];

        for (var idx = 0, len = intgGrpCds.length; idx < len; idx++) {
            var mstGrpCd =  intgGrpCds[idx];
            for(var jdx = 0, jlen = mstGrpCd[1].length; jdx < jlen; jdx++) {
                reqGrpCds.push([mstGrpCd[0], mstGrpCd[1][jdx].split(scglblo.DELIMITER.HYPHEN)[0]].join(scglblo.DELIMITER.HYPHEN));
            }
        }
        sccdo.loadIntgCdLst(reqGrpCds.join(","));
        for (var idx = 0, len = intgGrpCds.length; idx < len; idx++) {
            var mstGrpCd =  intgGrpCds[idx];
            for(var jdx = 0, jlen = mstGrpCd[1].length; jdx < jlen; jdx++) {
                var cds     = mstGrpCd[1][jdx].split(scglblo.DELIMITER.HYPHEN);
                var codeId  = cds[0];
                var eles    = cds[1].split(scglblo.DELIMITER.COMMA);
                var isLabel = "";
                if(cds.length > 2) {
                    isLabel = cds[2];
                }

                for(var ele of eles) {
                    if(scutilo.isNotEmpty($p.getComponentById(ele))) {
                        var grpcds = mstGrpCd[0].split(scglblo.DELIMITER.HYPHEN);
                        if(grpcds.length > 1) {
                            sccdo.setTask(grpcds[0], grpcds[1]);
                        }
                        else {
                            sccdo.setSystm(grpcds[0]);
                        }
                        if(isDataList(ele)) {
//                            console.log(`datalist 아직 구성중이에요---> ${ele}`);
                        }
                        else {
                            if(scutilo.isNotEmpty(isLabel)) {
                                pspscrn.bindIntgCdLstCdToCd(ele, codeId);
                            }
                            else {
                                sccdo.bindIntgCdLst(ele, codeId);
                            }
                        }
                    }
                    else {
//                        console.log(`continue 없어요 ---> ${ele}`);
                    }
                }
            }
        }
    }
}

///**
// * <pre>
// * 소송유형코드목록조회
// * </pre>
// *
// * @parameter
// *  compId(바인딩할 component id) : 필수
// *  isAll(전체표시여부 true(표시)/false(표시안함)) : 필수
// *  wframe(프레임명) :옵션
// *
// * ============= ============ ==========================
// *  Date          Author       Description
// * ============= ============ ==========================
// * 2023.02.07.   전성영         [NELS] 최초생성
// * ============= ============ ==========================
// */
//pspscrn.selLwstTypCdLst = function(compId, isAll, wframe){
//    var resultLwstTyp = null;
//    //소송유형코드목록조회를 한다.
//    com.executeAjax({
//        action: psp.CONTEXT_ROOT + "/pspcom/selectLwstTypCdLst.on",
//        mode: "synchronous",
//        method: "POST",
//        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
//        requestData: JSON.stringify({
//            isAll: isAll,
//        }),
//        success: function(_data) {
//            resultLwstTyp = _data.responseJSON.data.result;
//        },
//        error: function(e) {
//            alert("error code : " + e.responseStatusCode);
//        },
//    });
//
//    //스코프ID를 설정한다.
//    var scopeId = $p.getFrameId();
//    var _self = this;
//    if(null == scopeId){
//        scopeId = "mf_pfwork";
//    }
//
//    if(null != wframe){
//      scopeId = scopeId+ "_" + wframe;
//    }
//    //컴포턴트ID를 설정한다.
//    var comp = psp.componentById(compId, "");
//    compId = comp.id.replace(scopeId + "_", "");
//
//    //목록의 필드값을 설정한다.
//    var dataLstFieldInf = [];
//    if(resultLwstTyp.length > 0) {
//        for(var key in resultLwstTyp[0]) {
//            dataLstFieldInf.push(key);
//        }
//    }
//
//    //DataCollection ID를 설정한다.
//    //var dataId = compId + String(Math.random());
//    //data:dlt_dtlTyp.lwstTyp :소송유형[ID동일]
//    var dataId = "dlt_lwstTyp";
//
//    var dataLstId = pspscrn.createDataLst({
//        scopeId: scopeId,
//        dataId: dataId,
//        dataLstFieldInf: dataLstFieldInf,
//        getDataFunc: function() {
//            return resultLwstTyp;
//        },
//    });
//
//
//    //DataCollection에 바인드시킨다.
//    pspscrn.bindComponentData({
//        scopeId: scopeId,
//        compId: compId,
//        dataLstId: dataLstId,
//        label: 'label',
//        value: 'value',
//    });
//
//};

/**
 * <pre>
 * 소송유형코드목록조회
 *
 * 1.dataCollection 생성 ->  ID에  label, value 생성
 * 2.소송유형 selectBox -> BindItemSet 체크 -> NodeSet:dataCollection Id 선택 -> Label : label 선택 -> Value : value 선택
 *  * </pre>
 *
 * @parameter
 *  dcId(데이터콜렉션ID): 필수
 *  isAll(전체표시여부 true(표시)/false(표시안함)) : 필수
 *
 * @return JSON{label:코드명, value:코드값}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.07.   전성영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.selLwstTypCdLst = function(dcId, isAll){
    var resultLwstTyp = null;
    //소송유형코드목록조회를 한다.
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/selectLwstTypCdLst.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            isAll: isAll,
        }),
        success: function(_data) {
            resultLwstTyp = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    //jsonData 생성
    var jsonData = JSON.parse(JSON.stringify(resultLwstTyp));

    //DataCollention에 값 설정
    dcId.setJSON(jsonData);
};

///**
// * <pre>
// * 소송상세유형코드목록조회
// * </pre>
// *
// * @parameter
// *  compId(바인딩할 component id) : 필수
// *  lwstTypCd(소송유형코드) : 필수
// *  wframe(프레임명) :옵션
// * ============= ============ ==========================
// *  Date          Author       Description
// * ============= ============ ==========================
// * 2023.02.07.   전성영         [NELS] 최초생성
// * ============= ============ ==========================
// */
//pspscrn.selLwstDtlTypCdLst = function(compId, lwstTypCd, wframe){
//    var resultLwstDtlTyp = null;
//    com.executeAjax({
//        action: psp.CONTEXT_ROOT + "/pspcom/selectLwstDtlTypCdLst.on",
//        mode: "synchronous",
//        method: "POST",
//        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
//        requestData: JSON.stringify({
//            lwstTypCd: lwstTypCd,
//        }),
//        success: function(_data) {
//          resultLwstDtlTyp = _data.responseJSON.data.result;
//        },
//        error: function(e) {
//            alert("error code : " + e.responseStatusCode);
//        },
//    });
//
//    //스코프ID를 설정한다.
//    var scopeId = $p.getFrameId();
//    var _self = this;
//    if(null == scopeId){
//        scopeId = "mf_pfwork";
//    }
//
//    if(null != wframe){
//      scopeId = scopeId+ "_" + wframe;
//    }
//
//    //컴포턴트ID를 설정한다.
//    var comp = psp.componentById(compId, "");
//    compId = comp.id.replace(scopeId + "_", "");
//
//    //목록의 필드값을 설정한다.
//    var dataLstFieldInf = [];
//    if(resultLwstDtlTyp.length > 0) {
//        for(var key in resultLwstDtlTyp[0]) {
//            dataLstFieldInf.push(key);
//        }
//    }
//
//    //DataCollection ID를 설정한다.
//    //var dataId = compId + String(Math.random());
//    //data:dlt_dtlTyp.lwstDtlTyp :소송상세유형(ID동일)
//    var dataId = "dlt_lwstDtlTyp";
//
//    var dataLstId = pspscrn.createDataLst({
//        scopeId: scopeId,
//        dataId: dataId,
//        dataLstFieldInf: dataLstFieldInf,
//        getDataFunc: function() {
//            return resultLwstDtlTyp;
//        },
//    });
//
//    //DataCollection에 바인드시킨다.
//    pspscrn.bindComponentData({
//        scopeId: scopeId,
//        compId: compId,
//        dataLstId: dataLstId,
//        label: 'label',
//        value: 'value',
//    });
//};

/**
 * <pre>
 * 소송상세유형코드목록조회
 *
 * 1.dataCollection 생성 ->  ID에  label, value 생성
 * 2.소송상세유형 selectBox -> BindItemSet 체크 -> NodeSet:dataCollection Id 선택 -> Label : label 선택 -> Value : value 선택
 * </pre>
 *
 * @parameter
 *  dcId(데이터콜렉션ID): 필수
 *  elctnLwstTaskTypCd(전자소송업무유형코드) : 필수
 * @return JSON{label:코드명, value:코드값}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.07.   전성영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.selLwstDtlTypCdLst = function(dcId, elctnLwstTaskTypCd){
    var resultLwstDtlTyp = null;
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/selectLwstDtlTypCdLst.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
          elctnLwstTaskTypCd: elctnLwstTaskTypCd,
        }),
        success: function(_data) {
          resultLwstDtlTyp = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    //jsonData 생성
    var jsonData = JSON.parse(JSON.stringify(resultLwstDtlTyp));

    //DataCollention에 값 설정
    dcId.setJSON(jsonData);
};

///**
// * <pre>
// * 소송유혈별 법원목록조회
// * </pre>
// *
// * @parameter
// *  compId(바인딩할 component id) : 필수
// *  lwstTypCd(소송유형코드) : 필수
// *  pgmId(프로그램ID) : 필수
// *  sim(심급) : 필수
// *  isAll(전체표시여부 true(표시)/false(표시안함)) : 필수
// *  wframe(프레임명) :옵션
// *
// * ============= ============ ==========================
// *  Date          Author       Description
// * ============= ============ ==========================
// * 2023.02.07.   전성영         [NELS] 최초생성
// * ============= ============ ==========================
// */
//pspscrn.selMyCortCdLst = function(compId, lwstTypCd, pgmId, sim, isAll, wframe){
//    var resultMyCortCd = null;
//    com.executeAjax({
//        action: psp.CONTEXT_ROOT + "/pspcom/selectMyCortCdLst.on",
//        mode: "synchronous",
//        method: "POST",
//        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
//        requestData: JSON.stringify({
//            lwstTypCd: lwstTypCd,
//            pgmId: pgmId,
//            sim: sim,
//            isAll: isAll,
//        }),
//        success: function(_data) {
//          resultMyCortCd = _data.responseJSON.data.result;
//        },
//        error: function(e) {
//            alert("error code : " + e.responseStatusCode);
//        },
//    });
//
//    //스코프ID를 설정한다.
//    var scopeId = $p.getFrameId();
//    var _self = this;
//    if(null == scopeId){
//        scopeId = "mf_pfwork";
//    }
//
//    if(null != wframe){
//      scopeId = scopeId+ "_" + wframe;
//    }
//
//    //컴포턴트ID를 설정한다.
//    var comp = psp.componentById(compId, "");
//    compId = comp.id.replace(scopeId + "_", "");
//
//    //목록의 필드값을 설정한다.
//    var dataLstFieldInf = [];
//    if(resultMyCortCd.length > 0) {
//        for(var key in resultMyCortCd[0]) {
//            dataLstFieldInf.push(key);
//        }
//    }
//
//    //DataCollection ID를 설정한다.
//    //var dataId = compId + String(Math.random());
//    //data:dlt_dtlTyp.cortCd :법원코드(ID동일)
//    var dataId = "dlt_cortCd";
//
//    var dataLstId = pspscrn.createDataLst({
//        scopeId: scopeId,
//        dataId: dataId,
//        dataLstFieldInf: dataLstFieldInf,
//        getDataFunc: function() {
//            return resultMyCortCd;
//        },
//    });
//
//    //DataCollection에 바인드시킨다.
//    pspscrn.bindComponentData({
//        scopeId: scopeId,
//        compId: compId,
//        dataLstId: dataLstId,
//        label: 'label',
//        value: 'value',
//    });
//};

/**
 * <pre>
 * 소송유형별 법원목록조회
 *
 * 1.dataCollection 생성 ->  ID에  label, value 생성
 * 2.법원선택 selectBox -> BindItemSet 체크 -> NodeSet:dataCollection Id 선택 -> Label : label 선택 -> Value : value 선택
 * </pre>
 *
 * @parameter
 *  dcId(데이터콜렉션ID): 필수
 *  elctnLwstTaskTypCd(전자소송업무유형코드) : 필수
 *  pgmId(프로그램ID) : 필수
 *  sim(심급) : 필수
 *  isAll(전체표시여부 true(표시)/false(표시안함)) : 필수
 *  isMyCort(나의법원표시여부 Y(표시)/N(표시안함))
 * @return JSON{label:코드명, value:코드값}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.07.   전성영       [NELS] 최초생성
 * 2023.09.08.	 이상현		[NELS] 나의 법원 추가
 * ============= ============ ==========================
 */
pspscrn.selMyCortCdLst = function(dcId, elctnLwstTaskTypCd, pgmId, sim, isAll, isMyCort){
	if(scutilo.isEmpty(isMyCort)) {
		isMyCort = "Y";
	}
    var resultMyCortCd = null;
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/selectMyCortCdLst.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
          elctnLwstTaskTypCd: elctnLwstTaskTypCd,
            pgmId: pgmId,
            sim: sim,
            isAll: isAll,
            isMyCort: isMyCort,
        }),
        success: function(_data) {
          resultMyCortCd = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    //jsonData 생성
    var jsonData = JSON.parse(JSON.stringify(resultMyCortCd));

    //DataCollention에 값 설정
    dcId.setJSON(jsonData);
};

/**
 * <pre>
 * 법원별 사건구분목록조회
 *
 * 1.dataCollection 생성 ->  ID에  label, value 생성
 * 2.사건구분선택 selectBox -> BindItemSet 체크 -> NodeSet:dataCollection Id 선택 -> Label : label 선택 -> Value : value 선택
 * </pre>
 *
 * @parameter
 *  dcId(데이터콜렉션ID): 필수
 *  elctnLwstTaskTypCd(전자소송업무유형코드) : 필수
 *  elctnLwstTaskDltTypCd(전자소송업무상세유형코드) : 필수(없으면 "")
 *  cortCd(법원코드) : 필수
 *  pgmId(프로그램ID) : 필수
 *  sim(심급) : 필수(법원코드조회 시 입력한 심급 입력)
 * @return JSON{label:코드명, value:코드값}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.07.   전성영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.selCsDvsCdLst = function(dcId, elctnLwstTaskTypCd, elctnLwstTaskDtlTypCd, cortCd, pgmId, sim){
    var resultCsDvsCd = null;

    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/selectCsDvsCdLstByCortCd.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            elctnLwstTaskTypCd: elctnLwstTaskTypCd,
            elctnLwstTaskDtlTypCd: elctnLwstTaskDtlTypCd,
            cortCd:cortCd,
            pgmId:pgmId,
            sim: sim
        }),
        success: function(_data) {
        	resultCsDvsCd = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    //jsonData 생성
    var jsonData = JSON.parse(JSON.stringify(resultCsDvsCd));

    //DataCollention에 값 설정
    dcId.setJSON(jsonData);
};


/**
 * <pre>
 * 형사전자사본화 법원별 사건구분목록조회(PSP254용)
 * </pre>
 *
 * @parameter
 *  dcId(데이터콜렉션ID): 필수
 *  cortCd(법원코드) : 필수
 * @return JSON{label:코드명, value:코드값}
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.08.22.   황은관         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.selLhgCsDvsCdLst = function(dcId, cortCd ){
    var resultCsDvsCd = null;

    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/selectLhgCsDvsCdLstByCortCd.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            cortCd:cortCd
        }),
        success: function(_data) {
        	resultCsDvsCd = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    //jsonData 생성
    var jsonData = JSON.parse(JSON.stringify(resultCsDvsCd));
    //DataCollention에 값 설정
    dcId.setJSON(jsonData);
};


/**
 * <pre>
 * DATA Collection DATALIST 생성
 * </pre>
 * @parameter
 *  scopeId(화면 프레임 ID) : 필수
 *  dataId(DataList 생성 id) : 필수
 *  dataLstFieldInf(DataList 필드 정보) : 필수
 *  getDataFunc(데이터셋 처리 결과??) : 필수
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.createDataLst = function(param) {
    var sc = scutilo.isString(param.scopeId) ? $p.getComponentById(param.scopeId) : param.scopeId;
    if(! sc) {
        throw new Error("pspscrn.createDataLst error - scopeId 값을 추가해주세요. param-->", param)
    }
    else {
        if(! param.dataId) {
            throw new Error("pspscrn.createDataLst error - dataId 값을 추가해주세요. param-->", param);
        }
        else {
            // 데이터 키 생성
            var dataId = param.dataId;

            // dataLstId 값으로 dataList 찾기
            var dataListObj = sc.scope.$p.getComponentById(dataId);
            // dataList가 유효하면 dataList에 법원정보 바인딩
            if(dataListObj) {

            }
            // dataList가 유효하지 않으면 생성
            else {
                // 법원 데이터 DataCollection 생성
                var dataListOption = com._getCodeDataListOptions(param.dataLstFieldInf);
                // 데이터 키 생성
                dataListOption.id = dataId;
                // dataList 생성
                sc.scope.$p.data.create(dataListOption);
                // dataLstId 값으로 dataList 다시 찾기
                dataListObj = sc.scope.$p.getComponentById(dataId);
            }

            var resultData = param.getDataFunc();
            dataListObj.setJSON(resultData);
            return dataListObj.id;
        }
    }
};

/**
 * <pre>
 * psp 용 웹스퀘어 컴포넌트에 바인딩 공통용 함수
 * </pre>
 * @parameter
 *  scopeId(화면 프레임 ID) : 필수
 *  compId(바인딩 할 component id) : 필수
 *  dataLstId(Component 바인딩 할 DataList ID) : 필수
 *  label(출력 Label id) : 필수
 *  value(철략 Value id) : 필수
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.21.   이석원         [NELS] 최초생성
 * ============= ============ ==========================
 *
 */
pspscrn.bindComponentData = function(param) {
    var sc = $p.getComponentById(param.scopeId);
    if(! sc) {
        throw new Error("pspscrn.bindComponentData error - scopeId 값을 추가해주세요. param :", param)
    }
    else {
        if(! param.compId) {
            throw new Error("pspscrn.bindComponentData error - compId 값을 추가해주세요. param :", param);
        }
        else {
            var compArr = (param.compId).replaceAll(" ", "").split(",");
            for(var idx in compArr) {
                //컴포넌트 ID
                var aTmpCompId = compArr[idx].split(':');
                var tmpCompId = aTmpCompId[0];
                var tmpColId = aTmpCompId.length > 1 ? aTmpCompId[1] : null;
                var comp = sc.scope.$p.getComponentById(tmpCompId);
                if (null==comp) { comp = $p.getComponentById(tmpCompId); }
                if(comp) {
                    var compType = comp.getPluginName();
                    //그리드
                    if(compType === 'gridView') {
                        //setColumnNodeSet( colIndex , nodeset , label , value )
                        comp.setColumnNodeSet(tmpColId, "data:" + param.dataLstId, param.label, param.value);
                    }
                    //그리드 외 컴포넌트
                    else {
                        //setNodeSet( nodeset , label , value )
                        comp.setNodeSet("data:" + param.dataLstId, param.label, param.value);
                    }
                } else {
                    throw new Error("pspscrn.bindComponentData error - 컴포넌트를 찾을수 없습니다. param :", param);
                }
            }
        }
    }
};

/**
 * 웹스퀘어 컴포넌트에 지정한 데이터리스트를 바인딩 처리
 *
 * @param	componentId		컴포넌트ID
 * @param	dataListId		데이터리스트ID
 * @param	labelColumnId	라벨로 사용될 데이터리스트 컬럼ID
 * @param	valueColumnId	값으로 사용될 데이터리스트 컬럼ID
 * @param	scopeId			스코프ID(옵션)
 * @see		pspscrn.bindComponentData(param)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.08.24.    안종광        [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.bindData = function(componentId, dataListId, labelColumnId, valueColumnId, scopeId) {
	var obj = $p.getComponentById(componentId);
	try {
		if ( null==obj ) {
			obj = psp.componentById(componentId, scopeId);
		}
		var pnm = obj.getPluginName();
		'gridView'==pnm ? obj.setColumnNodeSet(componentId, "data:"+dataListId, labelColumnId, valueColumnId) //TODO: 그리드뷰는 수정필요 id부분
						: obj.setNodeSet("data:"+dataListId, labelColumnId, valueColumnId);
	}
	catch(e) {
		_error("[s#bindData]", e.message);
		throw new Error("컴포넌트(" + componentId + ")를 참조할 수 없습니다.");
	}
};

/**
 * 웹스퀘어 autoComplete 의 value 에 해당하는 dataCollection의 item 삭제
 * selectbox와 다르게 deleteItem을 제공하지 않기때문에 따로 구현
 *
 * @param  dcId :객체ID , value : 삭제할 item value
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.11.   황은관        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.autoCompleteDeleteItemValue = function(dcId, value) {
    var itemArray = dcId.getAllJSON();
    for(var i=0; i<itemArray.length; i++) {
        if(itemArray[i].value == value) {
            dcId.removeRow(i);
            return ;
        }
    }
}

/**
 * 웹스퀘어 autoComplete 에 set되는 dataCollection에 data 추가
 *
 * @param  dcId :객체ID , data : 추가할 data , index : 추가될 index(옵션, defualt는 getRowCount())
 * data 예시 : ['000215', '서울서부지방법원'] (dataCollection의 No 순서대로)
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.11.   황은관        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.autoCompleteInsertData = function(dcId , data, index) {
    var idx = dcId.getRowCount();
    if (null != index ){
        idx = index;
    }
    dcId.insertData(idx, data);
}


/**
 * 웹스퀘어 selectbox 의 value 에 해당하는 item 삭제
 *
 * @example ex) 1번, 2번 처럼 사용, 2번은 기존방식으로 구현시 사용
 * 1) psputils.selectboxDeleteItemValue(cbxSysCd, psp.C.SO_KIND_PCV)
 * 2) cbxSysCd.delOption = function(value) { return psputils.selectboxDeleteItemValue(cbxSysCd, value); };
 *    cbxSysCd.delOption(psp.C.SO_KIND_PCV);
 *
 * @param  selectboxId  객체ID, value 삭제할 item value
 * @return
 * @see    (asis) du.combo.delOption
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.02.   김성민        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.selectboxDeleteItemValue = function(selectboxId, value) {
    var idx = pspscrn.selectboxGetIndexValue(selectboxId, value);

    if(idx >= 0) {
        selectboxId.deleteItem(idx);
    };
}

/**
 * 웹스퀘어 selectbox와 autoComplete 의 value 에 해당하는 index
 *
 * @param  객체ID, value 검색할 value , dcId 검색할 데이터콜렉션ID (옵션)
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.02.   김성민        [NELS]최초 생성
 *  2023.04.11.   황은관        autoComplete 추가
 * ============= ============ ==========================
 */
pspscrn.selectboxGetIndexValue = function(selectboxId, value, dcId) {
    if(typeof(selectboxId) == 'undefined' || (selectboxId.getPluginName() != 'selectbox' && selectboxId.getPluginName() != 'autoComplete')) {
        return -1;
    }

    var itemArray = selectboxId.getItemArray();
    for(var i=0; i<itemArray.length; i++) {
        if(itemArray[i].value == value) {
            return i;
        }
    }

    return -1;
}

/**
 * 웹스퀘어 selectbox와 autoComplete 에서 index 에 해당하는 value
 *
 * @param  객체ID, index 검색할 index
 * @return
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.02.   김성민        [NELS]최초 생성
 *  2023.04.11.   황은관        autoComplete 추가
 * ============= ============ ==========================
 */
pspscrn.selectboxGetValueIndex = function(selectboxId, index) {
    if(typeof(selectboxId) == 'undefined' || (selectboxId.getPluginName() != 'selectbox' && selectboxId.getPluginName() != 'autoComplete')) {
        return null;
    }

    var itemArray = selectboxId.getItemArray();
    if(idex < itemArray.length) {
      return itemArray[index].value;
    }

    return null;
}

/**
 * 기타집행 업무에 따라서 해당 사건을 지원하는 법원과 사건구분을 보여준다.
 * 법원에 따라서 해당 사건을 지원하는 사건구분을 보여준다.
 * @param [dcId : 데이터콜렉션ID , elctnLwstTaskTypCd : 전자소송업무유형코드, cortCd : 법원코드, ofdocDvsCd : 문건구분코드, intgCsNmCd : 통합사건명코드,  csDvsInqCrtrVal : 사건구분조회기준값, elpEcdocMclCd : 소송포털전자문서중분류코드 ]
 * @return []
 * @see ECF000.cfSelSagbnBySysBubCd3
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.29.   황은관   [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.selCsDvsByLwstTypCortCd3 = function(dcId, elctnLwstTaskTypCd, cortCd, ofdocDvsCd, intgCsNmCd,  csDvsInqCrtrVal, elpEcdocMclCd){
    var resultCortCdLst = null;
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/selectCsDvsCdLst.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            elctnLwstTaskTypCd: elctnLwstTaskTypCd,
            cortCd: cortCd,
            ofdocDvsCd: ofdocDvsCd,
            intgCsNmCd: intgCsNmCd,
            csDvsInqCrtrVal: csDvsInqCrtrVal,
            elpEcdocMclCd: elpEcdocMclCd,
        }),
        success: function(_data) {
          resultCsDvsCdLst = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    //jsonData 생성
    var jsonData = JSON.parse(JSON.stringify(resultCsDvsCdLst));

    //DataCollention에 값 설정
    dcId.setJSON(jsonData);
}
/**
 * 형사보호 업무에따라 사건구분을 보여준다
 * 법원에 따라서 해당 사건을 지원하는 사건구분을 보여준다.
 * @param [dcId : 데이터콜렉션ID , elctnLwstTaskTypCd : 전자소송업무유형코드, cortCd : 법원코드, ofdocDvsCd : 문건구분코드, intgCsNmCd : 통합사건명코드,  csDvsInqCrtrVal : 사건구분조회기준값, jdcpcOfcwkTaskTypCd : 재판사무유형코드 ]
 * @return []
 * @see ECF000.cfSelSagbnBySysBubCd3
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.29.   황은관   [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.selCsDvsByLwstTypCelsCortCd = function(dcId, elctnLwstTaskTypCd, cortCd, ofdocDvsCd, intgCsNmCd, csDvsInqCrtrVal, jdcpcOfcwkTaskTypCd){
	var resultCortCdLst = null;
	com.executeAjax({
		action: psp.CONTEXT_ROOT + "/pspcom/selectCsDvsCdLst.on",
		mode: "synchronous",
		method: "POST",
		mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
		requestData: JSON.stringify({
			elctnLwstTaskTypCd: elctnLwstTaskTypCd,
			cortCd: cortCd,
			ofdocDvsCd: ofdocDvsCd,
			intgCsNmCd: intgCsNmCd,
			csDvsInqCrtrVal: csDvsInqCrtrVal,
			jdcpcOfcwkTaskTypCd: jdcpcOfcwkTaskTypCd,
		}),
		success: function(_data) {
			resultCsDvsCdLst = _data.responseJSON.data.result;
		},
		error: function(e) {
			alert("error code : " + e.responseStatusCode);
		},
	});
	
	//jsonData 생성
	var jsonData = JSON.parse(JSON.stringify(resultCsDvsCdLst));
	
	//DataCollention에 값 설정
	dcId.setJSON(jsonData);
}

/**
 * 전달된 아코디언(콤포넌트 객체 또는 그ID 문자열)을 [전체열기] 처리
 * @param  oAccordion  오픈할 아코디언(콤포넌트 객체 또는 그ID 문자열)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.15.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.openall = function(oAccordion) {
    if ( 'string' == typeof oAccordion ) {
        var _acd = psp.componentById(oAccordion);
        var panels = _acd.getPanelInfo()[0];
        panels.forEach(function(panel) {
            _acd.openPanel(eval(panel.id).element.id);
        });
    }
    else if ( 'object' == typeof oAccordion ) {
        var panels = oAccordion.getPanelInfo()[0];
        panels.forEach(function(panel) {
            oAccordion.openPanel(eval(panel.id).element.id);
        });
    }

    acc_open.setTitle("선택됨");
    acc_close.setTitle("");
}

/**
 * 전달된 아코디언(콤포넌트 객체 또는 그ID 문자열)을 [전체닫기] 처리
 * @param  oAccordion  전체닫을 아코디언(콤포넌트 객체 또는 그ID 문자열)
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.15.   안종광         [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.closeall = function(oAccordion) {
    if ( 'string' == typeof oAccordion ) {
        var _acd = psp.componentById(oAccordion);
        var panels = _acd.getPanelInfo()[0];
        panels.forEach(function(panel) {
            _acd.closePanel(eval(panel.id).element.id);
        });
    }
    else if ( 'object' == typeof oAccordion ) {
        var panels = oAccordion.getPanelInfo()[0];
        panels.forEach(function(panel) {
            oAccordion.closePanel(eval(panel.id).element.id);
        });
    }

    acc_open.setTitle("");
    acc_close.setTitle("선택됨");
}


/**
 * 업무에 따라서 해당 사건을 지원하는 법원과 사건구분을 보여준다.
 * 법원에 따라서 해당 사건을 지원하는 사건구분을 보여준다.
 * @param [dcId : 데이터콜렉션ID , elctnLwstTaskTypCd : 전자소송업무유형코드, cortCd : 법원코드, ofdocDvsCd : 문건구분코드, intgCsNmCd : 통합사건명코드,  csDvsInqCrtrVal : 사건구분조회기준값 ]
 * @return []
 * @see ECF000.cfSelSagbnBySysBubCd2
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.03.29.   황은관   [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.selCsDvsByLwstTypCortCd2 = function(dcId, elctnLwstTaskTypCd, cortCd, ofdocDvsCd, intgCsNmCd, csDvsInqCrtrVal){
    var resultCortCdLst = null;
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/selectCsDvsCdLst.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            elctnLwstTaskTypCd: elctnLwstTaskTypCd,
            cortCd: cortCd,
            ofdocDvsCd: ofdocDvsCd,
            intgCsNmCd: intgCsNmCd,
            csDvsInqCrtrVal: csDvsInqCrtrVal,
        }),
        success: function(_data) {
          resultCsDvsCdLst = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    //jsonData 생성
    var jsonData = JSON.parse(JSON.stringify(resultCsDvsCdLst));

    // 결정경정신청서 사건구분 추가
    if(elctnLwstTaskTypCd == "PCV" && ofdocDvsCd == psp.C.SINSA && intgCsNmCd == psp.C.GYULJUNGGJSIN) {
        var json = new Object();
        json.value = psp.C.CHA;                    // 012
        json.label = psp.C.CHA_NM;                 // 차
        jsonData.push(json);
        var json = new Object();
        json.value = psp.C.CHAJUN;                 // 400
        json.label = psp.C.CHAJUN_NM;              // 차전
        jsonData.push(json);
        var json = new Object();
        json.value = psp.C.SAGBN_TAGYUNG;          // 013
        json.label = psp.C.SAGBN_TAGYUNG_NM;       // 타경
        jsonData.push(json);
        var json = new Object();
        json.value = psp.C.SAGBN_TAGI;             // 014
        json.label = psp.C.SAGBN_TAGI_NM;          // 타기
        jsonData.push(json);
        var json = new Object();
        json.value = psp.C.SAGBN_TACHAE;           // 200
        json.label = psp.C.SAGBN_TACHAE_NM;        // 타채
        jsonData.push(json);
        var json = new Object();
        json.value = psp.C.SAGBN_TABAE;             // 301
        json.label = psp.C.SAGBN_TABAE_NM;          // 타배
        jsonData.push(json);
    } else if(elctnLwstTaskTypCd == "PDC" && ofdocDvsCd == psp.C.SINSA && intgCsNmCd == psp.C.GYULJUNGGJSIN) {
        var json = new Object();
        json.value = psp.C.CHA;                    // 012
        json.label = psp.C.CHA_NM;                 // 차
        jsonData.push(json);
    }
    // 민사 가압류,가처분신청서 "차전", "자" 사건 제출 지원
    else if( elctnLwstTaskTypCd == "PCV" && ofdocDvsCd == psp.C.SINSA && (intgCsNmCd == psp.C.BJGAAPSIN || intgCsNmCd == psp.C.BJGACHUSIN)) {
        var json = new Object();
        json.value = psp.C.CHAJUN;                 // 400
        json.label = psp.C.CHAJUN_NM;              // 차전
        jsonData.push(json);
        var json = new Object();
        json.value = psp.C.JA;                     // 011
        json.label = psp.C.JA_NM;                  // 자
        jsonData.push(json);
    }

    //DataCollention에 값 설정
    dcId.setJSON(jsonData);
}

/**
 * <pre>
 * 비밀보호를 위한 판결서 열람 등 제한신청서(708), 판결서 열람 등 제한결정 취소신청서(709) 에 대한 사건구분코드 처리
 * </pre>
 * @param [dcId :데이터콜렉션ID , elctnLwstTaskTypCd : 전자소송업무유형코드, intgCsNmCd : 통합사건명코드 ]
 * @return []
 * @see ECF000.cfSetSaGbnCdPANMGNGLMT
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.12.   황은관   [NELS]최초 생성
 * ============= ============ ==========================
 * */
pspscrn.cfSetCsDvsCdPANMGNGLMT = function(dcId, elctnLwstTaskTypCd, intgCsNmCd) {
    var arrPCV = ["001", "002", "004", "005", "050", "051", "053", "054", "064", "066", "067"];
    var arrPHS = ["034", "035", "038", "040", "043", "045", "057", "062", "063", "128", "194", "195", "196", "197"];
    var arrPPT = ["046", "047", "129", "132"];

    if(elctnLwstTaskTypCd == psp.C.SO_KIND_PCV) {
        excludeItem(arrPCV, dcId);

        if(intgCsNmCd == psp.C.PANMGNGLMTCANSIN) { // 판결서 열람 등 제한결정 취소신청서(709)
        	pspscrn.autoCompleteInsertData(dcId,['074','카기'])
        }
    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PPT) {
        excludeItem(arrPPT , dcId);

        if(intgCsNmCd == psp.C.PANMGNGLMTCANSIN) { // 판결서 열람 등 제한결정 취소신청서(709)
        	pspscrn.autoCompleteInsertData(dcId,['131','카허'])
        }
    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PHS) {
        excludeItem(arrPHS , dcId);

        if(intgCsNmCd == psp.C.PANMGNGLMTCANSIN) { // 판결서 열람 등 제한결정 취소신청서(709)
        	pspscrn.autoCompleteInsertData(dcId,['127','아'])
        }
    }

    // arr에 포함되지 않는 사건구분 삭제
    function excludeItem(arr, dcId) {
        for(var idx=0; idx < dcId.getRowCount() ; idx++) {
            var value = dcId.getAllJSON()[idx].value;
            if(arr.indexOf(value) < 0) {
                dcId.removeRow(idx);
                idx = idx - 1 ;
            }
        }
    }
}

/**
 * <pre>
 * 항소이유서제출기한 연장신청서(878), 항소사건답변서(879), 항고이유서제출기한 연장신청서(894), 항고사건 답변서(895) 에 대한 사건구분코드 처리
 * </pre>
 * @param [dcId :데이터콜렉션ID , elctnLwstTaskTypCd : 전자소송업무유형코드, ofdocDvsCd : 문건구분코드 ]
 * @return []
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.11.27.   황은관   [NELS]최초 생성
 * ============= ============ ==========================
 * */
pspscrn.cfSetCsDvsCdHANGSOSIM = function(dcId, elctnLwstTaskTypCd, ofdocDvsCd) {
	// 항소심 사건구분
    var arrPCV_HS = ["004", "053"]; // 나, 재나
    var arrPKS_HS = ["024", "060"]; // 르, 재르
    var arrPHS_HS = ["034", "057"]; // 누, 재누
    // 항고심 사건구분
    var arrPCV_HG = ["007", "010", "168"]; // 라, 바, 재라
    var arrPKS_HG = ["026","146"]; // 브, 재브
    var arrPHS_HG = ["036","188"]; // 루, 재루

    // 항소이유서제출기한 연장신청서(878), 항소사건답변서(879)
    if (psp.C.HANGSOIYGIHANSIN == ofdocDvsCd || psp.C.HANGSODAPBYUNSEO == ofdocDvsCd) {
	    if(elctnLwstTaskTypCd == psp.C.SO_KIND_PCV) {
	    	dcId.removeAll();
	    	pspscrn.autoCompleteInsertData(dcId,["004","나"]);
	    	pspscrn.autoCompleteInsertData(dcId,["053","재나"]);
	    	pspscrn.autoCompleteInsertData(dcId,["021","머"]);
	    	pspscrn.autoCompleteInsertData(dcId,["064","재머"]);
	    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PKS) {
	    	dcId.removeAll();
	    	pspscrn.autoCompleteInsertData(dcId,["024","르"]);
	    	pspscrn.autoCompleteInsertData(dcId,["060","재르"]);
	    	pspscrn.autoCompleteInsertData(dcId,["029","너"]);
	    	pspscrn.autoCompleteInsertData(dcId,["183","재너"]);
	    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PHS) {
	    	dcId.removeAll();
	    	pspscrn.autoCompleteInsertData(dcId,["034","누"]);
	    	pspscrn.autoCompleteInsertData(dcId,["057","재누"]);
	    }
	// 항고이유서제출기한 연장신청서(894), 항고사건 답변서(895)
    } else if (psp.C.HANGGOIYGIHANSIN == ofdocDvsCd || psp.C.HANGODAPBYUNSEO == ofdocDvsCd) {
	    if(elctnLwstTaskTypCd == psp.C.SO_KIND_PCV) {
	    	dcId.removeAll();
	    	pspscrn.autoCompleteInsertData(dcId,["007","라"]);
	    	pspscrn.autoCompleteInsertData(dcId,["010","바"]);
	    	pspscrn.autoCompleteInsertData(dcId,["168","재라"]);
	    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PKS) {
	    	dcId.removeAll();
	    	pspscrn.autoCompleteInsertData(dcId,["026","브"]);
	    	pspscrn.autoCompleteInsertData(dcId,["146","재브"]);
	    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PHS) {
	    	dcId.removeAll();
	    	pspscrn.autoCompleteInsertData(dcId,["036","루"]);
	    	pspscrn.autoCompleteInsertData(dcId,["188","재루"]);
	    }
    }

}

/**
 * <pre>
 * @설명: 사건번호의 사건시작년도 콤보 조회
 * @param csYearCombo : 사건연도 콤보ID
 * @see ECF000.cfSelSaYearCommCd
 * </pre>
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.04.17.   황은관   [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.selCsYearCommCd = function(csYearCombo) {
    var currDay = pspdate.cfGetToday(""); // 현재일자 가져오기

    var startYear = psp.C.SA_YEAR;
    var toYear = parseInt(currDay.substring(0, 4));
    var diff = toYear - startYear;

    csYearCombo.removeAll(true);

    for (var i = 0; i <= diff; i++) {
        csYearCombo.addItem(toYear - i, toYear - i);
    }

    csYearCombo.setSelectedIndex(0);
}

/**
 * <pre>
 * 화면별사용권한체크
 * </pre>
 *
 * @parameter
 *  chkUseAtho:체크할사용권한
 *
 * @return 사용권한여부
 * @see ECF000.cfChkAuth()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.04.25.   전성영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.isUseAtho = function(chkUseAtho){
    var vIsUseAtho = false;
    //소송유형코드목록조회를 한다.
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/isUseAtho.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
        	chkUseAtho: chkUseAtho,
        }),
        success: function(_data) {
        	vIsUseAtho = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    return vIsUseAtho;
}

/**
 * <pre>
 * 테스트법원여부
 * </pre>
 *
 * @parameter
 *  cortCd:법원코드
 *
 * @return 테스트법원여부
 * @see ECF000.cfChkTestBubCd()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.04.26.   전성영         [NELS] 최초생성
 * 2024.05.09.	 이상현		  수정
 * ============= ============ ==========================
 */
pspscrn.isTestCortCd = function(cortCd){
    var vPrpt = psp.prpt.getPrpt("psp", "psp.testBubCd");

    if (undefined == cortCd  || "" == cortCd  || undefined == vPrpt.val || vPrpt.val.length == 0 ){
        return false;
    }

    var vPrptArr = vPrpt.val.split(",");

    if ( vPrptArr.indexOf(cortCd) > -1 ) {
        return true;
    }

    return false;
};

/**
 * <pre>
 * 통합코드목록조회
 *
 * </pre>
 *
 * @parameter dcId(데이터콜렉션ID): 필수
 * systm(시스템): 필수
 * codeGroup(공통코드):필수
 * scntmIntgCdIdx(두번째공통코드의인덱스): 옵션(코드마다 상이함)
 * scntmIntgCdVal(두번째공통코드의인덱스의 값): 옵션(코드마다 상이함)
 *
 * @return dcId(데이터콜렉션ID)에 등록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.04.26.   전성영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.selIntgCdLst = function(dcId, systm, codeGroup, scntmIntgCdIdx, scntmIntgCdVal) {
    var vIntgCdLst = psp.data.codes(systm, codeGroup); //공통코드 값
    var vIntgCdLstR = new Array(); //필터용 리턴값

    var vIdx = 0;

    if (undefined == scntmIntgCdIdx && null == scntmIntgCdIdx && undefined == scntmIntgCdVal && null == scntmIntgCdVal) {
        dcId.setJSON(vIntgCdLst);
    } else {
        for (var i = 0; i < vIntgCdLst.length; i++) {
            // 공통코드의 etc2값의 해당 인덱스 값이 표청한 값이면
            if (vIntgCdLst[i].scntmIntgCdAddCtt.charAt(scntmIntgCdIdx) == scntmIntgCdVal) {
                vIntgCdLstR[vIdx] = vIntgCdLst[i];
                vIdx++;
            }
        }

        dcId.setJSON(vIntgCdLstR);
    }
};

/**
 * <pre>
 * 환급은행조회 시 디브레인에 등록된 은행코드 기준으로 조회되도록 조회
 *
 * </pre>
 *
 * @parameter dcId(데이터콜렉션ID): 필수
 * systm(시스템): 필수
 * codeGroup(공통코드):필수
 *
 * @return dcId(데이터콜렉션ID)에 등록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.04.26.   전성영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.selBankCdForDbrain = function(dcId, systm, codeGroup){
    var intgCdLst  = psp.data.codes(systm, codeGroup);
    var intgCdLstR = new Array();
    //디브레인에 등록된 은행코드
    var bankCdForDbrain = "002,003,004,007,011,012,020,023,027,031,032,034,035,037,039,045,048,050,064,071,081,088";
    var idx = 0;

    for (var i = 0 ; i < intgCdLst.length ; i++) {
        //공통코드의 etc2값의 사용가능은행표시(0)
        if(null != intgCdLst[i].scntmIntgCdAddCtt && intgCdLst[i].scntmIntgCdAddCtt.charAt(0) == "Y"){
            //디브레인에 등록된 은행코드 인지 검증한다.
            if (bankCdForDbrain.indexOf(intgCdLst[i].intgCd) > -1) {
                intgCdLstR[idx] = intgCdLst[i];
                idx++;
            }
        }
    }

    dcId.setJSON(intgCdLstR);
};

/**
 * <pre>
 * 인지/송달료/보관금 환급 가능 은행인지 판별한다
 * (AS-IS : ECF000.cfChkInjiReturnBank
 * </pre>
 *
 * @parameter bankCd(은행코드): 필수
 * @parameter scntmIntgCdOption(두번째통합코드): 필수 (1:사용가능은행, 2:인지수납은행, 3:인지환급은행(디브레인 기준), 4:송달료수납및환급은행, 5:송달료자동이체수납은행, 6:보관금취급은행, 7:소장미접수반환은행(인지))
 * @parameter scntmIntgCdVal(두번째통합코드값): 필수
 *
 * @return true or false
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.09.08.   김기오         [NELS] 최초생성
 * 2024.12.17    주인철         인지/송달료/보관금 등 환급가능은행 체크 가능하도록 수정
 * ============= ============ ==========================
 */
pspscrn.chkRfndPsblBank = function(bankCd, scntmIntgCdOption, scntmIntgCdVal){
    let vIntgCdLst  = psp.data.codes("CSB", "BANK_CD");
    let vIntgCdLstR = new Array();
    let vIdx = 0;

    for (let i = 0; i < vIntgCdLst.length; i++) {
        if (vIntgCdLst[i].scntmIntgCdAddCtt.charAt(scntmIntgCdOption - 1) == scntmIntgCdVal && vIntgCdLst[i].scntmIntgCdAddCtt.charAt(0) == "Y") {
            if(vIntgCdLst[i].intgCd == bankCd){ //대상 은행 목록에 있는 경우
        return true;
    }
        }
    }
    return false;
};

/**
 * <pre>
 * 제출화면으로 이동
 *
 * </pre>
 *
 * @parameter cortCd              : 법원코드
 *            csNo                : 사건번호
 *            dlvrRgstNo          : 송달등기번호
 *            ecazDocSrno         : 결재문서일련번호
 *            elpEcdocLclCd       : 소송포털전자문서대분류코드
 *            elpEcdocMclCd       : 소송포털전자문서중분류코드
 *            ofdocClCd           : 문건분류코드
 *            elpEcdocLstSeq      : 소송포털전자문서목록순번
 * @see     ecf000.cfMoveJCPage
 * @return 사건확인으로 이동
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.05.15.    황은관       [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.moveSbmsnPage = function( cortCd, csNo, dlvrRgstNo, ecazDocSrno, elpEcdocLclCd, elpEcdocMclCd, ofdocClCd, elpEcdocLstSeq ){
    var pageParam = {
            "cortCd": cortCd ,                              // 법원코드
            "csNo": csNo ,                                  // 사건번호
            "dlvrRgstNo": dlvrRgstNo ,                      // 송달등기번호
            "ecazDocSrno": ecazDocSrno ,                    // 결재문서일련번호
            "elpEcdocLclCd" : elpEcdocLclCd ,               // 소송포털전자문서대분류코드
            "elpEcdocMclCd" : elpEcdocMclCd ,               // 소송포털전자문서중분류코드
            "ofdocClCd" : ofdocClCd ,                       // 문건분류코드
            "elpEcdocLstSeq" : elpEcdocLstSeq               // 소송포털전자문서목록순번
        }
    psp.loadPage("PSPA0UM01", pageParam);
};

/**
 * <pre>
 * 법원명, 사건번호명을 조회한다.
 *
 * </pre>
 *
 * @parameter dcId(데이터콜렉션ID): 필수
 * systm(시스템): 필수
 * codeGroup(공통코드):필수
 *
 * @return dcId(데이터콜렉션ID)에 등록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.05.23.   전성영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.getCortNmCsNm = function(cortCd, csNo){

    var cortNmCsNm;
    //법원명, 사건번호명 조회
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/getCortNmCsNm.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            "cortCd": cortCd,
            "csNo": csNo
        }),
        success: function (_data) {
            cortNmCsNm = _data.responseJSON.data.result;
        },
        error: function (e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    return cortNmCsNm;
};

/**
 * <pre>
 * 대법원 사건검색을 수행한다.
 *
 * </pre>
 *
 * @parameter cortCd, csNo, encCsSearchParam
 * @return N/A
 * @see cfSaFindOpen
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.05.26.   전성영         [NELS] 최초생성
 * 2025.02.21.   김영규         [NELS] ios단말기의 경우 x버튼 활성화
 * ============= ============ ==========================
 */
pspscrn.openCsSearch = function(encCsSearchParam,anonymousTyp,btprtNm){
    var setAnonymousTyp = anonymousTyp;
	if ( undefined == setAnonymousTyp || "" == setAnonymousTyp )
		setAnonymousTyp = "02";

	var pBtprtNm = "";

	if ( undefined == btprtNm || "" == btprtNm ) {
		pBtprtNm = "";
	} else {
		pBtprtNm = btprtNm;
	}


	//사건검색 파라미터 정보를 설정한다.
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/getCsSearchParam.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            "encCsSearchParam" : encCsSearchParam,
            "btprtNm" : pBtprtNm,
            "anonymousTyp" : setAnonymousTyp
        }),
        success: function (_data) {
            paramData = {
                "cortCd" : _data.responseJSON.data.result.cortCd,
                "csYear" : _data.responseJSON.data.result.csYear,
                "csDvsNm" : _data.responseJSON.data.result.csDvsNm,
                "csSerial" : _data.responseJSON.data.result.csSerial,
                "btprtNm" : _data.responseJSON.data.result.btprtNm,
                "callDomain" : _data.responseJSON.data.result.callDomain,
                "prwlKey" : _data.responseJSON.data.result.prwlKey,
                "preProgYn" : _data.responseJSON.data.result.preProgYn,
                "typ" : _data.responseJSON.data.result.typ,
                "atho" : _data.responseJSON.data.result.atho,
                "dcRgstNoIndctYn" : _data.responseJSON.data.result.dcRgstNoIndctYn,
                "myCslistLinkYn" : _data.responseJSON.data.result.myCslistLinkYn,
                "nrlnmDvsCd" : _data.responseJSON.data.result.nrlnmDvsCd
            };
            if (psp.env.isMobileApp()) {
            	let host = location.host;
            	if (psp.isIosApp()) {
            		//host = $p.top().scwin.IOS_HREF;
            		host = psputils.IOS_HREF;
            		host.replace("http://", "");
            		host.replace("https://", "");
            	}
            	paramData.mode = "mcs";
            	paramData.mcsDomain = host;
            	paramData.callTyp = "MCSWEB";
            	paramData.ckiStrgYn = "Y"
            }
            window.open("" ,"csSrchDetail", "toolbar=no, width=1100, height=800, directories=no, status=no, scrollorbars=no, resizable=no");
            pspscrn.sendPostForm(_data.responseJSON.data.result.url, paramData, "csSrchDetail");
            if (psp.isIosApp()) {
            	setTimeout(()=>{
                    $h.common.hideXButton((result)=>{
                        console.log("hideXButton 결과\n" + result);
                    },
                    {
                        show:true
                    });
                }, 1000);
            }
        },
        error: function (e) {
//            console.log("error code : " + e.responseStatusCode);
        },
    });
};

/**
 * <pre>
 * 대법원 사건검색의 진행여부 Tab 처리를 수행한다.
 *
 * </pre>
 *
 * @parameter cortCd, csNo, encCsSearchParam
 * @return N/A
 * @see cfSaFindTab2Open
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.08.16.   이상현         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.openCsSearchTab = function(encCsSearchParam){
	var setAnonymousTyp = "02";

    //사건검색 파라미터 정보를 설정한다.
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/getCsSearchParam.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            "encCsSearchParam" : encCsSearchParam,
            "btprtNm" : "",
            "jinYn" : "Y",
            "anonymousTyp" : setAnonymousTyp
        }),
        success: function (_data) {
            paramData = {
                "cortCd" : _data.responseJSON.data.result.cortCd,
                "csYear" : _data.responseJSON.data.result.csYear,
                "csDvsNm" : _data.responseJSON.data.result.csDvsNm,
                "csSerial" : _data.responseJSON.data.result.csSerial,
                "btprtNm" : _data.responseJSON.data.result.btprtNm,
                "callDomain" : _data.responseJSON.data.result.callDomain,
                "prwlKey" : _data.responseJSON.data.result.prwlKey,
                "preProgYn" : _data.responseJSON.data.result.preProgYn,
                "typ" : _data.responseJSON.data.result.typ,
                "atho" : _data.responseJSON.data.result.atho,
                "dcRgstNoIndctYn" : _data.responseJSON.data.result.dcRgstNoIndctYn,
                "myCslistLinkYn" : _data.responseJSON.data.result.myCslistLinkYn,
                "nrlnmDvsCd" : _data.responseJSON.data.result.nrlnmDvsCd
            };

            window.open("" ,"csSrchDetail", "toolbar=no, width=1100, height=800, directories=no, status=no, scrollorbars=no, resizable=no");
            pspscrn.sendPostForm(_data.responseJSON.data.result.url, paramData, "csSrchDetail");
        },
        error: function (e) {
//            console.log("error code : " + e.responseStatusCode);
        },
    });
};

/**
 * <pre>
 * form을 동적으로 생성하여 입력한 파라미터를 변수화하여 post방식으로 submit한다.
 *
 * commonScope.js 에 sendPostForm 함수가 있으나 target 지정하는 기능이 존재하지 않아
 * target 지정기능 추가
 *
 * </pre>
 *
 * @parameter submitPath:url, params:파람, target:타겟
 * @return N/A
 * @see N/A
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.07.25.   전성영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.sendPostForm = function (submitPath, params, target) {

    var method = "post";
    var form = document.createElement("form");
    form.setAttribute("method", method);
    form.setAttribute("action", submitPath);
    if(typeof target != "undefined") {
    	form.setAttribute("target", target);
    }

    for(var key in params){
        if(params.hasOwnProperty(key)){
            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", encodeURIComponent(params[key]));

            form.appendChild(hiddenField);
        }
    }

    document.body.appendChild(form);
    form.submit();
};

/**
 * <pre>
 * 계좌조회
 *
 * 1.동기식 처리
 * 2.await pspscrn.isAcntNo() 형식으로 호출
 * </pre>
 *
 * @parameter
 *  rfdactBankCd:환급계좌은행코드, lwstCstRfndacno:소송비용환급계좌번호, isMsg:(옵션)실패시메시지표시여부(Y/N), isRfnd:(옵션)환급계좌여부
 * @return true/false
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.02.07.   전성영         [NELS] 최초생성
 * 2023.10.18.   김기오         환급계좌 여부 추가
 * ============= ============ ==========================
 */
pspscrn.isAcntNo = async function(rfdactBankCd, lwstCstRfndacno, rfdactDptrNm, payMensKndCd, isMsg, isRfnd, fnSuccessCallback, fnFailCallback) {
	var r = await pspscrn._isAcntNo2(rfdactBankCd, lwstCstRfndacno, rfdactDptrNm, payMensKndCd, isMsg, isRfnd, fnSuccessCallback, fnFailCallback);
	return r;
};

pspscrn._isAcntNo =  function(rfdactBankCd, lwstCstRfndacno,  rfdactDptrNm, payMensKndCd, isMsg, acntFlag){
	return new Promise((resolve, reject )=>{
    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspaisc/isAcntNo.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        processMsg : "계좌확인 중입니다.",
        requestData: JSON.stringify({
        	rfdactBankCd: rfdactBankCd,
        	lwstCstRfndacno: lwstCstRfndacno,
        	isMsg : isMsg
        }),
        success: function(_data) {
          if (_data.responseJSON.data.dma_result.isResult) {
        	  //유효한 계좌정보 입니다. \n환급계좌에 등록하시겠습니까? \n예금주 : <%s>",
        	  var msg = scutilo.getMsg(pspmsg.PSP.C_0009, _data.responseJSON.data.dma_result.dptrNm);
        	  switch(acntFlag){
        	  		case "dlvrfAutoPay":
        	  			msg = scutilo.getMsg(pspmsg.PSP.C_0441, "송달료 자동납부 ", _data.responseJSON.data.dma_result.dptrNm);
        	  			break;
        	  		default:
        	  			break;
        	  }

        	  scutilo.showConfirm(scglblo.MSG.CONFIRM, msg, function (result) {
                  if (result.clickValue){
                	  resolve(true);
                  }else{
                	  resolve(false);
                  }
        	  });
          }else{
        	  //계좌확인이 되지 않았습니다.
        	  resolve(false);
        	  var msg = scutilo.getMsg(pspmsg.PSP.W_0014);
        	  scutilo.showMsg(scglblo.MSG.WARN, msg, function (result) {
        		  resolve(false);
        	  });
          }
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
            resolve(false);
        },
    });
	});

};

pspscrn._isAcntNo2 = async function(rfdactBankCd, lwstCstRfndacno, rfdactDptrNm, payMensKndCd, isMsg, acntFlag, fnSuccessCallback, fnFailCallback){
	if ($p.getComponentById("dma_isAcntNo") == null) {
		psp.createDma([
			{"dataType":"text", "id":"rfdactBankCd", "name":"환급계좌은행코드"},
			{"dataType":"text", "id":"lwstCstRfndacno", "name":"소송비용환급계좌번호"},
			{"dataType":"text", "id":"rfdactDptrNm", "name":"환급계좌예금주명"},
			{"dataType":"text", "id":"payMensKndCd", "name":"납부수단종류코드"},
			{"dataType":"text", "id":"isMsg", "name":"메시지여부"},
			], "dma_isAcntNo", $p.getFrameId());
	}

	dma_isAcntNo.set("rfdactBankCd", rfdactBankCd);
	dma_isAcntNo.set("lwstCstRfndacno", lwstCstRfndacno);
	dma_isAcntNo.set("rfdactDptrNm", rfdactDptrNm);
	dma_isAcntNo.set("payMensKndCd", payMensKndCd);
	dma_isAcntNo.set("isMsg", isMsg);

	const exSbmIsAcntNo = function(){
		if ($p.getComponentById("sbm_isAcntNo") == null) {
			psp.createSbm({
			    "id"                 : "sbm_isAcntNo",
			    "ref"                : "data:json, {'id':'dma_isAcntNo','key':'dma_isAcntNo'}",         // 요청보낼 데이터
			    // "target"             : "data:json, {'id':'','key':''}",        // 응답받을 데이터
			    "action"             : "/psp/pspaisc/isAcntNo.on",
			    "mediatype"          : "application/json",
			    "mode"               : "asynchronous",
			    "method"             : "post",
			    "processMsg"         : "계좌확인 중입니다.", // 메시지문자열
			    "submitDoneHandler"  : fnSuccessCallback,
			    "submitErrorHandler" : fnFailCallback,
			});
		}
		com.executeSubmission(sbm_isAcntNo);
	}

	exSbmIsAcntNo();
}
/**
 * <pre>
 * 포괄계좌실명조회
 * 1.동기식 처리
 * 2.await pspscrn.isRlnmAcntNo() 형식으로 호출
 * </pre>
 *
 * @param cortCd : 법원코드
 * @param bankCd : 은행코드
 * @param acntNo : 계좌번호
 * @param dptrNm : 예금주명
 * @param dptrRlnmNo : 예금주실명번호-암호화주민등록번호 or 사업자번호
 * @param isMsg : 메시지표시여부
 * @return true/false
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2024.07.18.   주인철         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.isRlnmAcntNo = async function(cortCd, bankCd, acntNo, dptrNm, dptrRlnmNo, isMsg, fnSuccessCallback, fnFailCallback) {
	var r = await pspscrn._isRlnmAcntNo(cortCd, bankCd, acntNo, dptrNm, dptrRlnmNo, isMsg, fnSuccessCallback, fnFailCallback);
	return r;
};

pspscrn._isRlnmAcntNo = async function(cortCd, bankCd, acntNo, dptrNm, dptrRlnmNo, isMsg, fnSuccessCallback, fnFailCallback){
	if ($p.getComponentById("dma_isRlnmAcntNo") == null) {
		psp.createDma([
			{"dataType":"text", "id":"cortCd", "name":"법원코드"},
			{"dataType":"text", "id":"bankCd", "name":"은행코드"},
			{"dataType":"text", "id":"acntNo", "name":"계좌번호"},
			{"dataType":"text", "id":"dptrNm", "name":"예금주명"},
			{"dataType":"text", "id":"dptrRlnmNo", "name":"예금주실명번호"},
			{"dataType":"text", "id":"isMsg", "name":"메시지표시여부"},
			{"dataType":"text", "id":"prcsStat", "name":"처리상태"},
			{"dataType":"text", "id":"errCd", "name":"오류코드"},
			{"dataType":"text", "id":"errMsg", "name":"오류메시지"},
			], "dma_isRlnmAcntNo", $p.getFrameId());
	}

	dma_isRlnmAcntNo.set("cortCd", cortCd);
	dma_isRlnmAcntNo.set("bankCd", bankCd);
	dma_isRlnmAcntNo.set("acntNo", acntNo);
	dma_isRlnmAcntNo.set("dptrNm", dptrNm);
	dma_isRlnmAcntNo.set("dptrRlnmNo", dptrRlnmNo);
	dma_isRlnmAcntNo.set("isMsg", isMsg);
	dma_isRlnmAcntNo.set("prcsStat", "");
	dma_isRlnmAcntNo.set("errCd", "");
	dma_isRlnmAcntNo.set("errMsg", "");

	const exSbmisRlnmAcntNo = function(){
		if ($p.getComponentById("sbm_isRlnmAcntNo") == null) {
			psp.createSbm({
			    "id"                 : "sbm_isRlnmAcntNo",
			    "ref"                : "data:json, {'id':'dma_isRlnmAcntNo','key':'dma_isRlnmAcntNo'}",         // 요청보낼 데이터
			    // "target"             : "data:json, {'id':'','key':''}",        // 응답받을 데이터
			    "action"             : "/psp/pspaisc/isRlnmAcntNo.on",
			    "mediatype"          : "application/json",
			    "mode"               : "asynchronous",
			    "method"             : "post",
			    "processMsg"         : "계좌확인 중입니다.", // 메시지문자열
			    "submitDoneHandler"  : fnSuccessCallback,
			    "submitErrorHandler" : fnFailCallback,
			});
		}
		com.executeSubmission(sbm_isRlnmAcntNo);
	}

	exSbmisRlnmAcntNo();
}

/**
 * 가상계좌내역 출력
 * @param	N/A
 * @return	N/A
 * @see		ECF000.js cfOpenVtYsj()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.06.23.   전성영        [NELS]최초 생성
 *  2024.01.29.   김기오        타이틀 수정
 * ============= ============ ==========================
 */
pspscrn.vtulAcntInf = function (elpPaymDlngNo) {
	var width = 640;
	var height = 780;
	var brWidth = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width;
	var brHeight = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;

	var param = {
	        "elpPaymDlngNo": elpPaymDlngNo
	    }
	psp.open_popup("PSP517P01", "가상계좌요청결과", param, width, height);
};

/**
 * 가상계좌 다건내역 출력
 * @param	elpPaymDlngNo: 소송포털지불거래번호, vcnt: 그리드 row건수
 * @return	N/A
 * @see		ECF000.js cfOpenVtYsj()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.07.20.   홍창호        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.vtulAcntMltcsInf = function (elpPaymDlngNo, vcnt) {
	var width = 740; // width를 늘릴 경우 출력 미리보기에서도 정상적으로 보이는지 확인 필요함.(아래 row 잘릴 수 있음.)
	var height = 460;
	if(vcnt > 5) vcnt = 5;
	height = (vcnt*60) + height;

	var param = {
	        "elpPaymDlngNo": elpPaymDlngNo
	    }
	psp.open_popup("PSP517P02", "가상계좌다건요청결과출력", param, width, height);
};



/**
 * 심판청구서일 경우 사건상세코드가 후견관련코드인지를 판별한다.
 * @param	intgCsNmDtlCd(통합사건명상세코드)
 * @return	후견인 관련 여부
 * @see		ECF000.js cfChkDetailSaNmCdForHgin()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.08.17.   김어중        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.checkGurdnYn = function (intgCsNmDtlCd) {

	  var tmpSaNmCd = intgCsNmDtlCd.substring(0,2);

	  if(tmpSaNmCd == "4M"       //성년후견 etc1
	     || tmpSaNmCd == "5A"    //성년후견 etc2
	     || tmpSaNmCd == "4N"    //한정후견 etc1
	     || tmpSaNmCd == "5B"    //한정후견 etc2
	     || tmpSaNmCd == "4O"    //특정후견 etc1
	     || tmpSaNmCd == "5C"    //특정후견 etc2
	     || tmpSaNmCd == "4P"    //임의후견 etc1
	     || tmpSaNmCd == "5D"    //임의후견 etc2
	     || tmpSaNmCd == "4Q"    //미성년후견 etc1
	     || tmpSaNmCd == "5E") { //미성년후견 etc2

	    return true;

	  }else {

	    return false;
	  }
};



/**
 * 심판청구서일 경우 사건상세코드가 후견관련코드인지를 판별 후
 * 해당 사건명일경우에만 후견인등록 팝업을 출력한다.
 * @param	intgCsNmDtlCd(통합사건명상세코드)
 * @return	후견인 관련 여부
 * @see		ECF000.js cfChkSaNmCdForHgin()
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.08.17.   김어중        [NELS]최초 생성
 * ============= ============ ==========================
 */
pspscrn.checkGurdn2Yn = function (intgCsNmDtlCd) {


	  if(intgCsNmDtlCd == "4M0"       //성년후견 개시
	     || intgCsNmDtlCd == "4M5"    //성년후견인 선임
	     || intgCsNmDtlCd == "4MB"    //성년후견감독인의 선임
	     || intgCsNmDtlCd == "4M6"    //성년후견인 변경
	     || intgCsNmDtlCd == "4MC"    //성년후견감독인의 변경
	     || intgCsNmDtlCd == "4MQ"    //성년후견감독인의 동의를 갈음하는 허가
	     || intgCsNmDtlCd == "4N0"    //한정후견 개시
	     || intgCsNmDtlCd == "4N6"    //한정후견인 선임
	     || intgCsNmDtlCd == "4N8"    //한정후견감독인의 선임
	     || intgCsNmDtlCd == "4N7"    //한정후견인 변경
	     || intgCsNmDtlCd == "4N9"    //한정후견감독인의 변경
	     || intgCsNmDtlCd == "4NN"    //한정후견감독인의 동의를 갈음하는 허가
	     || intgCsNmDtlCd == "4N4"    //한정후견인의 동의를 갈음하는 허가
	     || intgCsNmDtlCd == "4NS"    //한정후견인에게 대리권을 수여하는 심판
	     || intgCsNmDtlCd == "4O0"    //특정후견 심판
	     || intgCsNmDtlCd == "4O2"    //특정후견인 선임
	     || intgCsNmDtlCd == "4O4"    //특정후견감독인의 선임
	     || intgCsNmDtlCd == "4O3"    //특정후견인 변경
	     || intgCsNmDtlCd == "4O5"    //특정후견감독인의 변경
	     || intgCsNmDtlCd == "4OL"    //특정후견인에게 대리권을 수여하는 심판
	     || intgCsNmDtlCd == "4P0"    //임의후견감독인의 선임
	     || intgCsNmDtlCd == "4P1"    //임의후견감독인의 변경
	     || intgCsNmDtlCd == "4PB"    //임의후견감독인의 직무에 관하여 필요한 처분명령
	     || intgCsNmDtlCd == "4PC"    //임의후견인의 해임
	     || intgCsNmDtlCd == "4PD") { //후견계약 종료의 허가

	    return true;

	  }else {

	    return false;
	  }
};

/**
 * <pre>
 * 소송문서뷰어를 오픈한다.
 *
 * </pre>
 *
 * @parameter encryptParam(문서뷰어암호화파라미터, lifespan(문서만료기간))
 * @return N/A
 * @see cfOpenDocsView
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.09.20.   이상현       [NELS] 최초생성
 *  2024.08.05.   이상현       lifespan 문서만료기간 추가
 *  2024.09.25.   승형우       임시사용자 관련 조건 추가
 * ============= ============ ==========================
 */
pspscrn.lwstDocViewerCaln = function(encryptParam, lifespan){
	var url = window.location.protocol + "//" + window.location.host + "/sgvo/websquare/websquare.html?w2xPath=/sgvo/ui/sgvo200/SGVO201M01.xml";
	var setPspTkn = psp.session("scotkn");
	var setIp = psp.session("userIpAddr");
	var setSid = psp.getSession("sessionKey");
	var setLifeSpan = lifespan;

	if ( undefined == setPspTkn || "" == setPspTkn || psp.getTmprSession() )
		setPspTkn = "NA";

	if ( undefined == setSid || "" == setSid || psp.getTmprSession() )
		setSid = "NA";

	if ( undefined == setLifeSpan || "" == setLifeSpan || psp.getTmprSession() )
		setLifeSpan = "NA";

	var data = {
		encParam: encryptParam,
		pspTkn: setPspTkn,
		pspIp: setIp,
		pspSid: setSid,
		lifespan: setLifeSpan
	};

	var popupParamStr = "?paramData="+WebSquare.text.BASE64Encode(com.str.serialize(data));
	window.open(url+popupParamStr ,"소송문서뷰어", "toolbar=no, width=1244, height=900, top=0, directories=no, status=no, scrollorbars=no, resizable=yes");
};

/**
 * <pre>
 * 형사소송문서뷰어를 오픈한다.
 *
 * </pre>
 *
 * @parameter encryptParam(문서뷰어암호화파라미터, lifespan(문서만료기간))
 * @return N/A
 * @see cfOpenDocsView
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2026.05.18.   성유진       [CELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.lwstDocViewerCalnCels = function(encryptParam, lifespan, passFlag){
	
	var url = window.location.protocol + "//" + window.location.host + "/sgvo/websquare/websquare.html?w2xPath=/sgvo/ui/sgvo200/SGVO201M01.xml";
	var setPspTkn = psp.session("scotkn");
	var setIp = psp.session("userIpAddr");
	var setSid = psp.getSession("sessionKey");
	var setLifeSpan = lifespan;

	if ( undefined == setPspTkn || "" == setPspTkn || psp.getTmprSession() )
		setPspTkn = "NA";

	if ( undefined == setSid || "" == setSid || psp.getTmprSession() )
		setSid = "NA";

	if ( undefined == setLifeSpan || "" == setLifeSpan || psp.getTmprSession() )
		setLifeSpan = "NA";

	var data = {
		encParam: encryptParam,
		pspTkn: setPspTkn,
		pspIp: setIp,
		pspSid: setSid,
		lifespan: setLifeSpan,
		passFlag: passFlag
	};
	var popupParamStr = "?paramData="+WebSquare.text.BASE64Encode(com.str.serialize(data));
	window.open(url+popupParamStr ,"소송문서뷰어", "toolbar=no, width=1244, height=900, top=0, directories=no, status=no, scrollorbars=no, resizable=yes");
};


/**
 * <pre>
 * 소송문서뷰어를 오픈한다.(모바일)
 *
 * </pre>
 *
 * @parameter encryptParam
 * @return N/A
 * @see cfOpenDocsView
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2024.07.19.   김영규         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.lwstDocViewerCalnForMobile = function(param){
    // 모바일
    let url = "/psp/ui/psppop/PSPpdf.xml";
    let arguments = {};
//    arguments.encParam = param_.encParam;
//    arguments.pspTkn = psp.session("scotkn");
//    arguments.pspIp = psp.session("userIpAddr");
//    arguments.pspSid = psp.getSession("sessionKey");
    param.pspTkn = psp.session("scotkn");
    param.pspIp = psp.session("userIpAddr");
    param.pspSid = psp.getSession("sessionKey");

    param.pspTkn = param.pspTkn ? param.pspTkn : "NA";
    param.pspSid = param.pspSid ? param.pspSid : "NA";

    const options = {
        "popupName": "문서뷰어",
        "id": "PSPpdf",
        "width": 400,
        "height": 800,
        "type": "browserPopup", // 팝업
        "modal": true, // modal 여부
        //"disableClosebutton": true, // 레이어 우측 상단 x버튼
    };
    com.win.openPopup(url, options, {
        //"callbackFn": "com.executeSubmission(sbm_alrtIdnty)",
//	        "callbackFn": "scwin.callbackPMBpdf",
//	        "startTTSCallbackFn": "scwin.startTTS",       //읽어주기 Callback
//	        "stopTTSCallbackFn": "scwin.stopTTS",       //읽어주기 Callback
	        "startTTSCallbackFn": "psp.startTTS",       //읽어주기 Callback
	        "stopTTSCallbackFn": "psp.stopTTS",       //읽어주기 Callback
//	        "logCallbackFn": "scwin.log",       //읽어주기 Callback
        "data": param,
    });
}

/**
 * <pre>
 * 소송기록뷰어를 오픈한다.
 *
 * </pre>
 *
 * @parameter encryptParam, row, callbackFunc
 * @return N/A
 * @see cfOpenSagunView
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.09.25.   이상현         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.rotViewerCaln = function(encryptParam){
	var url = window.location.protocol + "//" + window.location.host + "/sgvo/websquare/websquare.html?w2xPath=/sgvo/ui/sgvo100/SGVO101M01.xml";
	var setPspTkn = psp.session("scotkn");
	var setIp = psp.session("userIpAddr");
	var setSid = psp.getSession("sessionKey");

	if ( undefined == setPspTkn || "" == setPspTkn )
		setPspTkn = "NA";

	if ( undefined == setSid || "" == setSid )
		setSid = "NA";

	var data = {
		encParam: encryptParam,
		pspTkn: setPspTkn,
		pspIp: setIp,
		pspSid: setSid
	};

	var popupParamStr = "?paramData="+WebSquare.text.BASE64Encode(com.str.serialize(data));
	window.open(url+popupParamStr ,"소송기록뷰어", "toolbar=no, width=1592, height=1000, top=0, directories=no, status=no, scrollorbars=no, resizable=yes");
};

/**
 * <pre>
 * 발급문서를 프린트 요청한다.
 *
 * </pre>
 *
 * @parameter issuDvs(발급구분), param(발급요청데이터), successCallback(문서발급성공호출함수), failCallback(문서발급실패호출함수)
 * @return N/A
 * @see ECF000.js cfPDFPrint
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.10.19.   이상현         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.pdfIssuPrint = function(issuDvs, param, successCallback, failCallback){
	if ( issuDvs == 'real' ) {
		com.executeAjax({
	    	passGlobalErrorHandler : true,
	        action: psp.CONTEXT_ROOT + "/pspcom/getPdfIssuQR.on",
	        requestData: JSON.stringify({
	            dma_srchEdms: param,
	        }),
	        mode: "asynchronous",
	        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
	        method: "POST",
	        beforeAjax: function() {
	        },
	        success: function(_data) {
	            dma_downloadOtpt.setJSON(_data.responseJSON.data.dma_downloadOtpt);
	            dlt_downloadOtpt.setJSON(_data.responseJSON.data.dlt_downloadOtpt);

	            var params = {};
	            var dmaDownloadOtpt = dma_downloadOtpt.getJSON();
	            var dltDownloadOtpt = dlt_downloadOtpt.getAllJSON();
	            params.dma_downloadOtpt = dmaDownloadOtpt;
	            params.dlt_downloadOtpt = dltDownloadOtpt;
	            pdfIssuPrint(issuDvs, params, successCallback, failCallback);

	        },
	        error: function(e) {
//	            console.log("error code : " + JSON.parse(e.responseBody).errors.errorMessage);
	            failCallback("EdocError");
	        },
	    });
	} else {
		pdfIssuPrint(issuDvs, param);
	}
};

/**
 * <pre>
 * 은행조회 공통 함수
 *
 * </pre>
 *
 * @parameter dcId(데이터콜렉션ID): 필수
 * systm(시스템): CSB(소송비용), KGS(공유센터) 등
 * scntmIntgCdOption(두번째공통코드검증옵션): 옵션(코드마다 상이함)
 * scntmIntgCdVal(두번째공통코드의인덱스의 값): 옵션(코드마다 상이함)
 *
 * @return dcId(데이터콜렉션ID)에 등록
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.11.02.   김기오         [NELS] 최초생성
 * 2023.11.09.   김기오         첫번째index 로직 추가
 * ============= ============ ==========================
 */
pspscrn.selBankCdLst = function(dcId, systm, scntmIntgCdOption, scntmIntgCdVal){
    var vIntgCdLst  = psp.data.codes(systm, "BANK_CD");
    var vIntgCdLstR = new Array();
    var vIdx = 0;

    for (var i = 0; i < vIntgCdLst.length; i++) {
    	if(systm == "CSB"){
	        if (vIntgCdLst[i].scntmIntgCdAddCtt.charAt(scntmIntgCdOption - 1) == scntmIntgCdVal && vIntgCdLst[i].scntmIntgCdAddCtt.charAt(0) == "Y") {
	            vIntgCdLstR[vIdx] = vIntgCdLst[i];
	            vIntgCdLstR[vIdx].intgCdNm = vIntgCdLstR[vIdx].intgCdNm.substring(0, vIntgCdLstR[vIdx].intgCdNm.length - 2);
	            vIdx++;
	        }
    	}else{
    		vIntgCdLstR[vIdx] = vIntgCdLst[i];
            vIntgCdLstR[vIdx].intgCdNm = vIntgCdLstR[vIdx].intgCdNm.substring(0, vIntgCdLstR[vIdx].intgCdNm.length - 2);
            vIdx++;
    	}
    }
    dcId.setJSON(vIntgCdLstR);

};

/**
 * <pre>
 * 해당 통합그룹코드에 통합코드로 통합코드명을 조회한다.
 * </pre>
 *
 * @parameter
 *     - systmCd(시스템 코드) : 필수
 *     - taskCd(테스크 코드) : 옵션
 *     - intgGrpCd(공통코드 테이블 상위 그룹 코드) : 필수
 *     - cdVal(코드명을 가지고올 코드 값) : 필수
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2023.12.11.   손수영         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.getCdNmByCdVal = function(intgGrpCd, cdVal, systmCd, taskCd){
	if(taskCd == undefined){
		sccdo.loadIntgCdLst(systmCd +  scglblo.DELIMITER.HYPHEN + intgGrpCd);
		sccdo.setTask(systmCd);
	} else {
		sccdo.loadIntgCdLst(systmCd +  scglblo.DELIMITER.HYPHEN + taskCd + scglblo.DELIMITER.HYPHEN + intgGrpCd);
		sccdo.setTask(systmCd, taskCd);
	}
	return sccdo.getIntgCdNm(intgGrpCd, cdVal);
};

/**
 * <pre>
 * 전달된 탭프레임 기준으로 상위인 탭컨트롤 객체를 구하여 반환
 *
 * 1) 회생파산서류 - 파산관재인보고서 는 탭컨트롤이 2개여서 표시되는 탭을 찾아서 반환
 * 2) WebSquare.util.getChildren(tabWframe.getParentFrame(),...) 엔진 버그가 있어서 회피하는 코드를 추가(2024-01-04)
 * </pre>
 *
 * @param	tabWframe	탭프레임객체
 * @return	상위인 탭컨트롤 객체
 * @see		psp.js#psp.displayDocSteps()
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2024.01.04.    안종광         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.getTabControl = function(tabWframe) {
	var tabCtrlObj = null;
	try {
		tabCtrlObj = WebSquare.util.getChildren(tabWframe.getParentFrame(), {recursive:true, includePlugin:"tabControl"})[0]; //$p.top().pfwork 이 맞음
		if ( "none" == tabCtrlObj.getStyle("display") ) { // (노트) 회생파산서류 - 파산관재인보고서 는 탭컨트롤이 2개임.
			tabCtrlObj = WebSquare.util.getChildren(tabWframe.getParentFrame(), {recursive:true, includePlugin:"tabControl"})[1];
		}
	}
	catch(e) {
		_warn("[scrn#g_t_ctrl]", e.message);
		tabCtrlObj = null;
	}
	if ( null==tabCtrlObj ) {
		tabCtrlObj = tabWframe.getParent().getParent();
	}

	return tabCtrlObj;
};

/**
 * 설명: 대법원 사건검색 사건구분조회 콤보(업무순 정렬 기준값)
 *
 * @parameter
 *  dcId(데이터콜렉션ID): 필수
 *  elctnLwstTaskTypCd(전자소송업무유형코드) : 필수
 *  elctnLwstTaskDltTypCd(전자소송업무상세유형코드) : 필수(없으면 "")
 *  cortCd(법원코드) : 필수
 *  pgmId(프로그램ID) : 필수
 *  sim(심급) : 필수(법원코드조회 시 입력한 심급 입력)
 *  orglCs(본사건) : 필수(본사건 구분 기준값)
 * @return JSON{label:사건구분명, value:사건구분코드}
 *
 * @see saGubun.cfSaGubunListSort
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.02.28.  이상현       [NELS]최초 생성
 *  2026.03.01.                   [26A-PSP-0025]대전대구광주회생법원 개원에 따른 개선
 * ============= ============ ==========================
 */
pspscrn.csDvsListSort = function(dcId, elctnLwstTaskTypCd, elctnLwstTaskDtlTypCd, cortCd, pgmId, sim, orglCs) {

	var resultCsDvsCd = null;
	var arrCsDvsVal = new Array();

	if (scutilo.isEmpty(orglCs)) {
		orglCs = "NA";
	}

    if (cortCd == "000100") { // 대법원
    	//사건구분:105개
        arrCsDvsVal.push("005"); // 다
        arrCsDvsVal.push("054"); // 재다
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("035"); // 두
        arrCsDvsVal.push("128"); // 재두
        arrCsDvsVal.push("034"); // 누
        arrCsDvsVal.push("057"); // 재누
        arrCsDvsVal.push("038"); // 수
        arrCsDvsVal.push("040"); // 재수
        arrCsDvsVal.push("043"); // 추
        arrCsDvsVal.push("081"); // 도
        arrCsDvsVal.push("082"); // 감도
        arrCsDvsVal.push("352"); // 동도
        arrCsDvsVal.push("382"); // 보도
        arrCsDvsVal.push("352"); // 보모
        arrCsDvsVal.push("386"); // 보오
        arrCsDvsVal.push("384"); // 보초
        arrCsDvsVal.push("267"); // 전도
        arrCsDvsVal.push("270"); // 전모
        arrCsDvsVal.push("268"); // 전오
        arrCsDvsVal.push("119"); // 전초
        arrCsDvsVal.push("116"); // 재도
        arrCsDvsVal.push("119"); // 재감도
        arrCsDvsVal.push("114"); // 재고약
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("235"); // 초사
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("085"); // 모
        arrCsDvsVal.push("086"); // 감모
        arrCsDvsVal.push("088"); // 오
        arrCsDvsVal.push("089"); // 감오
        arrCsDvsVal.push("353"); // 동오
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("365"); // 초치
        arrCsDvsVal.push("362"); // 치도
        arrCsDvsVal.push("367"); // 치모
        arrCsDvsVal.push("363"); // 치오
        arrCsDvsVal.push("364"); // 치초
        arrCsDvsVal.push("093"); // 코
        arrCsDvsVal.push("025"); // 므
        arrCsDvsVal.push("061"); // 재므
        arrCsDvsVal.push("145"); // 준재므
        arrCsDvsVal.push("009"); // 마
        arrCsDvsVal.push("133"); // 무
        arrCsDvsVal.push("027"); // 스
        arrCsDvsVal.push("032"); // 흐
        arrCsDvsVal.push("130"); // 히
        arrCsDvsVal.push("109"); // 수흐
        arrCsDvsVal.push("123"); // 재마
        arrCsDvsVal.push("184"); // 재무
        arrCsDvsVal.push("147"); // 재스
        arrCsDvsVal.push("247"); // 정스
        arrCsDvsVal.push("149"); // 준재스
        arrCsDvsVal.push("048"); // 그
        arrCsDvsVal.push("037"); // 부
        arrCsDvsVal.push("311"); // 재부
        arrCsDvsVal.push("110"); // 으
        arrCsDvsVal.push("310"); // 재으
        arrCsDvsVal.push("124"); // 재그
        arrCsDvsVal.push("010"); // 바
        arrCsDvsVal.push("126"); // 사
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("046"); // 후
        arrCsDvsVal.push("047"); // 재후
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("008"); // 카
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("111"); // 트
        arrCsDvsVal.push("137"); // 어
        arrCsDvsVal.push("442"); // 동어
        arrCsDvsVal.push("447"); // 재동어
        arrCsDvsVal.push("438"); // 터
        arrCsDvsVal.push("503"); // 동터
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
    } else if (cortCd == "000200" || cortCd == "000400" || cortCd == "000300"
            || cortCd == "000600" || cortCd == "000500" || cortCd == "000501"
            || cortCd == "000502" || cortCd == "000601" || cortCd == "000201"
            || cortCd == "000401" || cortCd == "000402" || cortCd == "000800"
            || cortCd == "000202") {
        // 서울고법, 부산고법, 대구고법, 대전고법, 광주고법, 광주고법(제주), 광주고법(전주), 대전고법(청주), 서울고법(춘천), 부산고법(창원), 부산고법(울산), 수원고법, 서울고법(인천)
    	//사건구분:94개
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("053"); // 재나
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("105"); // 준재나
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("034"); // 누
        arrCsDvsVal.push("057"); // 재누
        arrCsDvsVal.push("141"); // 준재누
        arrCsDvsVal.push("194"); // 구단
        arrCsDvsVal.push("195"); // 구합
        arrCsDvsVal.push("196"); // 재구단
        arrCsDvsVal.push("197"); // 재구합
        arrCsDvsVal.push("140"); // 준재구
        arrCsDvsVal.push("033"); // 구
        arrCsDvsVal.push("056"); // 재구
        arrCsDvsVal.push("038"); // 수
        arrCsDvsVal.push("040"); // 재수
        arrCsDvsVal.push("080"); // 감노
        arrCsDvsVal.push("084"); // 감로
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("079"); // 노
        arrCsDvsVal.push("083"); // 로
        arrCsDvsVal.push("087"); // 보
        arrCsDvsVal.push("381"); // 보노
        arrCsDvsVal.push("385"); // 보로
        arrCsDvsVal.push("384"); // 보초
        arrCsDvsVal.push("351"); // 동노
        arrCsDvsVal.push("266"); // 전노
        arrCsDvsVal.push("264"); // 전로
        arrCsDvsVal.push("269"); // 전초
        arrCsDvsVal.push("115"); // 재노
        arrCsDvsVal.push("118"); // 재감노
        arrCsDvsVal.push("114"); // 재고약
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("235"); // 초사
        arrCsDvsVal.push("422"); // 초재
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("365"); // 초치
        arrCsDvsVal.push("361"); // 치노
        arrCsDvsVal.push("366"); // 치로
        arrCsDvsVal.push("364"); // 치초
        arrCsDvsVal.push("093"); // 코
        arrCsDvsVal.push("024"); // 르
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("060"); // 재르
        arrCsDvsVal.push("183"); // 재너
        arrCsDvsVal.push("144"); // 준재르
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("036"); // 루
        arrCsDvsVal.push("026"); // 브
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("168"); // 재라
        arrCsDvsVal.push("188"); // 재루
        arrCsDvsVal.push("146"); // 재브
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("008"); // 카
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
    } else if (cortCd == "000220") { //서울행정법원
    	//사건구분:15개
        arrCsDvsVal.push("194"); // 구단
        arrCsDvsVal.push("195"); // 구합
        arrCsDvsVal.push("196"); // 재구단
        arrCsDvsVal.push("197"); // 재구합
        arrCsDvsVal.push("140"); // 준재구
        arrCsDvsVal.push("033"); // 구
        arrCsDvsVal.push("056"); // 재구
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
    } else if (cortCd == "000230" || cortCd == "000413" || cortCd == "000318"
            || cortCd == "000515" || cortCd == "000286" || cortCd == "000228"
            || cortCd == "000477" || cortCd == "000302") {
        // 서울가정법원, 부산가정법원, 대구가정법원, 광주가정법원, 대전가정법원, 인천가정법원, 울산가정법원,수원가정법원
    	//사건구분:66개
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("162"); // 느단
        arrCsDvsVal.push("163"); // 느합
        arrCsDvsVal.push("024"); // 르
        arrCsDvsVal.push("152"); // 재드단
        arrCsDvsVal.push("153"); // 재드합
        arrCsDvsVal.push("183"); // 재너
        arrCsDvsVal.push("164"); // 재느단
        arrCsDvsVal.push("165"); // 재느합
        arrCsDvsVal.push("060"); // 재르
        arrCsDvsVal.push("154"); // 준재드단
        arrCsDvsVal.push("155"); // 준재드합
        arrCsDvsVal.push("166"); // 준재느단
        arrCsDvsVal.push("167"); // 준재느합
        arrCsDvsVal.push("144"); // 준재르
        arrCsDvsVal.push("023"); // 드
        arrCsDvsVal.push("059"); // 재드
        arrCsDvsVal.push("461"); // 후개 -2020.03.26 주인철 [20A-ECF-0020] 후개(461) 추가
        arrCsDvsVal.push("462"); // 후감
        arrCsDvsVal.push("463"); // 후기 -2020.03.26 주인철 [20A-ECF-0020] 후기(463) 추가
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("036"); // 루
        arrCsDvsVal.push("026"); // 브
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("168"); // 재라
        arrCsDvsVal.push("188"); // 재루
        arrCsDvsVal.push("146"); // 재브
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("099"); // 크
        arrCsDvsVal.push("098"); // 푸
        arrCsDvsVal.push("510"); // 푸집
        arrCsDvsVal.push("187"); // 푸초
        arrCsDvsVal.push("135"); // 버
        arrCsDvsVal.push("440"); // 동버
        arrCsDvsVal.push("445"); // 재동버
        arrCsDvsVal.push("136"); // 서
        arrCsDvsVal.push("441"); // 동서
        arrCsDvsVal.push("446"); // 재동서
        arrCsDvsVal.push("138"); // 저
        arrCsDvsVal.push("443"); // 동저
        arrCsDvsVal.push("436"); // 처
        arrCsDvsVal.push("501"); // 동처
        arrCsDvsVal.push("437"); // 커
        arrCsDvsVal.push("502"); // 동커
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("213"); // 카구
    } else if (cortCd == "000292" || cortCd == "000295" || cortCd == "000293" || cortCd == "000296" || cortCd == "000294"
    		|| cortCd == "000399" || cortCd == "000390" || cortCd == "000395" || cortCd == "000391" || cortCd == "000392" || cortCd == "000393" || cortCd == "000394"
    		|| cortCd == "000599" || cortCd == "000590" || cortCd == "000591" || cortCd == "000592"
    		|| cortCd == "000229"
    		|| cortCd == "000303" || cortCd == "000304" || cortCd == "000305" || cortCd == "000306" || cortCd == "000322") {
    	// 대전가정법원 홍성지원, 공주지원, 논산지원, 서산지원, 천안지원
    	// 대구가정법원 안동지원, 경주지원, 포항지원, 김천지원, 상주지원, 의성지원, 영덕지원
    	// 광주가정법원 목포지원, 장흥지원, 순천지원, 해남지원
    	// 인천가정법원 부천지원
    	// 수원가정법원 성남지원, 여주지원, 평택지원, 안양지원, 안산지원
    	//사건구분:56개
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("162"); // 느단
        arrCsDvsVal.push("163"); // 느합
        arrCsDvsVal.push("152"); // 재드단
        arrCsDvsVal.push("153"); // 재드합
        arrCsDvsVal.push("183"); // 재너
        arrCsDvsVal.push("164"); // 재느단
        arrCsDvsVal.push("165"); // 재느합
        arrCsDvsVal.push("154"); // 준재드단
        arrCsDvsVal.push("155"); // 준재드합
        arrCsDvsVal.push("166"); // 준재느단
        arrCsDvsVal.push("167"); // 준재느합
        arrCsDvsVal.push("023"); // 드
        arrCsDvsVal.push("059"); // 재드
        arrCsDvsVal.push("461"); // 후개 -2020.03.26 주인철 [20A-ECF-0020] 후개(461) 추가
        arrCsDvsVal.push("462"); // 후감
        arrCsDvsVal.push("463"); // 후기 -2020.03.26 주인철 [20A-ECF-0020] 후기(463) 추가
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("098"); // 푸
        arrCsDvsVal.push("510"); // 푸집
        arrCsDvsVal.push("187"); // 푸초
        arrCsDvsVal.push("135"); // 버
        arrCsDvsVal.push("440"); // 동버
        arrCsDvsVal.push("445"); // 재동버
        arrCsDvsVal.push("136"); // 서
        arrCsDvsVal.push("441"); // 동서
        arrCsDvsVal.push("446"); // 재동서
        arrCsDvsVal.push("138"); // 저
        arrCsDvsVal.push("443"); // 동저
        arrCsDvsVal.push("436"); // 처
        arrCsDvsVal.push("501"); // 동처
        arrCsDvsVal.push("437"); // 커
        arrCsDvsVal.push("502"); // 동커
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("213"); // 카구
    }
    //2023.03.01 부진경 [23A-ECF-0013] 수원회생법원, 부산회생법원 추가
    else if (cortCd == "000221" || cortCd == "000249" || cortCd == "000443" || cortCd == "000543" || cortCd == "000291" || cortCd == "000321" ) { // 서울회생법원 , 수원회생법원(000249), 부산회생법원(000443), 광주회생법원(000543), 대전회생법원(000291), 대구회생법원(000321) 추가
    	//사건구분:77개
        arrCsDvsVal.push("253"); // 개회
        arrCsDvsVal.push("254"); // 개확
        arrCsDvsVal.push("255"); // 개보
        arrCsDvsVal.push("290"); // 개기
        arrCsDvsVal.push("302"); // 간회단
        arrCsDvsVal.push("291"); // 회단
        arrCsDvsVal.push("303"); // 간회합
        arrCsDvsVal.push("292"); // 회합
        arrCsDvsVal.push("293"); // 회확
        arrCsDvsVal.push("294"); // 회기
        arrCsDvsVal.push("295"); // 하확
        arrCsDvsVal.push("296"); // 하기
        arrCsDvsVal.push("210"); // 하단
        arrCsDvsVal.push("209"); // 하합
        arrCsDvsVal.push("214"); // 하면
        arrCsDvsVal.push("297"); // 국승
        arrCsDvsVal.push("298"); // 국지
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("002"); // 가합
        arrCsDvsVal.push("003"); // 가소
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("050"); // 재가단
        arrCsDvsVal.push("051"); // 재가합
        arrCsDvsVal.push("052"); // 재가소
        arrCsDvsVal.push("053"); // 재나
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("066"); // 준재가단
        arrCsDvsVal.push("067"); // 준재가합
        arrCsDvsVal.push("068"); // 준재가소
        arrCsDvsVal.push("105"); // 준재나
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("036"); // 루
        arrCsDvsVal.push("026"); // 브
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("168"); // 재라
        arrCsDvsVal.push("188"); // 재루
        arrCsDvsVal.push("146"); // 재브
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("212"); // 카조
    }
    else if (cortCd == "000210") { // 서울중앙지법
    	//사건구분:119개
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("002"); // 가합
        arrCsDvsVal.push("003"); // 가소
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("050"); // 재가단
        arrCsDvsVal.push("051"); // 재가합
        arrCsDvsVal.push("052"); // 재가소
        arrCsDvsVal.push("053"); // 재나
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("066"); // 준재가단
        arrCsDvsVal.push("067"); // 준재가합
        arrCsDvsVal.push("068"); // 준재가소
        arrCsDvsVal.push("105"); // 준재나
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("014"); // 타기
        arrCsDvsVal.push("301"); // 타배
        arrCsDvsVal.push("300"); // 타인
        arrCsDvsVal.push("200"); // 타채
        arrCsDvsVal.push("077"); // 고단
        arrCsDvsVal.push("075"); // 고합
        arrCsDvsVal.push("230"); // 고정
        arrCsDvsVal.push("076"); // 감고
        arrCsDvsVal.push("350"); // 동고
        arrCsDvsVal.push("079"); // 노
        arrCsDvsVal.push("080"); // 감노
        arrCsDvsVal.push("351"); // 동노
        arrCsDvsVal.push("380"); // 보고
        arrCsDvsVal.push("381"); // 보노
        arrCsDvsVal.push("385"); // 보로
        arrCsDvsVal.push("384"); // 보초
        arrCsDvsVal.push("265"); // 전고
        arrCsDvsVal.push("266"); // 전노
        arrCsDvsVal.push("264"); // 전로
        arrCsDvsVal.push("269"); // 전초
        arrCsDvsVal.push("113"); // 재고단
        arrCsDvsVal.push("231"); // 재고정
        arrCsDvsVal.push("112"); // 재고합
        arrCsDvsVal.push("117"); // 재감고
        arrCsDvsVal.push("115"); // 재노
        arrCsDvsVal.push("118"); // 재감노
        arrCsDvsVal.push("114"); // 재고약
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("235"); // 초사
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("083"); // 로
        arrCsDvsVal.push("084"); // 감로
        arrCsDvsVal.push("087"); // 보
        arrCsDvsVal.push("093"); // 코
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("365"); // 초치
        arrCsDvsVal.push("360"); // 치고
        arrCsDvsVal.push("361"); // 치노
        arrCsDvsVal.push("366"); // 치로
        arrCsDvsVal.push("364"); // 치초
        arrCsDvsVal.push("078"); // 고약
        //arrCsDvsVal.push("234"); // 고약전 - 전자약식 제외
        arrCsDvsVal.push("012"); // 차
        arrCsDvsVal.push("400"); // 차전
        arrCsDvsVal.push("069"); // 카공
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("036"); // 루
        arrCsDvsVal.push("026"); // 브
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("168"); // 재라
        arrCsDvsVal.push("188"); // 재루
        arrCsDvsVal.push("146"); // 재브
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("212"); // 카조
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("099"); // 크
        arrCsDvsVal.push("136"); // 서
        arrCsDvsVal.push("441"); // 동서
        arrCsDvsVal.push("446"); // 재동서
        arrCsDvsVal.push("437"); // 커
        arrCsDvsVal.push("502"); // 동커
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    }
    //2023.03.01 부진경 [23A-ECF-0013] 수원지방법원, 부산지방법원 분리
    else if (cortCd == "000240" || cortCd == "000270" || cortCd == "000280"
    		|| cortCd == "000260" || cortCd == "000420" || cortCd == "000310"
    		|| cortCd == "000510" || cortCd == "000520" || cortCd == "000530" || cortCd == "000411") {
        // 인천지법, 청주지법, 대전지법, 춘천지법, 창원지법, 대구지법, 광주지법, 전주지법, 제주지법, 울산지법
    	//사건구분:175개
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("002"); // 가합
        arrCsDvsVal.push("003"); // 가소
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("050"); // 재가단
        arrCsDvsVal.push("051"); // 재가합
        arrCsDvsVal.push("052"); // 재가소
        arrCsDvsVal.push("053"); // 재나
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("066"); // 준재가단
        arrCsDvsVal.push("067"); // 준재가합
        arrCsDvsVal.push("068"); // 준재가소
        arrCsDvsVal.push("105"); // 준재나
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("194"); // 구단
        arrCsDvsVal.push("195"); // 구합
        arrCsDvsVal.push("196"); // 재구단
        arrCsDvsVal.push("197"); // 재구합
        arrCsDvsVal.push("140"); // 준재구
        arrCsDvsVal.push("033"); // 구
        arrCsDvsVal.push("056"); // 재구
        arrCsDvsVal.push("014"); // 타기
        arrCsDvsVal.push("301"); // 타배
        arrCsDvsVal.push("300"); // 타인
        arrCsDvsVal.push("200"); // 타채
        arrCsDvsVal.push("077"); // 고단
        arrCsDvsVal.push("075"); // 고합
        arrCsDvsVal.push("230"); // 고정
        arrCsDvsVal.push("076"); // 감고
        arrCsDvsVal.push("350"); // 동고
        arrCsDvsVal.push("079"); // 노
        arrCsDvsVal.push("080"); // 감노
        arrCsDvsVal.push("351"); // 동노
        arrCsDvsVal.push("380"); // 보고
        arrCsDvsVal.push("381"); // 보노
        arrCsDvsVal.push("385"); // 보로
        arrCsDvsVal.push("384"); // 보초
        arrCsDvsVal.push("265"); // 전고
        arrCsDvsVal.push("266"); // 전노
        arrCsDvsVal.push("264"); // 전로
        arrCsDvsVal.push("269"); // 전초
        arrCsDvsVal.push("113"); // 재고단
        arrCsDvsVal.push("114"); // 재고약
        arrCsDvsVal.push("231"); // 재고정
        arrCsDvsVal.push("112"); // 재고합
        arrCsDvsVal.push("117"); // 재감고
        arrCsDvsVal.push("115"); // 재노
        arrCsDvsVal.push("118"); // 재감노
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("235"); // 초사
        arrCsDvsVal.push("365"); // 초치
        arrCsDvsVal.push("360"); // 치고
        arrCsDvsVal.push("361"); // 치노
        arrCsDvsVal.push("366"); // 치로
        arrCsDvsVal.push("364"); // 치초
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("083"); // 로
        arrCsDvsVal.push("084"); // 감로
        arrCsDvsVal.push("087"); // 보
        arrCsDvsVal.push("093"); // 코
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("078"); // 고약
        //arrCsDvsVal.push("234"); // 고약전 - 전자약식 제외
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("162"); // 느단
        arrCsDvsVal.push("163"); // 느합
        arrCsDvsVal.push("024"); // 르
        arrCsDvsVal.push("152"); // 재드단
        arrCsDvsVal.push("153"); // 재드합
        arrCsDvsVal.push("183"); // 재너
        arrCsDvsVal.push("164"); // 재느단
        arrCsDvsVal.push("165"); // 재느합
        arrCsDvsVal.push("060"); // 재르
        arrCsDvsVal.push("154"); // 준재드단
        arrCsDvsVal.push("155"); // 준재드합
        arrCsDvsVal.push("166"); // 준재느단
        arrCsDvsVal.push("167"); // 준재느합
        arrCsDvsVal.push("144"); // 준재르
        arrCsDvsVal.push("023"); // 드
        arrCsDvsVal.push("059"); // 재드
        arrCsDvsVal.push("461"); // 후개 -2020.03.26 주인철 [20A-ECF-0020] 후개(461) 추가
        arrCsDvsVal.push("462"); // 후감
        arrCsDvsVal.push("463"); // 후기 -2020.03.26 주인철 [20A-ECF-0020] 후기(463) 추가
        arrCsDvsVal.push("012"); // 차
        arrCsDvsVal.push("400"); // 차전
        arrCsDvsVal.push("069"); // 카공
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("036"); // 루
        arrCsDvsVal.push("026"); // 브
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("168"); // 재라
        arrCsDvsVal.push("188"); // 재루
        arrCsDvsVal.push("146"); // 재브
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("212"); // 카조
        arrCsDvsVal.push("253"); // 개회
        arrCsDvsVal.push("254"); // 개확
        arrCsDvsVal.push("255"); // 개보
        arrCsDvsVal.push("290"); // 개기
        arrCsDvsVal.push("302"); // 간회단
        arrCsDvsVal.push("291"); // 회단
        arrCsDvsVal.push("303"); // 간회합
        arrCsDvsVal.push("292"); // 회합
        arrCsDvsVal.push("293"); // 회확
        arrCsDvsVal.push("294"); // 회기
        arrCsDvsVal.push("295"); // 하확
        arrCsDvsVal.push("296"); // 하기
        arrCsDvsVal.push("210"); // 하단
        arrCsDvsVal.push("209"); // 하합
        arrCsDvsVal.push("214"); // 하면
        arrCsDvsVal.push("297"); // 국승
        arrCsDvsVal.push("298"); // 국지
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("099"); // 크
        arrCsDvsVal.push("098"); // 푸
        arrCsDvsVal.push("510"); // 푸집
        arrCsDvsVal.push("187"); // 푸초
        arrCsDvsVal.push("135"); // 버
        arrCsDvsVal.push("440"); // 동버
        arrCsDvsVal.push("445"); // 재동버
        arrCsDvsVal.push("136"); // 서
        arrCsDvsVal.push("441"); // 동서
        arrCsDvsVal.push("446"); // 재동서
        arrCsDvsVal.push("138"); // 저
        arrCsDvsVal.push("443"); // 동저
        arrCsDvsVal.push("436"); // 처
        arrCsDvsVal.push("501"); // 동처
        arrCsDvsVal.push("437"); // 커
        arrCsDvsVal.push("502"); // 동커
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    }
    //2023.03.01 부진경 [23A-ECF-0013] 수원지방법원, 부산지방법원 분리 - 회생파산 사건구분 삭제
    else if (cortCd == "000410" || cortCd == "000250") {
        // 부산지법, 수원지법
    	//사건구분:158개
    	arrCsDvsVal.push("001"); // 가단
    	arrCsDvsVal.push("002"); // 가합
    	arrCsDvsVal.push("003"); // 가소
    	arrCsDvsVal.push("004"); // 나
    	arrCsDvsVal.push("021"); // 머
    	arrCsDvsVal.push("050"); // 재가단
    	arrCsDvsVal.push("051"); // 재가합
    	arrCsDvsVal.push("052"); // 재가소
    	arrCsDvsVal.push("053"); // 재나
    	arrCsDvsVal.push("064"); // 재머
    	arrCsDvsVal.push("066"); // 준재가단
    	arrCsDvsVal.push("067"); // 준재가합
    	arrCsDvsVal.push("068"); // 준재가소
    	arrCsDvsVal.push("105"); // 준재나
    	arrCsDvsVal.push("106"); // 준재머
    	arrCsDvsVal.push("194"); // 구단
    	arrCsDvsVal.push("195"); // 구합
    	arrCsDvsVal.push("196"); // 재구단
    	arrCsDvsVal.push("197"); // 재구합
    	arrCsDvsVal.push("140"); // 준재구
    	arrCsDvsVal.push("033"); // 구
    	arrCsDvsVal.push("056"); // 재구
    	arrCsDvsVal.push("014"); // 타기
    	arrCsDvsVal.push("301"); // 타배
    	arrCsDvsVal.push("300"); // 타인
    	arrCsDvsVal.push("200"); // 타채
    	arrCsDvsVal.push("077"); // 고단
    	arrCsDvsVal.push("075"); // 고합
    	arrCsDvsVal.push("230"); // 고정
    	arrCsDvsVal.push("076"); // 감고
    	arrCsDvsVal.push("350"); // 동고
    	arrCsDvsVal.push("079"); // 노
    	arrCsDvsVal.push("080"); // 감노
    	arrCsDvsVal.push("351"); // 동노
    	arrCsDvsVal.push("380"); // 보고
    	arrCsDvsVal.push("381"); // 보노
    	arrCsDvsVal.push("385"); // 보로
    	arrCsDvsVal.push("384"); // 보초
    	arrCsDvsVal.push("265"); // 전고
    	arrCsDvsVal.push("266"); // 전노
    	arrCsDvsVal.push("264"); // 전로
    	arrCsDvsVal.push("269"); // 전초
    	arrCsDvsVal.push("113"); // 재고단
    	arrCsDvsVal.push("114"); // 재고약
    	arrCsDvsVal.push("231"); // 재고정
    	arrCsDvsVal.push("112"); // 재고합
    	arrCsDvsVal.push("117"); // 재감고
    	arrCsDvsVal.push("115"); // 재노
    	arrCsDvsVal.push("118"); // 재감노
    	arrCsDvsVal.push("204"); // 초적
    	arrCsDvsVal.push("205"); // 초보
    	arrCsDvsVal.push("206"); // 초기
    	arrCsDvsVal.push("235"); // 초사
    	arrCsDvsVal.push("365"); // 초치
    	arrCsDvsVal.push("360"); // 치고
    	arrCsDvsVal.push("361"); // 치노
    	arrCsDvsVal.push("366"); // 치로
    	arrCsDvsVal.push("364"); // 치초
    	arrCsDvsVal.push("092"); // 감초
    	arrCsDvsVal.push("083"); // 로
    	arrCsDvsVal.push("084"); // 감로
    	arrCsDvsVal.push("087"); // 보
    	arrCsDvsVal.push("093"); // 코
    	arrCsDvsVal.push("091"); // 초
    	arrCsDvsVal.push("354"); // 동초
    	arrCsDvsVal.push("078"); // 고약
        //arrCsDvsVal.push("234"); // 고약전 - 전자약식 제외
    	arrCsDvsVal.push("150"); // 드단
    	arrCsDvsVal.push("151"); // 드합
    	arrCsDvsVal.push("029"); // 너
    	arrCsDvsVal.push("162"); // 느단
    	arrCsDvsVal.push("163"); // 느합
    	arrCsDvsVal.push("024"); // 르
    	arrCsDvsVal.push("152"); // 재드단
    	arrCsDvsVal.push("153"); // 재드합
    	arrCsDvsVal.push("183"); // 재너
    	arrCsDvsVal.push("164"); // 재느단
    	arrCsDvsVal.push("165"); // 재느합
    	arrCsDvsVal.push("060"); // 재르
    	arrCsDvsVal.push("154"); // 준재드단
    	arrCsDvsVal.push("155"); // 준재드합
    	arrCsDvsVal.push("166"); // 준재느단
    	arrCsDvsVal.push("167"); // 준재느합
    	arrCsDvsVal.push("144"); // 준재르
    	arrCsDvsVal.push("023"); // 드
    	arrCsDvsVal.push("059"); // 재드
    	arrCsDvsVal.push("461"); // 후개
    	arrCsDvsVal.push("462"); // 후감
    	arrCsDvsVal.push("463"); // 후기
    	arrCsDvsVal.push("012"); // 차
    	arrCsDvsVal.push("400"); // 차전
    	arrCsDvsVal.push("069"); // 카공
    	arrCsDvsVal.push("007"); // 라
    	arrCsDvsVal.push("036"); // 루
    	arrCsDvsVal.push("026"); // 브
    	arrCsDvsVal.push("431"); // 인라
    	arrCsDvsVal.push("432"); // 인마
    	arrCsDvsVal.push("168"); // 재라
    	arrCsDvsVal.push("188"); // 재루
    	arrCsDvsVal.push("146"); // 재브
    	arrCsDvsVal.push("246"); // 정브
    	arrCsDvsVal.push("179"); // 과
    	arrCsDvsVal.push("212"); // 카조
    	arrCsDvsVal.push("216"); // 비단
    	arrCsDvsVal.push("215"); // 비합
    	arrCsDvsVal.push("127"); // 아
    	arrCsDvsVal.push("430"); // 인
    	arrCsDvsVal.push("433"); // 인카
    	arrCsDvsVal.push("203"); // 책
    	arrCsDvsVal.push("423"); // 호기
    	arrCsDvsVal.push("424"); // 호명
    	arrCsDvsVal.push("016"); // 호파
    	arrCsDvsVal.push("425"); // 호협
    	arrCsDvsVal.push("011"); // 자
    	arrCsDvsVal.push("139"); // 재아
    	arrCsDvsVal.push("192"); // 재카기
    	arrCsDvsVal.push("191"); // 재카담
    	arrCsDvsVal.push("245"); // 정드
    	arrCsDvsVal.push("241"); // 정명
    	arrCsDvsVal.push("041"); // 주
    	arrCsDvsVal.push("421"); // 카열
    	arrCsDvsVal.push("099"); // 크
    	arrCsDvsVal.push("098"); // 푸
    	arrCsDvsVal.push("510"); // 푸집
    	arrCsDvsVal.push("187"); // 푸초
    	arrCsDvsVal.push("135"); // 버
    	arrCsDvsVal.push("440"); // 동버
    	arrCsDvsVal.push("445"); // 재동버
    	arrCsDvsVal.push("136"); // 서
    	arrCsDvsVal.push("441"); // 동서
    	arrCsDvsVal.push("446"); // 재동서
    	arrCsDvsVal.push("138"); // 저
    	arrCsDvsVal.push("443"); // 동저
    	arrCsDvsVal.push("436"); // 처
    	arrCsDvsVal.push("501"); // 동처
    	arrCsDvsVal.push("437"); // 커
    	arrCsDvsVal.push("502"); // 동커
    	arrCsDvsVal.push("260"); // 성
    	arrCsDvsVal.push("261"); // 성로
    	arrCsDvsVal.push("262"); // 성모
    	arrCsDvsVal.push("263"); // 성초
    	arrCsDvsVal.push("211"); // 즈기
    	arrCsDvsVal.push("177"); // 즈단
    	arrCsDvsVal.push("178"); // 즈합
    	arrCsDvsVal.push("453"); // 카경
    	arrCsDvsVal.push("455"); // 재카경
    	arrCsDvsVal.push("213"); // 카구
    	arrCsDvsVal.push("074"); // 카기
    	arrCsDvsVal.push("072"); // 카단
    	arrCsDvsVal.push("073"); // 카담
    	arrCsDvsVal.push("201"); // 카명
    	arrCsDvsVal.push("236"); // 카불
    	arrCsDvsVal.push("454"); // 카소
    	arrCsDvsVal.push("451"); // 카임
    	arrCsDvsVal.push("452"); // 카정
    	arrCsDvsVal.push("071"); // 카합
    	arrCsDvsVal.push("401"); // 카기전
    	arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    } else if (cortCd == "000251" || cortCd == "000252" || cortCd == "000253"
            || cortCd == "000254" || cortCd == "250826" || cortCd == "000281"
            || cortCd == "000284" || cortCd == "000282" || cortCd == "000285"
            || cortCd == "000283" || cortCd == "000311" || cortCd == "000312"
            || cortCd == "000317" || cortCd == "000313" || cortCd == "000314"
            || cortCd == "000315" || cortCd == "000316" || cortCd == "000511"
            || cortCd == "000512" || cortCd == "000513" || cortCd == "000514"
            || cortCd == "000241") {
        // 대전가정법원 홍성지원(000281) ,대전가정법원 공주지원,대전가정법원 논산지원 ,대전가정법원 서산지원,대전가정법원
        // 천안지원,대구가정법원 안동지원,대구가정법원 경주지원,대구가정법원 포항지원 ,대구가정법원 김천지원,대구가정법원
        // 상주지원,대구가정법원 의성지원 ,대구가정법원 영덕지원,광주가정법원 목포지원 ,광주가정법원 장흥지원,광주가정법원 순천지원
        // ,광주가정법원 해남지원 인천가정법원 부천지원
    	//사건구분:56개
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("162"); // 느단
        arrCsDvsVal.push("163"); // 느합
        arrCsDvsVal.push("152"); // 재드단
        arrCsDvsVal.push("153"); // 재드합
        arrCsDvsVal.push("183"); // 재너
        arrCsDvsVal.push("164"); // 재느단
        arrCsDvsVal.push("165"); // 재느합
        arrCsDvsVal.push("154"); // 준재드단
        arrCsDvsVal.push("155"); // 준재드합
        arrCsDvsVal.push("166"); // 준재느단
        arrCsDvsVal.push("167"); // 준재느합
        arrCsDvsVal.push("023"); // 드
        arrCsDvsVal.push("059"); // 재드
        arrCsDvsVal.push("461"); // 후개 -2020.03.26 주인철 [20A-ECF-0020] 후개(461) 추가
        arrCsDvsVal.push("462"); // 후감
        arrCsDvsVal.push("463"); // 후기 -2020.03.26 주인철 [20A-ECF-0020] 후기(463) 추가
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("098"); // 푸
        arrCsDvsVal.push("510"); // 푸집
        arrCsDvsVal.push("187"); // 푸초
        arrCsDvsVal.push("135"); // 버
        arrCsDvsVal.push("440"); // 동버
        arrCsDvsVal.push("445"); // 재동버
        arrCsDvsVal.push("136"); // 서
        arrCsDvsVal.push("441"); // 동서
        arrCsDvsVal.push("446"); // 재동서
        arrCsDvsVal.push("138"); // 저
        arrCsDvsVal.push("443"); // 동저
        arrCsDvsVal.push("436"); // 처
        arrCsDvsVal.push("501"); // 동처
        arrCsDvsVal.push("437"); // 커
        arrCsDvsVal.push("502"); // 동커
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("213"); // 카구
    } else if (cortCd == "000211" || cortCd == "000212" || cortCd == "000213" || cortCd == "000215") { // 서울동부지법, 서울남부지법, 서울북부지법, 서울서부지법
    	//사건구분:117개
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("002"); // 가합
        arrCsDvsVal.push("003"); // 가소
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("050"); // 재가단
        arrCsDvsVal.push("051"); // 재가합
        arrCsDvsVal.push("052"); // 재가소
        arrCsDvsVal.push("053"); // 재나
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("066"); // 준재가단
        arrCsDvsVal.push("067"); // 준재가합
        arrCsDvsVal.push("068"); // 준재가소
        arrCsDvsVal.push("105"); // 준재나
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("014"); // 타기
        arrCsDvsVal.push("301"); // 타배
        arrCsDvsVal.push("300"); // 타인
        arrCsDvsVal.push("200"); // 타채
        arrCsDvsVal.push("077"); // 고단
        arrCsDvsVal.push("075"); // 고합
        arrCsDvsVal.push("230"); // 고정
        arrCsDvsVal.push("076"); // 감고
        arrCsDvsVal.push("350"); // 동고
        arrCsDvsVal.push("079"); // 노
        arrCsDvsVal.push("080"); // 감노
        arrCsDvsVal.push("351"); // 동노
        arrCsDvsVal.push("380"); // 보고
        arrCsDvsVal.push("381"); // 보노
        arrCsDvsVal.push("385"); // 보로
        arrCsDvsVal.push("384"); // 보초
        arrCsDvsVal.push("265"); // 전고
        arrCsDvsVal.push("266"); // 전노
        arrCsDvsVal.push("264"); // 전로
        arrCsDvsVal.push("269"); // 전초
        arrCsDvsVal.push("113"); // 재고단
        arrCsDvsVal.push("231"); // 재고정
        arrCsDvsVal.push("112"); // 재고합
        arrCsDvsVal.push("117"); // 재감고
        arrCsDvsVal.push("114"); // 재고약
        arrCsDvsVal.push("115"); // 재노
        arrCsDvsVal.push("118"); // 재감노
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("235"); // 초사
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("083"); // 로
        arrCsDvsVal.push("084"); // 감로
        arrCsDvsVal.push("087"); // 보
        arrCsDvsVal.push("093"); // 코
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("365"); // 초치
        arrCsDvsVal.push("360"); // 치고
        arrCsDvsVal.push("361"); // 치노
        arrCsDvsVal.push("366"); // 치로
        arrCsDvsVal.push("364"); // 치초
        arrCsDvsVal.push("078"); // 고약
        //arrCsDvsVal.push("234"); // 고약전 - 전자약식 제외
        arrCsDvsVal.push("012"); // 차
        arrCsDvsVal.push("400"); // 차전
        arrCsDvsVal.push("069"); // 카공
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("036"); // 루
        arrCsDvsVal.push("026"); // 브
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("168"); // 재라
        arrCsDvsVal.push("188"); // 재루
        arrCsDvsVal.push("146"); // 재브
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("099"); // 크
        arrCsDvsVal.push("136"); // 서
        arrCsDvsVal.push("441"); // 동서
        arrCsDvsVal.push("446"); // 재동서
        arrCsDvsVal.push("437"); // 커
        arrCsDvsVal.push("502"); // 동커
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    } else if (cortCd == "000261") { // 강릉지원
    	//사건구분:157개
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("002"); // 가합
        arrCsDvsVal.push("003"); // 가소
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("050"); // 재가단
        arrCsDvsVal.push("051"); // 재가합
        arrCsDvsVal.push("052"); // 재가소
        arrCsDvsVal.push("053"); // 재나
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("066"); // 준재가단
        arrCsDvsVal.push("067"); // 준재가합
        arrCsDvsVal.push("068"); // 준재가소
        arrCsDvsVal.push("105"); // 준재나
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("194"); // 구단
        arrCsDvsVal.push("195"); // 구합
        arrCsDvsVal.push("196"); // 재구단
        arrCsDvsVal.push("197"); // 재구합
        arrCsDvsVal.push("014"); // 타기
        arrCsDvsVal.push("301"); // 타배
        arrCsDvsVal.push("300"); // 타인
        arrCsDvsVal.push("200"); // 타채
        arrCsDvsVal.push("077"); // 고단
        arrCsDvsVal.push("075"); // 고합
        arrCsDvsVal.push("230"); // 고정
        arrCsDvsVal.push("076"); // 감고
        arrCsDvsVal.push("350"); // 동고
        arrCsDvsVal.push("079"); // 노
        arrCsDvsVal.push("080"); // 감노
        arrCsDvsVal.push("351"); // 동노
        arrCsDvsVal.push("380"); // 보고
        arrCsDvsVal.push("381"); // 보노
        arrCsDvsVal.push("385"); // 보로
        arrCsDvsVal.push("384"); // 보초
        arrCsDvsVal.push("265"); // 전고
        arrCsDvsVal.push("266"); // 전노
        arrCsDvsVal.push("264"); // 전로
        arrCsDvsVal.push("269"); // 전초
        arrCsDvsVal.push("113"); // 재고단
        arrCsDvsVal.push("114"); // 재고약
        arrCsDvsVal.push("231"); // 재고정
        arrCsDvsVal.push("112"); // 재고합
        arrCsDvsVal.push("117"); // 재감고
        arrCsDvsVal.push("115"); // 재노
        arrCsDvsVal.push("118"); // 재감노
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("235"); // 초사
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("083"); // 로
        arrCsDvsVal.push("084"); // 감로
        arrCsDvsVal.push("087"); // 보
        arrCsDvsVal.push("093"); // 코
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("365"); // 초치
        arrCsDvsVal.push("360"); // 치고
        arrCsDvsVal.push("361"); // 치노
        arrCsDvsVal.push("366"); // 치로
        arrCsDvsVal.push("364"); // 치초
        arrCsDvsVal.push("078"); // 고약
        //arrCsDvsVal.push("234"); // 고약전 - 전자약식 제외
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("162"); // 느단
        arrCsDvsVal.push("163"); // 느합
        arrCsDvsVal.push("024"); // 르
        arrCsDvsVal.push("152"); // 재드단
        arrCsDvsVal.push("153"); // 재드합
        arrCsDvsVal.push("183"); // 재너
        arrCsDvsVal.push("164"); // 재느단
        arrCsDvsVal.push("165"); // 재느합
        arrCsDvsVal.push("060"); // 재르
        arrCsDvsVal.push("154"); // 준재드단
        arrCsDvsVal.push("155"); // 준재드합
        arrCsDvsVal.push("166"); // 준재느단
        arrCsDvsVal.push("167"); // 준재느합
        arrCsDvsVal.push("144"); // 준재르
        arrCsDvsVal.push("023"); // 드
        arrCsDvsVal.push("059"); // 재드
        arrCsDvsVal.push("461"); // 후개 -2020.03.26 주인철 [20A-ECF-0020] 후개(461) 추가
        arrCsDvsVal.push("462"); // 후감
        arrCsDvsVal.push("463"); // 후기 -2020.03.26 주인철 [20A-ECF-0020] 후기(463) 추가
        arrCsDvsVal.push("012"); // 차
        arrCsDvsVal.push("400"); // 차전
        arrCsDvsVal.push("069"); // 카공
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("036"); // 루
        arrCsDvsVal.push("026"); // 브
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("168"); // 재라
        arrCsDvsVal.push("188"); // 재루
        arrCsDvsVal.push("146"); // 재브
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("212"); // 카조
        arrCsDvsVal.push("290"); // 개기
        arrCsDvsVal.push("255"); // 개보
        arrCsDvsVal.push("254"); // 개확
        arrCsDvsVal.push("253"); // 개회
        arrCsDvsVal.push("210"); // 하단
        arrCsDvsVal.push("214"); // 하면
        arrCsDvsVal.push("135"); // 버
        arrCsDvsVal.push("440"); // 동버
        arrCsDvsVal.push("445"); // 재동버
        arrCsDvsVal.push("136"); // 서
        arrCsDvsVal.push("441"); // 동서
        arrCsDvsVal.push("446"); // 재동서
        arrCsDvsVal.push("138"); // 저
        arrCsDvsVal.push("443"); // 동저
        arrCsDvsVal.push("436"); // 처
        arrCsDvsVal.push("501"); // 동처
        arrCsDvsVal.push("437"); // 커
        arrCsDvsVal.push("502"); // 동커
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    } else if (cortCd == "214801" || cortCd == "214802" || cortCd == "214808"
            || cortCd == "240812" || cortCd == "250823" || cortCd == "250824"
            || cortCd == "250825" || cortCd == "250821" || cortCd == "251827"
            || cortCd == "252828" || cortCd == "252829" || cortCd == "260842"
            || cortCd == "261845" || cortCd == "261846" || cortCd == "264851"
            || cortCd == "264852" || cortCd == "280872" || cortCd == "281874"
            || cortCd == "283877" || cortCd == "285879" || cortCd == "285881"
            || cortCd == "282876" || cortCd == "311897" || cortCd == "313901"
            || cortCd == "310895" || cortCd == "271864" || cortCd == "411911"
            || cortCd == "420922" || cortCd == "420923" || cortCd == "421927"
            || cortCd == "421928" || cortCd == "422931" || cortCd == "263848"
            || cortCd == "423933" || cortCd == "510942" || cortCd == "510943"
            || cortCd == "510944" || cortCd == "510945" || cortCd == "513956"
            || cortCd == "513953" || cortCd == "513954" || cortCd == "511949"
            || cortCd == "514958" || cortCd == "520971" || cortCd == "520972"
            || cortCd == "521975" || cortCd == "522976" || cortCd == "530991"
            || cortCd == "270863" || cortCd == "270861" || cortCd == "272865"
            || cortCd == "510946" || cortCd == "511947" || cortCd == "512951"
            || cortCd == "513955" || cortCd == "420924" || cortCd == "424934"
            || cortCd == "424935" || cortCd == "421929" || cortCd == "260841"
            || cortCd == "260844" || cortCd == "263848" || cortCd == "310891"
            || cortCd == "314902" || cortCd == "314903" || cortCd == "420921"
            || cortCd == "214803" || cortCd == "214805" || cortCd == "214806"
            || cortCd == "240811" || cortCd == "262847" || cortCd == "264853"
            || cortCd == "270862" || cortCd == "273866" || cortCd == "281873"
            || cortCd == "281875" || cortCd == "310893" || cortCd == "313901"
            || cortCd == "421926" || cortCd == "511948" || cortCd == "513952"
            || cortCd == "514959" || cortCd == "522977" || cortCd == "260843"
            || cortCd == "263849" || cortCd == "284878" || cortCd == "310892"
            || cortCd == "310894" || cortCd == "310896" || cortCd == "311898"
            || cortCd == "315904" || cortCd == "315905" || cortCd == "316906"
            || cortCd == "316907" || cortCd == "510941" || cortCd == "520973"
            || cortCd == "520974" || cortCd == "523978" || cortCd == "523979"
            || cortCd == "280871") {
        // 파주시법원, 포천군법원, 동두천시법원, 김포시법원, 용인시법원, 오산시법원, 광명시법원, 안성시법원, 광주시법원,양평군법원,
        // 이천시법원, 홍천군법원, 삼척시법원, 동해시법원, 정선군법원, 태백시법원, 금산군법원, 보령시법원, 아산시법원, 태안군법원,
        // 당진군법원, 부여군법원, 영주시법원, 구미시법원, 경산시법원, 음성군법원, 양산시법원, 창원남부시법원, 김해시법원,
        // 사천시법원,
        // 남해군법원, 거제시법원, 고성군법원, 창녕군법원, 영광군법원, 나주시법원, 장성군법원, 화순군법원, 광양시법원, 고흥군법원,
        // 여수시법원, 무안군법원, 완도군법원, 진안군법원, 김제시법원, 익산시법원, 부안군법원, 서귀포시법원, 진천군법원,
        // 보은군법원,
        // 단양군법원, 담양군법원, 함평군법원, 강진군법원, 구례군법원, 의령군법원, 합천군법원, 함양군법원, 산청군법원, 인제군법원,
        // 화천군법원, 고성군법원, 청도군법원, 예천군법원, 문경시법원, 함안군법원
        // 가평군법원(214803), 연천군법원(214805), 철원군법원(214806)
        // 강화군법원(240811), 횡성군법원(262847), 평창군법원(264853), 괴산군법원(270862),
        // 옥천군법원(273866)
        // 서천군법원(281873), 예산군법원(281875), 칠곡군법원(310893), 구미시법원(313901),
        // 하동군법원(421926)
        // 영암군법원(511948), 보성군법원(513952), 진도군법원(514959), 고창군법원(522977)
        // 전산화된 시군법원16개법원, 추가 (순서대로)
        // 양구군법원(310896),양양군법원,청양군법원,영천시법원,성주군법원,고령군법원,봉화군법원,청송군법원,군위군법원,울진군법원,영양군법원,곡성군법원,무주군법원,임실군법원,장수군법원,순창군법원,세종특별자치시법원
    	// 2022.03.01 신종홍 [22A-ECF-0010] 남양주시법원(214804) 지원 승격으로 제거
    	//사건구분:34개
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("003"); // 가소
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("052"); // 재가소
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("068"); // 준재가소
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("012"); // 차
        arrCsDvsVal.push("400"); // 차전
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    } else if (cortCd == "000700") { // 특허법원
    	//사건구분:26개
        arrCsDvsVal.push("129"); // 허
        arrCsDvsVal.push("132"); // 재허
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("053"); // 재나
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("105"); // 준재나
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("008"); // 카
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("131"); // 카허
    } else if (cortCd == "000110") { // 법원행정처
    	//사건구분:1개
        arrCsDvsVal.push("320"); // 행심
    } else if (cortCd == "000214") { // 의정부지법
    	//사건구분:167개
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("002"); // 가합
        arrCsDvsVal.push("003"); // 가소
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("083"); // 로
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("050"); // 재가단
        arrCsDvsVal.push("051"); // 재가합
        arrCsDvsVal.push("052"); // 재가소
        arrCsDvsVal.push("053"); // 재나
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("066"); // 준재가단
        arrCsDvsVal.push("067"); // 준재가합
        arrCsDvsVal.push("068"); // 준재가소
        arrCsDvsVal.push("105"); // 준재나
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("194"); // 구단
        arrCsDvsVal.push("195"); // 구합
        arrCsDvsVal.push("056"); // 재구
        arrCsDvsVal.push("196"); // 재구단
        arrCsDvsVal.push("197"); // 재구합
        arrCsDvsVal.push("140"); // 준재구
        arrCsDvsVal.push("014"); // 타기
        arrCsDvsVal.push("301"); // 타배
        arrCsDvsVal.push("300"); // 타인
        arrCsDvsVal.push("200"); // 타채
        arrCsDvsVal.push("077"); // 고단
        arrCsDvsVal.push("075"); // 고합
        arrCsDvsVal.push("230"); // 고정
        arrCsDvsVal.push("076"); // 감고
        arrCsDvsVal.push("350"); // 동고
        arrCsDvsVal.push("079"); // 노
        arrCsDvsVal.push("351"); // 동노
        arrCsDvsVal.push("087"); // 보
        arrCsDvsVal.push("380"); // 보고
        arrCsDvsVal.push("381"); // 보노
        arrCsDvsVal.push("385"); // 보로
        arrCsDvsVal.push("384"); // 보초
        arrCsDvsVal.push("265"); // 전고
        arrCsDvsVal.push("266"); // 전노
        arrCsDvsVal.push("264"); // 전로
        arrCsDvsVal.push("269"); // 전초
        arrCsDvsVal.push("113"); // 재고단
        arrCsDvsVal.push("114"); // 재고약
        arrCsDvsVal.push("231"); // 재고정
        arrCsDvsVal.push("112"); // 재고합
        arrCsDvsVal.push("117"); // 재감고
        arrCsDvsVal.push("115"); // 재노
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("235"); // 초사
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("093"); // 코
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("365"); // 초치
        arrCsDvsVal.push("360"); // 치고
        arrCsDvsVal.push("364"); // 치초
        arrCsDvsVal.push("078"); // 고약
        //arrCsDvsVal.push("234"); // 고약전 - 전자약식 제외
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("162"); // 느단
        arrCsDvsVal.push("163"); // 느합
        arrCsDvsVal.push("023"); // 드
        arrCsDvsVal.push("024"); // 르
        arrCsDvsVal.push("152"); // 재드단
        arrCsDvsVal.push("153"); // 재드합
        arrCsDvsVal.push("183"); // 재너
        arrCsDvsVal.push("164"); // 재느단
        arrCsDvsVal.push("165"); // 재느합
        arrCsDvsVal.push("154"); // 준재드단
        arrCsDvsVal.push("155"); // 준재드합
        arrCsDvsVal.push("166"); // 준재느단
        arrCsDvsVal.push("167"); // 준재느합
        arrCsDvsVal.push("059"); // 재드
        arrCsDvsVal.push("461"); // 후개 -2020.03.26 주인철 [20A-ECF-0020] 후개(461) 추가
        arrCsDvsVal.push("462"); // 후감
        arrCsDvsVal.push("463"); // 후기 -2020.03.26 주인철 [20A-ECF-0020] 후기(463) 추가
        arrCsDvsVal.push("012"); // 차
        arrCsDvsVal.push("400"); // 차전
        arrCsDvsVal.push("069"); // 카공
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("036"); // 루
        arrCsDvsVal.push("026"); // 브
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("168"); // 재라
        arrCsDvsVal.push("188"); // 재루
        arrCsDvsVal.push("146"); // 재브
        arrCsDvsVal.push("246"); // 정브
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("212"); // 카조
        arrCsDvsVal.push("253"); // 개회
        arrCsDvsVal.push("254"); // 개확
        arrCsDvsVal.push("255"); // 개보
        arrCsDvsVal.push("290"); // 개기
        arrCsDvsVal.push("302"); // 간회단
        arrCsDvsVal.push("291"); // 회단
        arrCsDvsVal.push("303"); // 간회합
        arrCsDvsVal.push("292"); // 회합
        arrCsDvsVal.push("293"); // 회확
        arrCsDvsVal.push("294"); // 회기
        arrCsDvsVal.push("295"); // 하확
        arrCsDvsVal.push("296"); // 하기
        arrCsDvsVal.push("210"); // 하단
        arrCsDvsVal.push("209"); // 하합
        arrCsDvsVal.push("214"); // 하면
        arrCsDvsVal.push("297"); // 국승
        arrCsDvsVal.push("298"); // 국지
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("099"); // 크
        arrCsDvsVal.push("098"); // 푸
        arrCsDvsVal.push("510"); // 푸집
        arrCsDvsVal.push("187"); // 푸초
        arrCsDvsVal.push("135"); // 버
        arrCsDvsVal.push("440"); // 동버
        arrCsDvsVal.push("445"); // 재동버
        arrCsDvsVal.push("136"); // 서
        arrCsDvsVal.push("441"); // 동서
        arrCsDvsVal.push("446"); // 재동서
        arrCsDvsVal.push("138"); // 저
        arrCsDvsVal.push("443"); // 동저
        arrCsDvsVal.push("436"); // 처
        arrCsDvsVal.push("501"); // 동처
        arrCsDvsVal.push("437"); // 커
        arrCsDvsVal.push("502"); // 동커
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    } else if (pspscrn.isTestCortCd(cortCd)) { // 테스트법원, 테스트법원1
    	//사건구분:127개
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("005"); // 다
        arrCsDvsVal.push("054"); // 재다
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("013"); // 타경
        arrCsDvsVal.push("014"); // 타기
        arrCsDvsVal.push("300"); // 타인
        arrCsDvsVal.push("301"); // 타배
        arrCsDvsVal.push("200"); // 타채
        arrCsDvsVal.push("035"); // 두
        arrCsDvsVal.push("128"); // 재두
        arrCsDvsVal.push("034"); // 누
        arrCsDvsVal.push("057"); // 재누
        arrCsDvsVal.push("077"); // 고단
        arrCsDvsVal.push("075"); // 고합
        arrCsDvsVal.push("081"); // 도
        arrCsDvsVal.push("082"); // 감도
        arrCsDvsVal.push("265"); // 전고
        arrCsDvsVal.push("266"); // 전노
        arrCsDvsVal.push("116"); // 재도
        arrCsDvsVal.push("119"); // 재감도
        arrCsDvsVal.push("422"); // 초재
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("085"); // 모
        arrCsDvsVal.push("086"); // 감모
        arrCsDvsVal.push("088"); // 오
        arrCsDvsVal.push("089"); // 감오
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("025"); // 므
        arrCsDvsVal.push("061"); // 재므
        arrCsDvsVal.push("145"); // 준재므
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("162"); // 느단
        arrCsDvsVal.push("163"); // 느합
        arrCsDvsVal.push("461"); // 후개 -2020.03.26 주인철 [20A-ECF-0020] 후개(461) 추가
        arrCsDvsVal.push("462"); // 후감
        arrCsDvsVal.push("463"); // 후기 -2020.03.26 주인철 [20A-ECF-0020] 후기(463) 추가
        arrCsDvsVal.push("007"); // 라
        arrCsDvsVal.push("194"); // 구단
        arrCsDvsVal.push("195"); // 구합
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("350"); // 동고
        arrCsDvsVal.push("079"); // 노
        arrCsDvsVal.push("009"); // 마
        arrCsDvsVal.push("133"); // 무
        arrCsDvsVal.push("027"); // 스
        arrCsDvsVal.push("032"); // 흐
        arrCsDvsVal.push("130"); // 히
        arrCsDvsVal.push("109"); // 수흐
        arrCsDvsVal.push("123"); // 재마
        arrCsDvsVal.push("184"); // 재무
        arrCsDvsVal.push("147"); // 재스
        arrCsDvsVal.push("149"); // 준재스
        arrCsDvsVal.push("048"); // 그
        arrCsDvsVal.push("037"); // 부
        arrCsDvsVal.push("311"); // 재부
        arrCsDvsVal.push("110"); // 으
        arrCsDvsVal.push("310"); // 재으
        arrCsDvsVal.push("124"); // 재그
        arrCsDvsVal.push("010"); // 바
        arrCsDvsVal.push("126"); // 사
        arrCsDvsVal.push("046"); // 후
        arrCsDvsVal.push("047"); // 재후
        arrCsDvsVal.push("129"); // 허
        arrCsDvsVal.push("132"); // 재허
        arrCsDvsVal.push("069"); // 카공
        arrCsDvsVal.push("135"); // 버
        arrCsDvsVal.push("440"); // 동버
        arrCsDvsVal.push("138"); // 저
        arrCsDvsVal.push("443"); // 동저
        arrCsDvsVal.push("436"); // 처
        arrCsDvsVal.push("501"); // 동처
        arrCsDvsVal.push("253"); // 개회
        arrCsDvsVal.push("254"); // 개확
        arrCsDvsVal.push("255"); // 개보
        arrCsDvsVal.push("290"); // 개기
        arrCsDvsVal.push("212"); // 카조
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("127"); // 아
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("139"); // 재아
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("098"); // 푸
        arrCsDvsVal.push("187"); // 푸초
        arrCsDvsVal.push("012"); // 차
        arrCsDvsVal.push("400"); // 차전
        arrCsDvsVal.push("296"); // 하기
        arrCsDvsVal.push("210"); // 하단
        arrCsDvsVal.push("214"); // 하면
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("008"); // 카
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("078"); // 고약
        //arrCsDvsVal.push("234"); // 고약전 - 전자약식 제외
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    } else { // 지원
    	//사건구분:122개
        arrCsDvsVal.push("001"); // 가단
        arrCsDvsVal.push("002"); // 가합
        arrCsDvsVal.push("003"); // 가소
        arrCsDvsVal.push("004"); // 나
        arrCsDvsVal.push("021"); // 머
        arrCsDvsVal.push("050"); // 재가단
        arrCsDvsVal.push("051"); // 재가합
        arrCsDvsVal.push("052"); // 재가소
        arrCsDvsVal.push("064"); // 재머
        arrCsDvsVal.push("066"); // 준재가단
        arrCsDvsVal.push("067"); // 준재가합
        arrCsDvsVal.push("068"); // 준재가소
        arrCsDvsVal.push("106"); // 준재머
        arrCsDvsVal.push("014"); // 타기
        arrCsDvsVal.push("301"); // 타배
        arrCsDvsVal.push("300"); // 타인
        arrCsDvsVal.push("200"); // 타채
        arrCsDvsVal.push("077"); // 고단
        arrCsDvsVal.push("075"); // 고합
        arrCsDvsVal.push("230"); // 고정
        arrCsDvsVal.push("076"); // 감고
        arrCsDvsVal.push("350"); // 동고
        arrCsDvsVal.push("079"); // 노
        arrCsDvsVal.push("351"); // 동노
        arrCsDvsVal.push("087"); // 보
        arrCsDvsVal.push("380"); // 보고
        arrCsDvsVal.push("381"); // 보노
        arrCsDvsVal.push("385"); // 보로
        arrCsDvsVal.push("384"); // 보초
        arrCsDvsVal.push("265"); // 전고
        arrCsDvsVal.push("266"); // 전노
        arrCsDvsVal.push("264"); // 전로
        arrCsDvsVal.push("269"); // 전초
        arrCsDvsVal.push("113"); // 재고단
        arrCsDvsVal.push("114"); // 재고약
        arrCsDvsVal.push("231"); // 재고정
        arrCsDvsVal.push("112"); // 재고합
        arrCsDvsVal.push("117"); // 재감고
        arrCsDvsVal.push("204"); // 초적
        arrCsDvsVal.push("205"); // 초보
        arrCsDvsVal.push("206"); // 초기
        arrCsDvsVal.push("235"); // 초사
        arrCsDvsVal.push("092"); // 감초
        arrCsDvsVal.push("093"); // 코
        arrCsDvsVal.push("091"); // 초
        arrCsDvsVal.push("354"); // 동초
        arrCsDvsVal.push("365"); // 초치
        arrCsDvsVal.push("360"); // 치고
        arrCsDvsVal.push("364"); // 치초
        arrCsDvsVal.push("078"); // 고약
        //arrCsDvsVal.push("234"); // 고약전 - 전자약식 제외
        arrCsDvsVal.push("150"); // 드단
        arrCsDvsVal.push("151"); // 드합
        arrCsDvsVal.push("029"); // 너
        arrCsDvsVal.push("162"); // 느단
        arrCsDvsVal.push("163"); // 느합
        arrCsDvsVal.push("152"); // 재드단
        arrCsDvsVal.push("153"); // 재드합
        arrCsDvsVal.push("183"); // 재너
        arrCsDvsVal.push("164"); // 재느단
        arrCsDvsVal.push("165"); // 재느합
        arrCsDvsVal.push("154"); // 준재드단
        arrCsDvsVal.push("155"); // 준재드합
        arrCsDvsVal.push("166"); // 준재느단
        arrCsDvsVal.push("167"); // 준재느합
        arrCsDvsVal.push("144"); // 준재르
        arrCsDvsVal.push("023"); // 드
        arrCsDvsVal.push("059"); // 재드
        arrCsDvsVal.push("461"); // 후개 -2020.03.26 주인철 [20A-ECF-0020] 후개(461) 추가
        arrCsDvsVal.push("462"); // 후감
        arrCsDvsVal.push("463"); // 후기 -2020.03.26 주인철 [20A-ECF-0020] 후기(463) 추가
        arrCsDvsVal.push("012"); // 차
        arrCsDvsVal.push("400"); // 차전
        arrCsDvsVal.push("069"); // 카공
        arrCsDvsVal.push("431"); // 인라
        arrCsDvsVal.push("432"); // 인마
        arrCsDvsVal.push("179"); // 과
        arrCsDvsVal.push("212"); // 카조
        arrCsDvsVal.push("135"); // 버
        arrCsDvsVal.push("440"); // 동버
        arrCsDvsVal.push("445"); // 재동버
        arrCsDvsVal.push("138"); // 저
        arrCsDvsVal.push("443"); // 동저
        arrCsDvsVal.push("436"); // 처
        arrCsDvsVal.push("501"); // 동처
        arrCsDvsVal.push("260"); // 성
        arrCsDvsVal.push("261"); // 성로
        arrCsDvsVal.push("262"); // 성모
        arrCsDvsVal.push("263"); // 성초
        arrCsDvsVal.push("211"); // 즈기
        arrCsDvsVal.push("177"); // 즈단
        arrCsDvsVal.push("178"); // 즈합
        arrCsDvsVal.push("453"); // 카경
        arrCsDvsVal.push("455"); // 재카경
        arrCsDvsVal.push("213"); // 카구
        arrCsDvsVal.push("074"); // 카기
        arrCsDvsVal.push("072"); // 카단
        arrCsDvsVal.push("073"); // 카담
        arrCsDvsVal.push("201"); // 카명
        arrCsDvsVal.push("236"); // 카불
        arrCsDvsVal.push("454"); // 카소
        arrCsDvsVal.push("451"); // 카임
        arrCsDvsVal.push("452"); // 카정
        arrCsDvsVal.push("071"); // 카합
        arrCsDvsVal.push("401"); // 카기전
        arrCsDvsVal.push("411"); // 카확
        arrCsDvsVal.push("216"); // 비단
        arrCsDvsVal.push("215"); // 비합
        arrCsDvsVal.push("430"); // 인
        arrCsDvsVal.push("433"); // 인카
        arrCsDvsVal.push("203"); // 책
        arrCsDvsVal.push("011"); // 자
        arrCsDvsVal.push("192"); // 재카기
        arrCsDvsVal.push("191"); // 재카담
        arrCsDvsVal.push("245"); // 정드
        arrCsDvsVal.push("241"); // 정명
        arrCsDvsVal.push("041"); // 주
        arrCsDvsVal.push("421"); // 카열
        arrCsDvsVal.push("423"); // 호기
        arrCsDvsVal.push("424"); // 호명
        arrCsDvsVal.push("016"); // 호파
        arrCsDvsVal.push("425"); // 호협
        arrCsDvsVal.push("193"); // 영장 - 2025-07-22 영장 추가
        arrCsDvsVal.push("090"); // 조   - 2025-07-22 즉결심판 추가
    }

    com.executeAjax({
        action: psp.CONTEXT_ROOT + "/pspcom/selectCsDvsCdLstByCortCd.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({
            elctnLwstTaskTypCd: elctnLwstTaskTypCd,
            elctnLwstTaskDtlTypCd: elctnLwstTaskDtlTypCd,
            cortCd:cortCd,
            pgmId:pgmId,
            sim: sim,
            csDvsSortLst: arrCsDvsVal,
            orglCs:orglCs
        }),
        success: function(_data) {
        	resultCsDvsCd = _data.responseJSON.data.result;
        },
        error: function(e) {
            alert("error code : " + e.responseStatusCode);
        },
    });

    //jsonData 생성
    var jsonData = JSON.parse(JSON.stringify(resultCsDvsCd));

    //DataCollention에 값 설정
    dcId.setJSON(jsonData);

};

/**
 * <pre>
 * 149번 프로퍼티 공통 법원 코드 목록 조회
 * </pre>
 *
 * @parameter dcId(데이터콜렉션ID): 필수
 * @return 법원코드목록
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2024.07.12.   이상현         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.selComCortLst = function(dcId) {
    var result = null;
    var jsonArray = new Array();
    com.executeAjax({
        action: "/psp/pspcom/selectComCdPrptLst.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({uprElpPrptId:"psp.comCortCd"}),
        success: function (_data) {
            result = _data.responseJSON.data.result;
        },
        error: function (e) {
        	alert("error code : " + e.responseStatusCode);
        },
    });

    for (var i = 0; i < result.length; i++) {
        var jsonObj = new Object();
        jsonObj.value = result[i].elpPrptVal;
        jsonObj.label = result[i].prptRmk;
        jsonObj = JSON.stringify(jsonObj);
        jsonArray.push(JSON.parse(jsonObj));
    }

    dcId.setJSON(jsonArray);
};

/**
 * <pre>
 * 149번 프로퍼티 공통 사건구분 코드 목록 조회
 * </pre>
 *
 * @parameter dcId(데이터콜렉션ID): 필수
 * 			  cortCd(법원코드): 필수
 * @return 사건구분코드목록
 * @see
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2024.07.12.   이상현         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.selComCsDvsCdLst = function(dcId, cortCd) {
    var getGrpCd = "";
    var result = null;
    var jsonArray = new Array();
    getGrpCd = psp.prpt.getPrpt("psp.comCortCd", "psp.comCortCd"+cortCd);
    com.executeAjax({
        action: "/psp/pspcom/selectComCdPrptLst.on",
        mode: "synchronous",
        method: "POST",
        mediatype: gcm.DEFAULT_OPTIONS_MEDIATYPE,
        requestData: JSON.stringify({uprElpPrptId:"psp.comCsDvs."+getGrpCd.cc1}),
        success: function (_data) {
            result = _data.responseJSON.data.result;
        },
        error: function (e) {
        	alert("error code : " + e.responseStatusCode);
        },
    });

    for (var i = 0; i < result.length; i++) {
        var jsonObj = new Object();
        jsonObj.value = result[i].elpPrptVal;
        jsonObj.label = result[i].prptRmk;
        jsonObj = JSON.stringify(jsonObj);
        jsonArray.push(JSON.parse(jsonObj));
    }

    dcId.setJSON(jsonArray);
};

/**
 * <pre>
 * 그리드 조회 갯수(10,20,30..) 콤보박스 선택시 콤보박스위치로 이동
 * </pre>
 *
 *
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 * 2024.08.20.   홍창호         [NELS] 최초생성
 * ============= ============ ==========================
 */
pspscrn.pageInqCntYN = function(sbxId) {
	if(pspscrn.PAGE_INQ_CNT_YN){
		document.getElementById($p.getComponentById(sbxId).id).scrollIntoView(false);
		pspscrn.PAGE_INQ_CNT_YN  = false;
		$p.getComponentById($p.getFrameId()+"_"+sbxId).focus(); //콤보박스에 포커스 가도록 세팅
	}
};





/**
 * 대법원 사건검색 사건구분조회 콤보
 *
 * @param    comboObj  값을  append하기 위한 컴포넌트
 * @param    cortCd    법원코드
 *
 * @see      ssgocbx.js
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.09.20.               [NELS]최초 생성
 *  2026.11.12.               [26A-PSP-0144]형사공판 재모,재치노 사건부호 추가 - 재모(대법원), 재치노(고법, 지법, 강릉지원) 
 * ============= ============ ==========================
 * 사건검색파트 ssgocbx.js  참조
 * arrCsDvsVal.push("A01", " ");  콤보에 빈칸 삽입 제거
 */
pspscrn.setSsgoCsDvsCd = function(dltCsDvsCd, cortCd) {

    dltCsDvsCd.removeAll();

	if (cortCd == "000100") { // 대법원


		var tmpArr = [{"value":"005", "label":"다"}
		    	     ,{"value":"054", "label":"재다"}
		    	     ,{"value":"021", "label":"머"}
		    	     ,{"value":"035", "label":"두"}
		    	     ,{"value":"128", "label":"재두"}
		    	     ,{"value":"034", "label":"누"}
		    	     ,{"value":"057", "label":"재누"}
		    	     ,{"value":"038", "label":"수"}
		    	     ,{"value":"040", "label":"재수"}
		    	     ,{"value":"043", "label":"추"}
		    	     ,{"value":"081", "label":"도"}
		    	     ,{"value":"082", "label":"감도"}
		    	     ,{"value":"352", "label":"동도"}
		    	     ,{"value":"382", "label":"보도"}
		    	     ,{"value":"386", "label":"보모"}
		    	     ,{"value":"383", "label":"보오"}
		    	     ,{"value":"384", "label":"보초"}
		    	     ,{"value":"267", "label":"전도"}
		    	     ,{"value":"270", "label":"전모"}
		    	     ,{"value":"268", "label":"전오"}
		    	     ,{"value":"269", "label":"전초"}
		    	     ,{"value":"116", "label":"재도"}
		    	     ,{"value":"119", "label":"재감도"}
		    	     ,{"value":"114", "label":"재고약"}
		    	     ,{"value":"204", "label":"초적"}
		    	     ,{"value":"205", "label":"초보"}
		    	     ,{"value":"206", "label":"초기"}
		    	     ,{"value":"235", "label":"초사"}
		    	     ,{"value":"092", "label":"감초"}
		    	     ,{"value":"085", "label":"모"}
		    	     ,{"value":"086", "label":"감모"}
		    	     ,{"value":"377", "label":"재모"}
		    	     ,{"value":"088", "label":"오"}
		    	     ,{"value":"089", "label":"감오"}
		    	     ,{"value":"353", "label":"동오"}
		    	     ,{"value":"091", "label":"초"}
		    	     ,{"value":"354", "label":"동초"}
		    	     ,{"value":"365", "label":"초치"}
		    	     ,{"value":"362", "label":"치도"}
		    	     ,{"value":"367", "label":"치모"}
		    	     ,{"value":"363", "label":"치오"}
		    	     ,{"value":"364", "label":"치초"}
		    	     ,{"value":"093", "label":"코"}
		    	     ,{"value":"025", "label":"므"}
		    	     ,{"value":"061", "label":"재므"}
		    	     ,{"value":"145", "label":"준재므"}
		    	     ,{"value":"009", "label":"마"}
		    	     ,{"value":"133", "label":"무"}
		    	     ,{"value":"027", "label":"스"}
		    	     ,{"value":"032", "label":"흐"}
		    	     ,{"value":"130", "label":"히"}
		    	     ,{"value":"109", "label":"수흐"}
		    	     ,{"value":"123", "label":"재마"}
		    	     ,{"value":"184", "label":"재무"}
		    	     ,{"value":"147", "label":"재스"}
		    	     ,{"value":"247", "label":"정스"}
		    	     ,{"value":"149", "label":"준재스"}
		    	     ,{"value":"048", "label":"그"}
		    	     ,{"value":"037", "label":"부"}
		    	     ,{"value":"311", "label":"재부"}
		    	     ,{"value":"110", "label":"으"}
		    	     ,{"value":"310", "label":"재으"}
		    	     ,{"value":"124", "label":"재그"}
		    	     ,{"value":"010", "label":"바"}
		    	     ,{"value":"126", "label":"사"}
		    	     ,{"value":"431", "label":"인라"}
		    	     ,{"value":"432", "label":"인마"}
		    	     ,{"value":"046", "label":"후"}
		    	     ,{"value":"047", "label":"재후"}
		    	     ,{"value":"216", "label":"비단"}
		    	     ,{"value":"215", "label":"비합"}
		    	     ,{"value":"127", "label":"아"}
		    	     ,{"value":"430", "label":"인"}
		    	     ,{"value":"433", "label":"인카"}
		    	     ,{"value":"139", "label":"재아"}
		    	     ,{"value":"192", "label":"재카기"}
		    	     ,{"value":"191", "label":"재카담"}
		    	     ,{"value":"041", "label":"주"}
		    	     ,{"value":"203", "label":"책"}
		    	     ,{"value":"421", "label":"카열"}
		    	     ,{"value":"211", "label":"즈기"}
		    	     ,{"value":"177", "label":"즈단"}
		    	     ,{"value":"178", "label":"즈합"}
		    	     ,{"value":"453", "label":"카경"}
		    	     ,{"value":"455", "label":"재카경"}
		    	     ,{"value":"213", "label":"카구"}
		    	     ,{"value":"074", "label":"카기"}
		    	     ,{"value":"073", "label":"카담"}
		    	     ,{"value":"201", "label":"카명"}
		    	     ,{"value":"236", "label":"카불"}
		    	     ,{"value":"454", "label":"카소"}
		    	     ,{"value":"451", "label":"카임"}
		    	     ,{"value":"452", "label":"카정"}
		    	     ,{"value":"071", "label":"카합"}
		    	     ,{"value":"401", "label":"카기전"}
		    	     ,{"value":"411", "label":"카확"}
		    	     ,{"value":"111", "label":"트"}
		    	     ,{"value":"137", "label":"어"}
		    	     ,{"value":"442", "label":"동어"}
		    	     ,{"value":"447", "label":"재동어"}
		    	     ,{"value":"438", "label":"터"}
		    	     ,{"value":"503", "label":"동터"}
		    	     ,{"value":"261", "label":"성로"}
		    	     ,{"value":"262", "label":"성모"}
		    	     ,{"value":"263", "label":"성초"}
	     			 //,{"value":"193", "label":"영장"}
	     			 ];	//2025-07-22 영장 추가

		dltCsDvsCd.setJSON( tmpArr );


    } else if (cortCd == "000200" 	//서울고등법원
             || cortCd == "000201"	//서울고등법원(춘천재판부)
             || cortCd == "000202"	//서울고등법원(인천재판부)
             || cortCd == "000600" 	//대전고등법원
             || cortCd == "000601" 	//대전고등법원(청주재판부)
    		 || cortCd == "000300"	//대구고등법원
    		 || cortCd == "000400" 	//부산고등법원
             || cortCd == "000401" 	//부산고등법원(창원재판부)
             || cortCd == "000402" 	//부산고등법원(울산재판부)
             || cortCd == "000500" 	//광주고등법원
             || cortCd == "000501"	//광주고등법원(제주재판부)
             || cortCd == "000502" 	//광주고등법원(전주재판부)
             || cortCd == "000800"	//수원고등법원
           	 ) {

        var tmpArr = [{"value":"004","label":"나"}
                    ,{"value":"021","label":"머"}
			        ,{"value":"053","label":"재나"}
			        ,{"value":"064","label":"재머"}
			        ,{"value":"105","label":"준재나"}
			        ,{"value":"106","label":"준재머"}
			        ,{"value":"034","label":"누"}
			        ,{"value":"057","label":"재누"}
			        ,{"value":"141","label":"준재누"}
			        ,{"value":"194","label":"구단"}
			        ,{"value":"195","label":"구합"}
			        ,{"value":"196","label":"재구단"}
			        ,{"value":"197","label":"재구합"}
			        ,{"value":"140","label":"준재구"}
			        ,{"value":"033","label":"구"}
			        ,{"value":"056","label":"재구"}
			        ,{"value":"038","label":"수"}
			        ,{"value":"040","label":"재수"}
			        ,{"value":"080","label":"감노"}
			        ,{"value":"084","label":"감로"}
			        ,{"value":"092","label":"감초"}
			        ,{"value":"079","label":"노"}
			        ,{"value":"083","label":"로"}
			        ,{"value":"087","label":"보"}
			        ,{"value":"381","label":"보노"}
			        ,{"value":"385","label":"보로"}
			        ,{"value":"384","label":"보초"}
			        ,{"value":"351","label":"동노"}
			        ,{"value":"266","label":"전노"}
			        ,{"value":"264","label":"전로"}
			        ,{"value":"269","label":"전초"}
			        ,{"value":"115","label":"재노"}
			        ,{"value":"118","label":"재감노"}
			        ,{"value":"114","label":"재고약"}
			        ,{"value":"091","label":"초"}
			        ,{"value":"354","label":"동초"}
			        ,{"value":"206","label":"초기"}
			        ,{"value":"205","label":"초보"}
			        ,{"value":"235","label":"초사"}
			        ,{"value":"422","label":"초재"}
			        ,{"value":"204","label":"초적"}
			        ,{"value":"365","label":"초치"}
			        ,{"value":"361","label":"치노"}
			        ,{"value":"392","label":"재치노"}
			        ,{"value":"366","label":"치로"}
			        ,{"value":"364","label":"치초"}
			        ,{"value":"093","label":"코"}
			        ,{"value":"024","label":"르"}
			        ,{"value":"029","label":"너"}
			        ,{"value":"060","label":"재르"}
			        ,{"value":"183","label":"재너"}
			        ,{"value":"144","label":"준재르"}
			        ,{"value":"007","label":"라"}
			        ,{"value":"036","label":"루"}
			        ,{"value":"026","label":"브"}
			        ,{"value":"431","label":"인라"}
			        ,{"value":"432","label":"인마"}
			        ,{"value":"246","label":"정브"}
			        ,{"value":"168","label":"재라"}
			        ,{"value":"188","label":"재루"}
			        ,{"value":"146","label":"재브"}
			        ,{"value":"216","label":"비단"}
			        ,{"value":"215","label":"비합"}
			        ,{"value":"127","label":"아"}
			        ,{"value":"430","label":"인"}
			        ,{"value":"433","label":"인카"}
			        ,{"value":"011","label":"자"}
			        ,{"value":"139","label":"재아"}
			        ,{"value":"192","label":"재카기"}
			        ,{"value":"191","label":"재카담"}
			        ,{"value":"245","label":"정드"}
			        ,{"value":"241","label":"정명"}
			        ,{"value":"041","label":"주"}
			        ,{"value":"203","label":"책"}
			        ,{"value":"421","label":"카열"}
			        ,{"value":"211","label":"즈기"}
			        ,{"value":"177","label":"즈단"}
			        ,{"value":"178","label":"즈합"}
			        ,{"value":"008","label":"카"}
			        ,{"value":"453","label":"카경"}
			        ,{"value":"455","label":"재카경"}
			        ,{"value":"213","label":"카구"}
			        ,{"value":"074","label":"카기"}
			        ,{"value":"073","label":"카담"}
			        ,{"value":"201","label":"카명"}
			        ,{"value":"236","label":"카불"}
			        ,{"value":"454","label":"카소"}
			        ,{"value":"451","label":"카임"}
			        ,{"value":"452","label":"카정"}
			        ,{"value":"071","label":"카합"}
			        ,{"value":"401","label":"카기전"}
			        ,{"value":"411","label":"카확"}
			        ,{"value":"261","label":"성로"}
			        ,{"value":"262","label":"성모"}
			        ,{"value":"263","label":"성초"}
		 			//,{"value":"193", "label":"영장"}
		 			];	//2025-07-22 영장 추가

		dltCsDvsCd.setJSON( tmpArr );


        if(cortCd == "000200") {    //서울고등법원 46 row
        	var tmpData = [{"value":"094","label":"토"}];
        	dltCsDvsCd.insertJSON(46, tmpData);
        }


    } else if (cortCd == "000220") {	// 행정법원

        var tmpArr = [{"value":"194", "label":"구단"}
			        ,{"value":"195", "label":"구합"}
			        ,{"value":"196", "label":"재구단"}
			        ,{"value":"197", "label":"재구합"}
			        ,{"value":"140", "label":"준재구"}
			        ,{"value":"033", "label":"구"}
			        ,{"value":"056", "label":"재구"}
			        ,{"value":"431", "label":"인라"}
			        ,{"value":"432", "label":"인마"}
			        ,{"value":"127", "label":"아"}
			        ,{"value":"011", "label":"자"}
			        ,{"value":"139", "label":"재아"}
			        ,{"value":"421", "label":"카열"}
			        ,{"value":"430", "label":"인"}
			        ,{"value":"433", "label":"인카"}];

		dltCsDvsCd.setJSON( tmpArr );

    } else if (cortCd == "000700") {	// 특허법원

        var tmpArr = [{"value":"129", "label":"허"}
			    	,{"value":"132", "label":"재허"}
			    	,{"value":"004", "label":"나"}
			    	,{"value":"021", "label":"머"}
			    	,{"value":"053", "label":"재나"}
			    	,{"value":"064", "label":"재머"}
			    	,{"value":"105", "label":"준재나"}
			    	,{"value":"106", "label":"준재머"}
			    	,{"value":"455", "label":"재카경"}
			    	,{"value":"211", "label":"즈기"}
			    	,{"value":"177", "label":"즈단"}
			    	,{"value":"178", "label":"즈합"}
			    	,{"value":"008", "label":"카"}
			    	,{"value":"453", "label":"카경"}
			    	,{"value":"213", "label":"카구"}
			    	,{"value":"074", "label":"카기"}
			    	,{"value":"401", "label":"카기전"}
			    	,{"value":"073", "label":"카담"}
			    	,{"value":"201", "label":"카명"}
			    	,{"value":"236", "label":"카불"}
			    	,{"value":"454", "label":"카소"}
			    	,{"value":"451", "label":"카임"}
			    	,{"value":"452", "label":"카정"}
			    	,{"value":"071", "label":"카합"}
			    	,{"value":"411", "label":"카확"}
			    	,{"value":"421", "label":"카열"}
			    	,{"value":"131", "label":"카허"}];

		dltCsDvsCd.setJSON( tmpArr );


    } else if (cortCd == "000221"	//서울회생법원
    		 || cortCd == "000249" 	//수원회생법원
    		 || cortCd == "000443"	//부산회생법원
        	 || cortCd == "000543"	//광주회생법원
             || cortCd == "000291"	    //대전회생법원
             || cortCd == "000321"	    //대구회생법원
    		 ) {

        var tmpArr = [{"value":"253","label":"개회"}
			    	,{"value":"254","label":"개확"}
			    	,{"value":"255","label":"개보"}
			    	,{"value":"290","label":"개기"}
			    	,{"value":"302","label":"간회단"}
			    	,{"value":"291","label":"회단"}
			    	,{"value":"303","label":"간회합"}
			    	,{"value":"292","label":"회합"}
			    	,{"value":"293","label":"회확"}
			    	,{"value":"294","label":"회기"}
			    	,{"value":"295","label":"하확"}
			    	,{"value":"296","label":"하기"}
			    	,{"value":"210","label":"하단"}
			    	,{"value":"209","label":"하합"}
			    	,{"value":"214","label":"하면"}
			    	,{"value":"297","label":"국승"}
			    	,{"value":"298","label":"국지"}
			    	,{"value":"001","label":"가단"}
			    	,{"value":"002","label":"가합"}
			    	,{"value":"003","label":"가소"}
			    	,{"value":"004","label":"나"}
			    	,{"value":"021","label":"머"}
			    	,{"value":"050","label":"재가단"}
			    	,{"value":"051","label":"재가합"}
			    	,{"value":"052","label":"재가소"}
			    	,{"value":"053","label":"재나"}
			    	,{"value":"064","label":"재머"}
			    	,{"value":"066","label":"준재가단"}
			    	,{"value":"067","label":"준재가합"}
			    	,{"value":"068","label":"준재가소"}
			    	,{"value":"105","label":"준재나"}
			    	,{"value":"106","label":"준재머"}
			    	,{"value":"007","label":"라"}
			    	,{"value":"036","label":"루"}
			    	,{"value":"026","label":"브"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"168","label":"재라"}
			    	,{"value":"188","label":"재루"}
			    	,{"value":"146","label":"재브"}
			    	,{"value":"246","label":"정브"}
			    	,{"value":"216","label":"비단"}
			    	,{"value":"215","label":"비합"}
			    	,{"value":"127","label":"아"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"203","label":"책"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"139","label":"재아"}
			    	,{"value":"192","label":"재카기"}
			    	,{"value":"191","label":"재카담"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"041","label":"주"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"453","label":"카경"}
			    	,{"value":"455","label":"재카경"}
			    	,{"value":"213","label":"카구"}
			    	,{"value":"074","label":"카기"}
			    	,{"value":"072","label":"카단"}
			    	,{"value":"073","label":"카담"}
			    	,{"value":"201","label":"카명"}
			    	,{"value":"236","label":"카불"}
			    	,{"value":"454","label":"카소"}
			    	,{"value":"451","label":"카임"}
			    	,{"value":"452","label":"카정"}
			    	,{"value":"071","label":"카합"}
			    	,{"value":"401","label":"카기전"}
			    	,{"value":"411","label":"카확"}
			    	,{"value":"212","label":"카조"}];

		dltCsDvsCd.setJSON( tmpArr );

    } else if (cortCd == "000230" 	//서울가정법원
    	     || cortCd == "000228"	//인천가정법원
    	     || cortCd == "000302"	//수원가정법원
             || cortCd == "000286" 	//대전가정법원
             || cortCd == "000318" 	//대구가정법원
             || cortCd == "000413"	//부산가정법원
             || cortCd == "000477" 	//울산가정법원
             || cortCd == "000515"	//광주가정법원
           	 ) {

        var tmpArr = [{"value":"150","label":"드단"}
			    	,{"value":"151","label":"드합"}
			    	,{"value":"029","label":"너"}
			    	,{"value":"162","label":"느단"}
			    	,{"value":"163","label":"느합"}
			    	,{"value":"024","label":"르"}
			    	,{"value":"152","label":"재드단"}
			    	,{"value":"153","label":"재드합"}
			    	,{"value":"183","label":"재너"}
			    	,{"value":"164","label":"재느단"}
			    	,{"value":"165","label":"재느합"}
			    	,{"value":"060","label":"재르"}
			    	,{"value":"154","label":"준재드단"}
			    	,{"value":"155","label":"준재드합"}
			    	,{"value":"166","label":"준재느단"}
			    	,{"value":"167","label":"준재느합"}
			    	,{"value":"144","label":"준재르"}
			    	,{"value":"023","label":"드"}
			    	,{"value":"059","label":"재드"}
			    	,{"value":"462","label":"후감"}
			    	,{"value":"461","label":"후개"}
			    	,{"value":"463","label":"후기"}
			    	,{"value":"007","label":"라"}
			    	,{"value":"036","label":"루"}
			    	,{"value":"026","label":"브"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"246","label":"정브"}
			    	,{"value":"168","label":"재라"}
			    	,{"value":"188","label":"재루"}
			    	,{"value":"146","label":"재브"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"099","label":"크"}
			    	,{"value":"098","label":"푸"}
			    	,{"value":"510","label":"푸집"}
			    	,{"value":"187","label":"푸초"}
			    	,{"value":"135","label":"버"}
			    	,{"value":"374","label":"재버"}
			    	,{"value":"259","label":"버집"}
			    	,{"value":"444","label":"동버집"}
			    	,{"value":"440","label":"동버"}
			    	,{"value":"445","label":"재동버"}
			    	,{"value":"136","label":"서"}
			    	,{"value":"441","label":"동서"}
			    	,{"value":"446","label":"재동서"}
			    	,{"value":"138","label":"저"}
			    	,{"value":"443","label":"동저"}
			    	,{"value":"436","label":"처"}
			    	,{"value":"439","label":"처집"}
			    	,{"value":"501","label":"동처"}
			    	,{"value":"504","label":"동처집"}
			    	,{"value":"437","label":"커"}
			    	,{"value":"502","label":"동커"}
			    	,{"value":"260","label":"성"}
			    	,{"value":"261","label":"성로"}
			    	,{"value":"262","label":"성모"}
			    	,{"value":"263","label":"성초"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"213","label":"카구"}];

		dltCsDvsCd.setJSON( tmpArr );

    } else if (cortCd == '000229'  //인천가정법원 부천지원
    		 || cortCd == '000303'  //수원가정법원 성남지원
    		 || cortCd == '000304'  //수원가정법원 여주지원
    		 || cortCd == '000305'  //수원가정법원 평택지원
    		 || cortCd == '000322'  //수원가정법원 안산지원
    		 || cortCd == '000306'  //수원가정법원 안양지원
    		 || cortCd == '000292'  //대전가정법원 홍성지원
    		 || cortCd == '000295'  //대전가정법원 공주지원
    		 || cortCd == '000293'  //대전가정법원 논산지원
    		 || cortCd == '000296'  //대전가정법원 서산지원
    		 || cortCd == '000294'  //대전가정법원 천안지원
    		 || cortCd == '000399'  //대구가정법원 안동지원
    		 || cortCd == '000390'  //대구가정법원 경주지원
    		 || cortCd == '000395'  //대구가정법원 포항지원
    		 || cortCd == '000391'  //대구가정법원 김천지원
    		 || cortCd == '000392'  //대구가정법원 상주지원
    		 || cortCd == '000393'  //대구가정법원 의성지원
    		 || cortCd == '000394'  //대구가정법원 영덕지원
    		 || cortCd == '000599'  //광주가정법원 목포지원
    		 || cortCd == '000590'  //광주가정법원 장흥지원
    		 || cortCd == '000591'  //광주가정법원 순천지원
    		 || cortCd == '000592'  //광주가정법원 해남지원
    ) {

        var tmpArr = [{"value":"150","label":"드단"}
			    	,{"value":"151","label":"드합"}
			    	,{"value":"029","label":"너"}
			    	,{"value":"162","label":"느단"}
			    	,{"value":"163","label":"느합"}
			    	,{"value":"152","label":"재드단"}
			    	,{"value":"153","label":"재드합"}
			    	,{"value":"183","label":"재너"}
			    	,{"value":"164","label":"재느단"}
			    	,{"value":"165","label":"재느합"}
			    	,{"value":"154","label":"준재드단"}
			    	,{"value":"155","label":"준재드합"}
			    	,{"value":"166","label":"준재느단"}
			    	,{"value":"167","label":"준재느합"}
			    	,{"value":"023","label":"드"}
			    	,{"value":"059","label":"재드"}
			    	,{"value":"462","label":"후감"}
			    	,{"value":"461","label":"후개"}
			    	,{"value":"463","label":"후기"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"246","label":"정브"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"098","label":"푸"}
			    	,{"value":"510","label":"푸집"}
			    	,{"value":"187","label":"푸초"}
			    	,{"value":"135","label":"버"}
			    	,{"value":"374","label":"재버"}
			    	,{"value":"259","label":"버집"}
			    	,{"value":"444","label":"동버집"}
			    	,{"value":"440","label":"동버"}
			    	,{"value":"445","label":"재동버"}
			    	,{"value":"136","label":"서"}
			    	,{"value":"441","label":"동서"}
			    	,{"value":"446","label":"재동서"}
			    	,{"value":"138","label":"저"}
			    	,{"value":"443","label":"동저"}
			    	,{"value":"436","label":"처"}
			    	,{"value":"439","label":"처집"}
			    	,{"value":"501","label":"동처"}
			    	,{"value":"504","label":"동처집"}
			    	,{"value":"437","label":"커"}
			    	,{"value":"502","label":"동커"}
			    	,{"value":"260","label":"성"}
			    	,{"value":"261","label":"성로"}
			    	,{"value":"262","label":"성모"}
			    	,{"value":"263","label":"성초"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"213","label":"카구"}];

		dltCsDvsCd.setJSON( tmpArr );

    } else if (cortCd == "000210"	//서울중앙지방법원
    		 || cortCd == "000211"	//서울동부지방법원
   			 || cortCd == "000212"	//서울남부지방법원
			 || cortCd == "000213"	//서울북부지방법원
			 || cortCd == "000215"	//서울서부지방법원
    		 ) {

        var tmpArr = [{"value":"001","label":"가단"}
			    	,{"value":"002","label":"가합"}
			    	,{"value":"003","label":"가소"}
			    	,{"value":"004","label":"나"}
			    	,{"value":"021","label":"머"}
			    	,{"value":"050","label":"재가단"}
			    	,{"value":"051","label":"재가합"}
			    	,{"value":"052","label":"재가소"}
			    	,{"value":"053","label":"재나"}
			    	,{"value":"064","label":"재머"}
			    	,{"value":"066","label":"준재가단"}
			    	,{"value":"067","label":"준재가합"}
			    	,{"value":"068","label":"준재가소"}
			    	,{"value":"105","label":"준재나"}
			    	,{"value":"106","label":"준재머"}
			    	,{"value":"013","label":"타경"}
			    	,{"value":"014","label":"타기"}
			    	,{"value":"301","label":"타배"}
			    	,{"value":"300","label":"타인"}
			    	,{"value":"200","label":"타채"}
			    	,{"value":"077","label":"고단"}
			    	,{"value":"075","label":"고합"}
			    	,{"value":"230","label":"고정"}
			    	,{"value":"076","label":"감고"}
			    	,{"value":"350","label":"동고"}
			    	,{"value":"079","label":"노"}
			    	,{"value":"080","label":"감노"}
			    	,{"value":"351","label":"동노"}
			    	,{"value":"380","label":"보고"}
			    	,{"value":"381","label":"보노"}
			    	,{"value":"385","label":"보로"}
			    	,{"value":"384","label":"보초"}
			    	,{"value":"265","label":"전고"}
			    	,{"value":"266","label":"전노"}
			    	,{"value":"264","label":"전로"}
			    	,{"value":"269","label":"전초"}
			    	,{"value":"113","label":"재고단"}
			    	,{"value":"231","label":"재고정"}
			    	,{"value":"112","label":"재고합"}
			    	,{"value":"117","label":"재감고"}
			    	,{"value":"114","label":"재고약"}
			    	,{"value":"115","label":"재노"}
			    	,{"value":"118","label":"재감노"}
			    	,{"value":"204","label":"초적"}
			    	,{"value":"205","label":"초보"}
			    	,{"value":"206","label":"초기"}
			    	,{"value":"235","label":"초사"}
			    	,{"value":"092","label":"감초"}
			    	,{"value":"083","label":"로"}
			    	,{"value":"084","label":"감로"}
			    	,{"value":"087","label":"보"}
			    	,{"value":"093","label":"코"}
			    	,{"value":"091","label":"초"}
			    	,{"value":"354","label":"동초"}
			    	,{"value":"365","label":"초치"}
			    	,{"value":"360","label":"치고"}
			    	,{"value":"361","label":"치노"}
			    	,{"value":"392","label":"재치노"}
			    	,{"value":"366","label":"치로"}
			    	,{"value":"364","label":"치초"}
			    	,{"value":"078","label":"고약"}
			    	//,{"value":"234","label":"고약전"} 	//형사소송 : 전자약식 제외
			    	,{"value":"012","label":"차"}
			    	,{"value":"400","label":"차전"}
			    	,{"value":"069","label":"카공"}
			    	,{"value":"007","label":"라"}
			    	,{"value":"036","label":"루"}
			    	,{"value":"026","label":"브"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"168","label":"재라"}
			    	,{"value":"188","label":"재루"}
			    	,{"value":"146","label":"재브"}
			    	,{"value":"246","label":"정브"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"216","label":"비단"}
			    	,{"value":"215","label":"비합"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"203","label":"책"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"192","label":"재카기"}
			    	,{"value":"191","label":"재카담"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"041","label":"주"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"212","label":"카조"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"008","label":"카"}
			    	,{"value":"453","label":"카경"}
			    	,{"value":"455","label":"재카경"}
			    	,{"value":"213","label":"카구"}
			    	,{"value":"074","label":"카기"}
			    	,{"value":"072","label":"카단"}
			    	,{"value":"073","label":"카담"}
			    	,{"value":"201","label":"카명"}
			    	,{"value":"236","label":"카불"}
			    	,{"value":"454","label":"카소"}
			    	,{"value":"451","label":"카임"}
			    	,{"value":"452","label":"카정"}
			    	,{"value":"071","label":"카합"}
			    	,{"value":"401","label":"카기전"}
			    	,{"value":"411","label":"카확"}
			    	,{"value":"099","label":"크"}
			    	,{"value":"136","label":"서"}
			    	,{"value":"441","label":"동서"}
			    	,{"value":"446","label":"재동서"}
			    	,{"value":"437","label":"커"}
			    	,{"value":"502","label":"동커"}
			    	,{"value":"260","label":"성"}
			    	,{"value":"261","label":"성로"}
			    	,{"value":"262","label":"성모"}
			    	,{"value":"263","label":"성초"}
    				//,{"value":"193","label":"영장"}		//2025-07-22 영장 추가
    				,{"value":"090","label":"조"}];		//2025-07-22 즉결심판 추가

		dltCsDvsCd.setJSON( tmpArr );

    	if(cortCd != "000210") {	//서울중앙지방법원 아닐경우
    		//pspscrn.autoCompleteInsertData(dltCsDvsCd, ["138","저"}
        	var tmpData = [{"value":"138","label":"저"}];
        	dltCsDvsCd.insertJSON(119, tmpData);
    	}


    } else if (cortCd == '000240' //인천지방법원
    		 || cortCd == '000260' //춘천지방법원
    		 || cortCd == '000280' //대전지방법원
    		 || cortCd == '000270' //청주지방법원
    		 || cortCd == '000310' //대구지방법원
    		 || cortCd == '000411' //울산지방법원
    		 || cortCd == '000420' //창원지방법원
    		 || cortCd == '000510' //광주지방법원
    		 || cortCd == '000520' //전주지방법원
    		 || cortCd == '000530' //제주지방법원
    		 ) {

        var tmpArr = [{"value":"001","label":"가단"}
			    	,{"value":"002","label":"가합"}
			    	,{"value":"003","label":"가소"}
			    	,{"value":"004","label":"나"}
			    	,{"value":"021","label":"머"}
			    	,{"value":"050","label":"재가단"}
			    	,{"value":"051","label":"재가합"}
			    	,{"value":"052","label":"재가소"}
			    	,{"value":"053","label":"재나"}
			    	,{"value":"064","label":"재머"}
			    	,{"value":"066","label":"준재가단"}
			    	,{"value":"067","label":"준재가합"}
			    	,{"value":"068","label":"준재가소"}
			    	,{"value":"105","label":"준재나"}
			    	,{"value":"106","label":"준재머"}
			    	,{"value":"194","label":"구단"}
			    	,{"value":"195","label":"구합"}
			    	,{"value":"196","label":"재구단"}
			    	,{"value":"197","label":"재구합"}
			    	,{"value":"140","label":"준재구"}
			    	,{"value":"033","label":"구"}
			    	,{"value":"056","label":"재구"}
			    	,{"value":"013","label":"타경"}
			    	,{"value":"014","label":"타기"}
			    	,{"value":"301","label":"타배"}
			    	,{"value":"300","label":"타인"}
			    	,{"value":"200","label":"타채"}
			    	,{"value":"077","label":"고단"}
			    	,{"value":"075","label":"고합"}
			    	,{"value":"230","label":"고정"}
			    	,{"value":"076","label":"감고"}
			    	,{"value":"350","label":"동고"}
			    	,{"value":"079","label":"노"}
			    	,{"value":"080","label":"감노"}
			    	,{"value":"351","label":"동노"}
			    	,{"value":"380","label":"보고"}
			    	,{"value":"381","label":"보노"}
			    	,{"value":"385","label":"보로"}
			    	,{"value":"384","label":"보초"}
			    	,{"value":"265","label":"전고"}
			    	,{"value":"266","label":"전노"}
			    	,{"value":"264","label":"전로"}
			    	,{"value":"269","label":"전초"}
			    	,{"value":"113","label":"재고단"}
			    	,{"value":"114","label":"재고약"}
			    	,{"value":"231","label":"재고정"}
			    	,{"value":"112","label":"재고합"}
			    	,{"value":"117","label":"재감고"}
			    	,{"value":"115","label":"재노"}
			    	,{"value":"118","label":"재감노"}
			    	,{"value":"204","label":"초적"}
			    	,{"value":"205","label":"초보"}
			    	,{"value":"206","label":"초기"}
			    	,{"value":"235","label":"초사"}
			    	,{"value":"365","label":"초치"}
			    	,{"value":"360","label":"치고"}
			    	,{"value":"361","label":"치노"}
			    	,{"value":"392","label":"재치노"}
			    	,{"value":"366","label":"치로"}
			    	,{"value":"364","label":"치초"}
			    	,{"value":"092","label":"감초"}
			    	,{"value":"083","label":"로"}
			    	,{"value":"084","label":"감로"}
			    	,{"value":"087","label":"보"}
			    	,{"value":"093","label":"코"}
			    	,{"value":"091","label":"초"}
			    	,{"value":"354","label":"동초"}
			    	,{"value":"078","label":"고약"}
			    	//,{"value":"234","label":"고약전"} 	//형사소송 : 전자약식 제외
			    	,{"value":"150","label":"드단"}
			    	,{"value":"151","label":"드합"}
			    	,{"value":"029","label":"너"}
			    	,{"value":"162","label":"느단"}
			    	,{"value":"163","label":"느합"}
			    	,{"value":"024","label":"르"}
			    	,{"value":"152","label":"재드단"}
			    	,{"value":"153","label":"재드합"}
			    	,{"value":"183","label":"재너"}
			    	,{"value":"164","label":"재느단"}
			    	,{"value":"165","label":"재느합"}
			    	,{"value":"060","label":"재르"}
			    	,{"value":"154","label":"준재드단"}
			    	,{"value":"155","label":"준재드합"}
			    	,{"value":"166","label":"준재느단"}
			    	,{"value":"167","label":"준재느합"}
			    	,{"value":"144","label":"준재르"}
			    	,{"value":"023","label":"드"}
			    	,{"value":"059","label":"재드"}
			    	,{"value":"462","label":"후감"}
			    	,{"value":"461","label":"후개"}
			    	,{"value":"463","label":"후기"}
			    	,{"value":"012","label":"차"}
			    	,{"value":"400","label":"차전"}
			    	,{"value":"069","label":"카공"}
			    	,{"value":"007","label":"라"}
			    	,{"value":"036","label":"루"}
			    	,{"value":"026","label":"브"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"168","label":"재라"}
			    	,{"value":"188","label":"재루"}
			    	,{"value":"146","label":"재브"}
			    	,{"value":"246","label":"정브"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"212","label":"카조"}
			    	,{"value":"253","label":"개회"}
			    	,{"value":"254","label":"개확"}
			    	,{"value":"255","label":"개보"}
			    	,{"value":"290","label":"개기"}
			    	,{"value":"302","label":"간회단"}
			    	,{"value":"291","label":"회단"}
			    	,{"value":"303","label":"간회합"}
			    	,{"value":"292","label":"회합"}
			    	,{"value":"293","label":"회확"}
			    	,{"value":"294","label":"회기"}
			    	,{"value":"295","label":"하확"}
			    	,{"value":"296","label":"하기"}
			    	,{"value":"210","label":"하단"}
			    	,{"value":"209","label":"하합"}
			    	,{"value":"214","label":"하면"}
			    	,{"value":"297","label":"국승"}
			    	,{"value":"298","label":"국지"}
			    	,{"value":"216","label":"비단"}
			    	,{"value":"215","label":"비합"}
			    	,{"value":"127","label":"아"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"203","label":"책"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"139","label":"재아"}
			    	,{"value":"192","label":"재카기"}
			    	,{"value":"191","label":"재카담"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"041","label":"주"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"099","label":"크"}
			    	,{"value":"098","label":"푸"}
			    	,{"value":"510","label":"푸집"}
			    	,{"value":"187","label":"푸초"}
			    	,{"value":"135","label":"버"}
			    	,{"value":"374","label":"재버"}
			    	,{"value":"259","label":"버집"}
			    	,{"value":"444","label":"동버집"}
			    	,{"value":"440","label":"동버"}
			    	,{"value":"445","label":"재동버"}
			    	,{"value":"136","label":"서"}
			    	,{"value":"441","label":"동서"}
			    	,{"value":"446","label":"재동서"}
			    	,{"value":"138","label":"저"}
			    	,{"value":"443","label":"동저"}
			    	,{"value":"436","label":"처"}
			    	,{"value":"439","label":"처집"}
			    	,{"value":"501","label":"동처"}
			    	,{"value":"504","label":"동처집"}
			    	,{"value":"437","label":"커"}
			    	,{"value":"502","label":"동커"}
			    	,{"value":"260","label":"성"}
			    	,{"value":"261","label":"성로"}
			    	,{"value":"262","label":"성모"}
			    	,{"value":"263","label":"성초"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"008","label":"카"}
			    	,{"value":"453","label":"카경"}
			    	,{"value":"455","label":"재카경"}
			    	,{"value":"213","label":"카구"}
			    	,{"value":"074","label":"카기"}
			    	,{"value":"072","label":"카단"}
			    	,{"value":"073","label":"카담"}
			    	,{"value":"201","label":"카명"}
			    	,{"value":"236","label":"카불"}
			    	,{"value":"454","label":"카소"}
			    	,{"value":"451","label":"카임"}
			    	,{"value":"452","label":"카정"}
			    	,{"value":"071","label":"카합"}
			    	,{"value":"401","label":"카기전"}
			    	,{"value":"411","label":"카확"}
					//,{"value":"193","label":"영장"}		//2025-07-22 영장 추가
    				,{"value":"090","label":"조"}];		//2025-07-22 즉결심판 추가

		dltCsDvsCd.setJSON( tmpArr );

    } else if (cortCd == "000250"	//수원지방법원
    		 || cortCd == "000410"	//부산지방법원
   			) {

        var tmpArr = [{"value":"001","label":"가단"}
			    	,{"value":"002","label":"가합"}
			    	,{"value":"003","label":"가소"}
			    	,{"value":"004","label":"나"}
			    	,{"value":"021","label":"머"}
			    	,{"value":"050","label":"재가단"}
			    	,{"value":"051","label":"재가합"}
			    	,{"value":"052","label":"재가소"}
			    	,{"value":"053","label":"재나"}
			    	,{"value":"064","label":"재머"}
			    	,{"value":"066","label":"준재가단"}
			    	,{"value":"067","label":"준재가합"}
			    	,{"value":"068","label":"준재가소"}
			    	,{"value":"105","label":"준재나"}
			    	,{"value":"106","label":"준재머"}
			    	,{"value":"194","label":"구단"}
			    	,{"value":"195","label":"구합"}
			    	,{"value":"196","label":"재구단"}
			    	,{"value":"197","label":"재구합"}
			    	,{"value":"140","label":"준재구"}
			    	,{"value":"033","label":"구"}
			    	,{"value":"056","label":"재구"}
			    	,{"value":"013","label":"타경"}
			    	,{"value":"014","label":"타기"}
			    	,{"value":"301","label":"타배"}
			    	,{"value":"300","label":"타인"}
			    	,{"value":"200","label":"타채"}
			    	,{"value":"077","label":"고단"}
			    	,{"value":"075","label":"고합"}
			    	,{"value":"230","label":"고정"}
			    	,{"value":"076","label":"감고"}
			    	,{"value":"350","label":"동고"}
			    	,{"value":"079","label":"노"}
			    	,{"value":"080","label":"감노"}
			    	,{"value":"351","label":"동노"}
			    	,{"value":"380","label":"보고"}
			    	,{"value":"381","label":"보노"}
			    	,{"value":"385","label":"보로"}
			    	,{"value":"384","label":"보초"}
			    	,{"value":"265","label":"전고"}
			    	,{"value":"266","label":"전노"}
			    	,{"value":"264","label":"전로"}
			    	,{"value":"269","label":"전초"}
			    	,{"value":"113","label":"재고단"}
			    	,{"value":"114","label":"재고약"}
			    	,{"value":"231","label":"재고정"}
			    	,{"value":"112","label":"재고합"}
			    	,{"value":"117","label":"재감고"}
			    	,{"value":"115","label":"재노"}
			    	,{"value":"118","label":"재감노"}
			    	,{"value":"204","label":"초적"}
			    	,{"value":"205","label":"초보"}
			    	,{"value":"206","label":"초기"}
			    	,{"value":"235","label":"초사"}
			    	,{"value":"365","label":"초치"}
			    	,{"value":"360","label":"치고"}
			    	,{"value":"361","label":"치노"}
			    	,{"value":"392","label":"재치노"}
			    	,{"value":"366","label":"치로"}
			    	,{"value":"364","label":"치초"}
			    	,{"value":"092","label":"감초"}
			    	,{"value":"083","label":"로"}
			    	,{"value":"084","label":"감로"}
			    	,{"value":"087","label":"보"}
			    	,{"value":"093","label":"코"}
			    	,{"value":"091","label":"초"}
			    	,{"value":"354","label":"동초"}
			    	,{"value":"078","label":"고약"}
			    	//,{"value":"234","label":"고약전"} 	//형사소송 : 전자약식 제외
			    	,{"value":"150","label":"드단"}
			    	,{"value":"151","label":"드합"}
			    	,{"value":"029","label":"너"}
			    	,{"value":"162","label":"느단"}
			    	,{"value":"163","label":"느합"}
			    	,{"value":"024","label":"르"}
			    	,{"value":"152","label":"재드단"}
			    	,{"value":"153","label":"재드합"}
			    	,{"value":"183","label":"재너"}
			    	,{"value":"164","label":"재느단"}
			    	,{"value":"165","label":"재느합"}
			    	,{"value":"060","label":"재르"}
			    	,{"value":"154","label":"준재드단"}
			    	,{"value":"155","label":"준재드합"}
			    	,{"value":"166","label":"준재느단"}
			    	,{"value":"167","label":"준재느합"}
			    	,{"value":"144","label":"준재르"}
			    	,{"value":"023","label":"드"}
			    	,{"value":"059","label":"재드"}
			    	,{"value":"462","label":"후감"}
			    	,{"value":"461","label":"후개"}
			    	,{"value":"463","label":"후기"}
			    	,{"value":"012","label":"차"}
			    	,{"value":"400","label":"차전"}
			    	,{"value":"069","label":"카공"}
			    	,{"value":"007","label":"라"}
			    	,{"value":"036","label":"루"}
			    	,{"value":"026","label":"브"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"168","label":"재라"}
			    	,{"value":"188","label":"재루"}
			    	,{"value":"146","label":"재브"}
			    	,{"value":"246","label":"정브"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"212","label":"카조"}
			    	,{"value":"216","label":"비단"}
			    	,{"value":"215","label":"비합"}
			    	,{"value":"127","label":"아"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"203","label":"책"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"139","label":"재아"}
			    	,{"value":"192","label":"재카기"}
			    	,{"value":"191","label":"재카담"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"041","label":"주"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"099","label":"크"}
			    	,{"value":"098","label":"푸"}
			    	,{"value":"510","label":"푸집"}
			    	,{"value":"187","label":"푸초"}
			    	,{"value":"135","label":"버"}
			    	,{"value":"374","label":"재버"}
			    	,{"value":"259","label":"버집"}
			    	,{"value":"444","label":"동버집"}
			    	,{"value":"440","label":"동버"}
			    	,{"value":"445","label":"재동버"}
			    	,{"value":"136","label":"서"}
			    	,{"value":"441","label":"동서"}
			    	,{"value":"446","label":"재동서"}
			    	,{"value":"138","label":"저"}
			    	,{"value":"443","label":"동저"}
			    	,{"value":"436","label":"처"}
			    	,{"value":"439","label":"처집"}
			    	,{"value":"501","label":"동처"}
			    	,{"value":"504","label":"동처집"}
			    	,{"value":"437","label":"커"}
			    	,{"value":"502","label":"동커"}
			    	,{"value":"260","label":"성"}
			    	,{"value":"261","label":"성로"}
			    	,{"value":"262","label":"성모"}
			    	,{"value":"263","label":"성초"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"008","label":"카"}
			    	,{"value":"453","label":"카경"}
			    	,{"value":"455","label":"재카경"}
			    	,{"value":"213","label":"카구"}
			    	,{"value":"074","label":"카기"}
			    	,{"value":"072","label":"카단"}
			    	,{"value":"073","label":"카담"}
			    	,{"value":"201","label":"카명"}
			    	,{"value":"236","label":"카불"}
			    	,{"value":"454","label":"카소"}
			    	,{"value":"451","label":"카임"}
			    	,{"value":"452","label":"카정"}
			    	,{"value":"071","label":"카합"}
			    	,{"value":"401","label":"카기전"}
			    	,{"value":"411","label":"카확"}
					//,{"value":"193","label":"영장"}		//2025-07-22 영장 추가
					,{"value":"090","label":"조"}];		//2025-07-22 즉결심판 추가

		dltCsDvsCd.setJSON( tmpArr );

    } else if (cortCd == "000214") {	//의정부지방법원

        var tmpArr = [{"value":"001","label":"가단"}
			    	,{"value":"002","label":"가합"}
			    	,{"value":"003","label":"가소"}
			    	,{"value":"004","label":"나"}
			    	,{"value":"083","label":"로"}
			    	,{"value":"021","label":"머"}
			    	,{"value":"050","label":"재가단"}
			    	,{"value":"051","label":"재가합"}
			    	,{"value":"052","label":"재가소"}
			    	,{"value":"053","label":"재나"}
			    	,{"value":"064","label":"재머"}
			    	,{"value":"066","label":"준재가단"}
			    	,{"value":"067","label":"준재가합"}
			    	,{"value":"068","label":"준재가소"}
			    	,{"value":"105","label":"준재나"}
			    	,{"value":"106","label":"준재머"}
			    	,{"value":"194","label":"구단"}
			    	,{"value":"195","label":"구합"}
			    	,{"value":"056","label":"재구"}
			    	,{"value":"196","label":"재구단"}
			    	,{"value":"197","label":"재구합"}
			    	,{"value":"140","label":"준재구"}
			    	,{"value":"013","label":"타경"}
			    	,{"value":"014","label":"타기"}
			    	,{"value":"301","label":"타배"}
			    	,{"value":"300","label":"타인"}
			    	,{"value":"200","label":"타채"}
			    	,{"value":"077","label":"고단"}
			    	,{"value":"075","label":"고합"}
			    	,{"value":"230","label":"고정"}
			    	,{"value":"076","label":"감고"}
			    	,{"value":"350","label":"동고"}
			    	,{"value":"079","label":"노"}
			    	,{"value":"351","label":"동노"}
			    	,{"value":"087","label":"보"}
			    	,{"value":"380","label":"보고"}
			    	,{"value":"381","label":"보노"}
			    	,{"value":"385","label":"보로"}
			    	,{"value":"384","label":"보초"}
			    	,{"value":"265","label":"전고"}
			    	,{"value":"266","label":"전노"}
			    	,{"value":"264","label":"전로"}
			    	,{"value":"269","label":"전초"}
			    	,{"value":"113","label":"재고단"}
			    	,{"value":"114","label":"재고약"}
			    	,{"value":"231","label":"재고정"}
			    	,{"value":"112","label":"재고합"}
			    	,{"value":"117","label":"재감고"}
			    	,{"value":"115","label":"재노"}
			    	,{"value":"204","label":"초적"}
			    	,{"value":"205","label":"초보"}
			    	,{"value":"206","label":"초기"}
			    	,{"value":"235","label":"초사"}
			    	,{"value":"092","label":"감초"}
			    	,{"value":"093","label":"코"}
			    	,{"value":"091","label":"초"}
			    	,{"value":"354","label":"동초"}
			    	,{"value":"365","label":"초치"}
			    	,{"value":"360","label":"치고"}
			    	,{"value":"361","label":"치노"}
			    	,{"value":"392","label":"재치노"}
			    	,{"value":"364","label":"치초"}
			    	,{"value":"078","label":"고약"}
			    	//,{"value":"234","label":"고약전"} 	//형사소송 : 전자약식 제외
			    	,{"value":"150","label":"드단"}
			    	,{"value":"151","label":"드합"}
			    	,{"value":"029","label":"너"}
			    	,{"value":"162","label":"느단"}
			    	,{"value":"163","label":"느합"}
			    	,{"value":"023","label":"드"}
			    	,{"value":"024","label":"르"}
			    	,{"value":"152","label":"재드단"}
			    	,{"value":"153","label":"재드합"}
			    	,{"value":"183","label":"재너"}
			    	,{"value":"164","label":"재느단"}
			    	,{"value":"165","label":"재느합"}
			    	,{"value":"154","label":"준재드단"}
			    	,{"value":"155","label":"준재드합"}
			    	,{"value":"166","label":"준재느단"}
			    	,{"value":"167","label":"준재느합"}
			    	,{"value":"059","label":"재드"}
			    	,{"value":"462","label":"후감"}
			    	,{"value":"461","label":"후개"}
			    	,{"value":"463","label":"후기"}
			    	,{"value":"012","label":"차"}
			    	,{"value":"400","label":"차전"}
			    	,{"value":"069","label":"카공"}
			    	,{"value":"007","label":"라"}
			    	,{"value":"036","label":"루"}
			    	,{"value":"026","label":"브"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"168","label":"재라"}
			    	,{"value":"188","label":"재루"}
			    	,{"value":"146","label":"재브"}
			    	,{"value":"246","label":"정브"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"212","label":"카조"}
			    	,{"value":"253","label":"개회"}
			    	,{"value":"254","label":"개확"}
			    	,{"value":"255","label":"개보"}
			    	,{"value":"290","label":"개기"}
			    	,{"value":"302","label":"간회단"}
			    	,{"value":"291","label":"회단"}
			    	,{"value":"303","label":"간회합"}
			    	,{"value":"292","label":"회합"}
			    	,{"value":"293","label":"회확"}
			    	,{"value":"294","label":"회기"}
			    	,{"value":"295","label":"하확"}
			    	,{"value":"296","label":"하기"}
			    	,{"value":"210","label":"하단"}
			    	,{"value":"209","label":"하합"}
			    	,{"value":"214","label":"하면"}
			    	,{"value":"297","label":"국승"}
			    	,{"value":"298","label":"국지"}
			    	,{"value":"216","label":"비단"}
			    	,{"value":"215","label":"비합"}
			    	,{"value":"127","label":"아"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"203","label":"책"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"139","label":"재아"}
			    	,{"value":"192","label":"재카기"}
			    	,{"value":"191","label":"재카담"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"041","label":"주"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"099","label":"크"}
			    	,{"value":"098","label":"푸"}
			    	,{"value":"510","label":"푸집"}
			    	,{"value":"187","label":"푸초"}
			    	,{"value":"135","label":"버"}
			    	,{"value":"374","label":"재버"}
			    	,{"value":"259","label":"버집"}
			    	,{"value":"444","label":"동버집"}
			    	,{"value":"440","label":"동버"}
			    	,{"value":"445","label":"재동버"}
			    	,{"value":"136","label":"서"}
			    	,{"value":"441","label":"동서"}
			    	,{"value":"446","label":"재동서"}
			    	,{"value":"138","label":"저"}
			    	,{"value":"443","label":"동저"}
			    	,{"value":"436","label":"처"}
			    	,{"value":"439","label":"처집"}
			    	,{"value":"501","label":"동처"}
			    	,{"value":"504","label":"동처집"}
			    	,{"value":"437","label":"커"}
			    	,{"value":"502","label":"동커"}
			    	,{"value":"260","label":"성"}
			    	,{"value":"261","label":"성로"}
			    	,{"value":"262","label":"성모"}
			    	,{"value":"263","label":"성초"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"008","label":"카"}
			    	,{"value":"453","label":"카경"}
			    	,{"value":"455","label":"재카경"}
			    	,{"value":"213","label":"카구"}
			    	,{"value":"074","label":"카기"}
			    	,{"value":"072","label":"카단"}
			    	,{"value":"073","label":"카담"}
			    	,{"value":"201","label":"카명"}
			    	,{"value":"236","label":"카불"}
			    	,{"value":"454","label":"카소"}
			    	,{"value":"451","label":"카임"}
			    	,{"value":"452","label":"카정"}
			    	,{"value":"071","label":"카합"}
			    	,{"value":"401","label":"카기전"}
			    	,{"value":"411","label":"카확"}
					//,{"value":"193","label":"영장"}		//2025-07-22 영장 추가
					,{"value":"090","label":"조"}];		//2025-07-22 즉결심판 추가

		dltCsDvsCd.setJSON( tmpArr );

    } else if (cortCd == "000261") {	//강릉지원

        var tmpArr = [{"value":"001","label":"가단"}
			    	,{"value":"002","label":"가합"}
			    	,{"value":"003","label":"가소"}
			    	,{"value":"004","label":"나"}
			    	,{"value":"021","label":"머"}
			    	,{"value":"050","label":"재가단"}
			    	,{"value":"051","label":"재가합"}
			    	,{"value":"052","label":"재가소"}
			    	,{"value":"053","label":"재나"}
			    	,{"value":"064","label":"재머"}
			    	,{"value":"066","label":"준재가단"}
			    	,{"value":"067","label":"준재가합"}
			    	,{"value":"068","label":"준재가소"}
			    	,{"value":"105","label":"준재나"}
			    	,{"value":"106","label":"준재머"}
			    	,{"value":"194","label":"구단"}
			    	,{"value":"195","label":"구합"}
			    	,{"value":"196","label":"재구단"}
			    	,{"value":"197","label":"재구합"}
			    	,{"value":"013","label":"타경"}
			    	,{"value":"014","label":"타기"}
			    	,{"value":"301","label":"타배"}
			    	,{"value":"300","label":"타인"}
			    	,{"value":"200","label":"타채"}
			    	,{"value":"077","label":"고단"}
			    	,{"value":"075","label":"고합"}
			    	,{"value":"230","label":"고정"}
			    	,{"value":"076","label":"감고"}
			    	,{"value":"350","label":"동고"}
			    	,{"value":"079","label":"노"}
			    	,{"value":"080","label":"감노"}
			    	,{"value":"351","label":"동노"}
			    	,{"value":"380","label":"보고"}
			    	,{"value":"381","label":"보노"}
			    	,{"value":"385","label":"보로"}
			    	,{"value":"384","label":"보초"}
			    	,{"value":"265","label":"전고"}
			    	,{"value":"266","label":"전노"}
			    	,{"value":"264","label":"전로"}
			    	,{"value":"269","label":"전초"}
			    	,{"value":"113","label":"재고단"}
			    	,{"value":"114","label":"재고약"}
			    	,{"value":"231","label":"재고정"}
			    	,{"value":"112","label":"재고합"}
			    	,{"value":"117","label":"재감고"}
			    	,{"value":"115","label":"재노"}
			    	,{"value":"118","label":"재감노"}
			    	,{"value":"204","label":"초적"}
			    	,{"value":"205","label":"초보"}
			    	,{"value":"206","label":"초기"}
			    	,{"value":"235","label":"초사"}
			    	,{"value":"092","label":"감초"}
			    	,{"value":"083","label":"로"}
			    	,{"value":"084","label":"감로"}
			    	,{"value":"087","label":"보"}
			    	,{"value":"093","label":"코"}
			    	,{"value":"091","label":"초"}
			    	,{"value":"354","label":"동초"}
			    	,{"value":"365","label":"초치"}
			    	,{"value":"360","label":"치고"}
			    	,{"value":"361","label":"치노"}
			    	,{"value":"392","label":"재치노"}
			    	,{"value":"366","label":"치로"}
			    	,{"value":"364","label":"치초"}
			    	,{"value":"078","label":"고약"}
			    	//,{"value":"234","label":"고약전"} 	//형사소송 : 전자약식 제외
			    	,{"value":"150","label":"드단"}
			    	,{"value":"151","label":"드합"}
			    	,{"value":"029","label":"너"}
			    	,{"value":"162","label":"느단"}
			    	,{"value":"163","label":"느합"}
			    	,{"value":"024","label":"르"}
			    	,{"value":"152","label":"재드단"}
			    	,{"value":"153","label":"재드합"}
			    	,{"value":"183","label":"재너"}
			    	,{"value":"164","label":"재느단"}
			    	,{"value":"165","label":"재느합"}
			    	,{"value":"060","label":"재르"}
			    	,{"value":"154","label":"준재드단"}
			    	,{"value":"155","label":"준재드합"}
			    	,{"value":"166","label":"준재느단"}
			    	,{"value":"167","label":"준재느합"}
			    	,{"value":"144","label":"준재르"}
			    	,{"value":"023","label":"드"}
			    	,{"value":"059","label":"재드"}
			    	,{"value":"462","label":"후감"}
			    	,{"value":"461","label":"후개"}
			    	,{"value":"463","label":"후기"}
			    	,{"value":"012","label":"차"}
			    	,{"value":"400","label":"차전"}
			    	,{"value":"069","label":"카공"}
			    	,{"value":"007","label":"라"}
			    	,{"value":"036","label":"루"}
			    	,{"value":"026","label":"브"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"168","label":"재라"}
			    	,{"value":"188","label":"재루"}
			    	,{"value":"146","label":"재브"}
			    	,{"value":"246","label":"정브"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"212","label":"카조"}
			    	,{"value":"290","label":"개기"}
			    	,{"value":"255","label":"개보"}
			    	,{"value":"254","label":"개확"}
			    	,{"value":"253","label":"개회"}
			    	,{"value":"210","label":"하단"}
			    	,{"value":"214","label":"하면"}
			    	,{"value":"135","label":"버"}
			    	,{"value":"374","label":"재버"}
			    	,{"value":"259","label":"버집"}
			    	,{"value":"444","label":"동버집"}
			    	,{"value":"440","label":"동버"}
			    	,{"value":"445","label":"재동버"}
			    	,{"value":"136","label":"서"}
			    	,{"value":"441","label":"동서"}
			    	,{"value":"446","label":"재동서"}
			    	,{"value":"138","label":"저"}
			    	,{"value":"443","label":"동저"}
			    	,{"value":"436","label":"처"}
			    	,{"value":"439","label":"처집"}
			    	,{"value":"501","label":"동처"}
			    	,{"value":"504","label":"동처집"}
			    	,{"value":"437","label":"커"}
			    	,{"value":"502","label":"동커"}
			    	,{"value":"260","label":"성"}
			    	,{"value":"261","label":"성로"}
			    	,{"value":"262","label":"성모"}
			    	,{"value":"263","label":"성초"}
			    	,{"value":"216","label":"비단"}
			    	,{"value":"215","label":"비합"}
			    	,{"value":"127","label":"아"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"203","label":"책"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"139","label":"재아"}
			    	,{"value":"192","label":"재카기"}
			    	,{"value":"191","label":"재카담"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"041","label":"주"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"008","label":"카"}
			    	,{"value":"453","label":"카경"}
			    	,{"value":"455","label":"재카경"}
			    	,{"value":"213","label":"카구"}
			    	,{"value":"074","label":"카기"}
			    	,{"value":"072","label":"카단"}
			    	,{"value":"073","label":"카담"}
			    	,{"value":"201","label":"카명"}
			    	,{"value":"236","label":"카불"}
			    	,{"value":"454","label":"카소"}
			    	,{"value":"451","label":"카임"}
			    	,{"value":"452","label":"카정"}
			    	,{"value":"071","label":"카합"}
			    	,{"value":"401","label":"카기전"}
			    	,{"value":"411","label":"카확"}
					//,{"value":"193","label":"영장"}		//2025-07-22 영장 추가
					,{"value":"090","label":"조"}];		//2025-07-22 즉결심판 추가

		dltCsDvsCd.setJSON( tmpArr );

    // As-Is 양구군법원, 하시시법원 없음.
    } else if (cortCd =='261845' //	삼척시법원
    		|| cortCd == '261846' //	동해시법원
    		|| cortCd == '264851' //	정선군법원
    		|| cortCd == '264853' //	평창군법원
    		|| cortCd == '214801' //	파주시법원
    		|| cortCd == '214802' //	포천시법원
    		|| cortCd == '214808' //	동두천시법원
    		|| cortCd == '214803' //	가평군법원
    		|| cortCd == '214805' //	연천군법원
    		|| cortCd == '214806' //	철원군법원
    		|| cortCd == '240812' //	김포시법원
    		|| cortCd == '240811' //	강화군법원
    		|| cortCd == '250823' //	용인시법원
    		|| cortCd == '250824' //	오산시법원
    		|| cortCd == '250825' //	광명시법원
    		|| cortCd == '250821' //	안성시법원
    		|| cortCd == '251827' //	광주시법원
    		|| cortCd == '252828' //	양평군법원
    		|| cortCd == '252829' //	이천시법원
    		|| cortCd == '260842' //	홍천군법원
    		|| cortCd == '264852' //	태백시법원
    		|| cortCd == '530991' //	서귀포시법원
    		|| cortCd == '262847' //	횡성군법원
    		|| cortCd == '260841' //	인제군법원
    		|| cortCd == '260844' //	화천군법원
    		|| cortCd == '263848' //	고성군법원
    		|| cortCd == '263849' //	양양군법원
    		|| cortCd == '280872' //	금산군법원
    		|| cortCd == '280871' //	세종특별자치시법원
    		|| cortCd == '281874' //	보령시법원
    		|| cortCd == '281873' //	서천군법원
    		|| cortCd == '281875' //	예산군법원
    		|| cortCd == '283877' //	아산시법원
    		|| cortCd == '285879' //	태안군법원
    		|| cortCd == '285881' //	당진시법원
    		|| cortCd == '282876' //	부여군법원
    		|| cortCd == '284878' //	청양군법원
    		|| cortCd == '270863' //	진천군법원
    		|| cortCd == '270861' //	보은군법원
    		|| cortCd == '272865' //	단양군법원
    		|| cortCd == '271864' //	음성군법원
    		|| cortCd == '273866' //	옥천군법원
    		|| cortCd == '270862' //	괴산군법원
    		|| cortCd == '310895' //	경산시법원
    		|| cortCd == '310893' //	칠곡군법원
    		|| cortCd == '310891' //	청도군법원
    		|| cortCd == '310892' //	영천시법원
    		|| cortCd == '310894' //	성주군법원
    		|| cortCd == '310896' //	고령군법원
    		|| cortCd == '311897' //	영주시법원
    		|| cortCd == '311898' //	봉화군법원
    		|| cortCd == '313901' //	구미시법원
    		|| cortCd == '314903' //	문경시법원
    		|| cortCd == '314902' //	예천군법원
    		|| cortCd == '315904' //	청송군법원
    		|| cortCd == '315905' //	군위군법원
    		|| cortCd == '316906' //	울진군법원
    		|| cortCd == '316907' //	영양군법원
    		|| cortCd == '411911' //	양산시법원
    		|| cortCd == '420922' //	창원남부시법원
    		|| cortCd == '420923' //	김해시법원
    		|| cortCd == '420921' //	함안군법원
    		|| cortCd == '420924' //	의령군법원
    		|| cortCd == '421927' //	사천시법원
    		|| cortCd == '421928' //	남해군법원
    		|| cortCd == '421926' //	하동군법원
    		|| cortCd == '422931' //	거제시법원
    		|| cortCd == '422932' //	고성군법원(경)
    		|| cortCd == '423933' //	창녕군법원
    		|| cortCd == '424934' //	합천군법원
    		|| cortCd == '424935' //	함양군법원
    		|| cortCd == '421929' //	산청군법원
    		|| cortCd == '510946' //	담양군법원
    		|| cortCd == '511947' //	함평군법원
    		|| cortCd == '512951' //	강진군법원
    		|| cortCd == '513955' //	구례군법원
    		|| cortCd == '510942' //	영광군법원
    		|| cortCd == '510943' //	나주시법원
    		|| cortCd == '510944' //	장성군법원
    		|| cortCd == '510945' //	화순군법원
    		|| cortCd == '510941' //	곡성군법원
    		|| cortCd == '513956' //	광양시법원
    		|| cortCd == '513953' //	고흥군법원
    		|| cortCd == '513954' //	여수시법원
    		|| cortCd == '513952' //	보성군법원
    		|| cortCd == '511949' //	무안군법원
    		|| cortCd == '511948' //	영암군법원
    		|| cortCd == '514958' //	완도군법원
    		|| cortCd == '514959' //	진도군법원
    		|| cortCd == '520971' //	진안군법원
    		|| cortCd == '520972' //	김제시법원
    		|| cortCd == '520973' //	무주군법원
    		|| cortCd == '520974' //	임실군법원
    		|| cortCd == '521975' //	익산시법원
    		|| cortCd == '522976' //	부안군법원
    		|| cortCd == '522977' //	고창군법원
    		|| cortCd == '523978' //	장수군법원
    		|| cortCd == '523979' //	순창군법원
    		) {

        var tmpArr = [{"value":"001","label":"가단"}
			    	,{"value":"003","label":"가소"}
			    	,{"value":"021","label":"머"}
			    	,{"value":"052","label":"재가소"}
			    	,{"value":"064","label":"재머"}
			    	,{"value":"068","label":"준재가소"}
			    	,{"value":"106","label":"준재머"}
			    	,{"value":"012","label":"차"}
			    	,{"value":"400","label":"차전"}
			    	,{"value":"453","label":"카경"}
			    	,{"value":"455","label":"재카경"}
			    	,{"value":"213","label":"카구"}
			    	,{"value":"074","label":"카기"}
			    	,{"value":"401","label":"카기전"}
			    	,{"value":"072","label":"카단"}
			    	,{"value":"073","label":"카담"}
			    	,{"value":"454","label":"카소"}
			    	,{"value":"451","label":"카임"}
			    	,{"value":"452","label":"카정"}
			    	,{"value":"411","label":"카확"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"203","label":"책"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"192","label":"재카기"}
			    	,{"value":"191","label":"재카담"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
    				,{"value":"090","label":"조"}];		//2025-07-22 즉결심판 추가

		dltCsDvsCd.setJSON( tmpArr );

    } else if (cortCd == "000110") { // 법원행정처

    	var tmpArr = [{"value":"320","label":"행심"}];
		dltCsDvsCd.setJSON( tmpArr );

    } else { // 지원

    	var tmpArr = [{"value":"001","label":"가단"}
			    	,{"value":"002","label":"가합"}
			    	,{"value":"003","label":"가소"}
			    	,{"value":"004","label":"나"}
			    	,{"value":"021","label":"머"}
			    	,{"value":"050","label":"재가단"}
			    	,{"value":"051","label":"재가합"}
			    	,{"value":"052","label":"재가소"}
			    	,{"value":"064","label":"재머"}
			    	,{"value":"066","label":"준재가단"}
			    	,{"value":"067","label":"준재가합"}
			    	,{"value":"068","label":"준재가소"}
			    	,{"value":"106","label":"준재머"}
			    	,{"value":"013","label":"타경"}
			    	,{"value":"014","label":"타기"}
			    	,{"value":"301","label":"타배"}
			    	,{"value":"300","label":"타인"}
			    	,{"value":"200","label":"타채"}
			    	,{"value":"077","label":"고단"}
			    	,{"value":"075","label":"고합"}
			    	,{"value":"230","label":"고정"}
			    	,{"value":"076","label":"감고"}
			    	,{"value":"350","label":"동고"}
			    	,{"value":"079","label":"노"}
			    	,{"value":"351","label":"동노"}
			    	,{"value":"087","label":"보"}
			    	,{"value":"380","label":"보고"}
			    	,{"value":"381","label":"보노"}
			    	,{"value":"385","label":"보로"}
			    	,{"value":"384","label":"보초"}
			    	,{"value":"265","label":"전고"}
			    	,{"value":"266","label":"전노"}
			    	,{"value":"264","label":"전로"}
			    	,{"value":"269","label":"전초"}
			    	,{"value":"113","label":"재고단"}
			    	,{"value":"114","label":"재고약"}
			    	,{"value":"231","label":"재고정"}
			    	,{"value":"112","label":"재고합"}
			    	,{"value":"117","label":"재감고"}
			    	,{"value":"204","label":"초적"}
			    	,{"value":"205","label":"초보"}
			    	,{"value":"206","label":"초기"}
			    	,{"value":"235","label":"초사"}
			    	,{"value":"092","label":"감초"}
			    	,{"value":"093","label":"코"}
			    	,{"value":"091","label":"초"}
			    	,{"value":"354","label":"동초"}
			    	,{"value":"365","label":"초치"}
			    	,{"value":"360","label":"치고"}
			    	,{"value":"364","label":"치초"}
			    	,{"value":"078","label":"고약"}
			    	//,{"value":"234","label":"고약전"} 	//형사소송 : 전자약식 제외
			    	,{"value":"150","label":"드단"}
			    	,{"value":"151","label":"드합"}
			    	,{"value":"029","label":"너"}
			    	,{"value":"162","label":"느단"}
			    	,{"value":"163","label":"느합"}
			    	,{"value":"152","label":"재드단"}
			    	,{"value":"153","label":"재드합"}
			    	,{"value":"183","label":"재너"}
			    	,{"value":"164","label":"재느단"}
			    	,{"value":"165","label":"재느합"}
			    	,{"value":"154","label":"준재드단"}
			    	,{"value":"155","label":"준재드합"}
			    	,{"value":"166","label":"준재느단"}
			    	,{"value":"167","label":"준재느합"}
			    	,{"value":"144","label":"준재르"}
			    	,{"value":"023","label":"드"}
			    	,{"value":"059","label":"재드"}
			    	,{"value":"462","label":"후감"}
			    	,{"value":"461","label":"후개"}
			    	,{"value":"463","label":"후기"}
			    	,{"value":"012","label":"차"}
			    	,{"value":"400","label":"차전"}
			    	,{"value":"069","label":"카공"}
			    	,{"value":"431","label":"인라"}
			    	,{"value":"432","label":"인마"}
			    	,{"value":"179","label":"과"}
			    	,{"value":"212","label":"카조"}
			    	,{"value":"135","label":"버"}
			    	,{"value":"374","label":"재버"}
			    	,{"value":"259","label":"버집"}
			    	,{"value":"444","label":"동버집"}
			    	,{"value":"440","label":"동버"}
			    	,{"value":"445","label":"재동버"}
			    	,{"value":"138","label":"저"}
			    	,{"value":"443","label":"동저"}
			    	,{"value":"436","label":"처"}
			    	,{"value":"439","label":"처집"}
			    	,{"value":"501","label":"동처"}
			    	,{"value":"504","label":"동처집"}
			    	,{"value":"260","label":"성"}
			    	,{"value":"261","label":"성로"}
			    	,{"value":"262","label":"성모"}
			    	,{"value":"263","label":"성초"}
			    	,{"value":"211","label":"즈기"}
			    	,{"value":"177","label":"즈단"}
			    	,{"value":"178","label":"즈합"}
			    	,{"value":"008","label":"카"}
			    	,{"value":"453","label":"카경"}
			    	,{"value":"455","label":"재카경"}
			    	,{"value":"213","label":"카구"}
			    	,{"value":"074","label":"카기"}
			    	,{"value":"072","label":"카단"}
			    	,{"value":"073","label":"카담"}
			    	,{"value":"201","label":"카명"}
			    	,{"value":"236","label":"카불"}
			    	,{"value":"454","label":"카소"}
			    	,{"value":"451","label":"카임"}
			    	,{"value":"452","label":"카정"}
			    	,{"value":"071","label":"카합"}
			    	,{"value":"401","label":"카기전"}
			    	,{"value":"411","label":"카확"}
			    	,{"value":"216","label":"비단"}
			    	,{"value":"215","label":"비합"}
			    	,{"value":"430","label":"인"}
			    	,{"value":"433","label":"인카"}
			    	,{"value":"203","label":"책"}
			    	,{"value":"011","label":"자"}
			    	,{"value":"192","label":"재카기"}
			    	,{"value":"191","label":"재카담"}
			    	,{"value":"245","label":"정드"}
			    	,{"value":"241","label":"정명"}
			    	,{"value":"041","label":"주"}
			    	,{"value":"421","label":"카열"}
			    	,{"value":"107","label":"호"}
			    	,{"value":"423","label":"호기"}
			    	,{"value":"424","label":"호명"}
			    	,{"value":"016","label":"호파"}
			    	,{"value":"425","label":"호협"}
					//,{"value":"193","label":"영장"}		//2025-07-22 영장 추가
					,{"value":"090","label":"조"}];		//2025-07-22 즉결심판 추가

		dltCsDvsCd.setJSON( tmpArr );

    }
}

/**
 * <pre>
 *  재판기록 열람 등 제한신청서(개인정보보호)(700) 사건구분코드 처리
 * </pre>
 * @param [dcId :데이터콜렉션ID , elctnLwstTaskTypCd : 전자소송업무유형코드, intgCsNmCd : 통합사건명코드 ]
 * @return []
 * 
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2026.06.22.               [PDRB]최초 생성
 * ============= ============ ==========================
 * */
pspscrn.setPrvcPrtctActnDvsCdLst = function(dcId, elctnLwstTaskTypCd, intgCsNmCd, cortCd) {
    var arrPCV = ["001", "003", "002", "048", "004", "007", "009", "010", "011", "021", "050", "052", "051", "053", "124", "168", "123", "064", "190", "191", "189", "241" ,"242", "243", "069", "074", "072", "073", "451", "071", "411"];
    var arrPKS = ["150", "151", "162", "163", "462", "461", "463", "024", "029", "152", "153", "164", "165", "060", "183", "177", "178", "225", "226", "211", "251", "245", "246", "247", "026", "027", "110", "146", "147", "310", "025", "061"];
    var arrPHS = ["194", "195", "034", "196", "197", "057", "036", "037", "126", "133", "188", "311", "184", "109", "035", "038", "062", "043", "128", "040", "063", "045"];
    var arrPPT = ["129", "132", "032", "130", "275", "046", "047"];

    if(elctnLwstTaskTypCd == psp.C.SO_KIND_PCV) {
        removeDvsLst(arrPCV, dcId);
        //pspscrn.autoCompleteInsertData(dcId, ["240", "정가"]);
        pspscrn.autoCompleteInsertData(dcId, ["283", "재정마"]);
    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PKS) {
        removeDvsLst(arrPKS, dcId);
    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PHS) {
        removeDvsLst(arrPHS , dcId);
        pspscrn.autoCompleteInsertData(dcId, ["127", "아"]);
        pspscrn.autoCompleteInsertData(dcId, ["041", "주"]);
    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PPT) {
        removeDvsLst(arrPPT , dcId);
        pspscrn.autoCompleteInsertData(dcId, ["131", "카허"]);
    } else if(elctnLwstTaskTypCd == psp.C.SO_KIND_PJH) {
        pspscrn.autoCompleteInsertData(dcId, ["300", "타인"]);
    }

    // arr에 포함되지 않는 사건구분 삭제
    function removeDvsLst(arr, dcId) {
        for(var idx=0; idx < dcId.getRowCount() ; idx++) {
            var value = dcId.getAllJSON()[idx].value;
            if(arr.indexOf(value) < 0) {
                dcId.removeRow(idx);
                idx = idx - 1 ;
            }
        }
    }
}