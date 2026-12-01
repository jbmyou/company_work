/*
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2022.08.15.               [NELS]최초 생성
 *  2023.05.18.               psp.C.JIGUBMYUNGSIN 값 변경(870 -> 970)
 *  2024.04.03.               pgrate 변경 반영
 *  2025.04.03.               치료감호1심 감고 코드명변경
 *  2025.06.01.               [25A-PSP-0031] 송달료 인상에 따른 시스템 수정(5200원 -> 5500원)
 *  2025.09.30.               [25A-PSP-0070]외부회생위원 인가후 보수율 변경
 *  2026.03.01.               [26A-PSP-0025]대전대구광주회생법원 개원에 따른 개선
 *  2026.05.14.               [26A-PSP-0069]형사사건 열람신청 및 기록열람 개선
 *  2026.05.28.               [26A-PSP-0070]인터넷제증명 수동발급대상 확대(신청, 집행)
 *  2026.05.28.               [26A-PSP-0076]신규 관리자 사용자유형 추가에 따른 개선
 *  2026.06.22.               [PDRB]2025년 사법업무전산화시스템 고도화 사업(개인정보보호조치 등)
 *  2026.06.30.               [26A-PSP-0083] 송달료 인상에 따른 시스템 수정(5500원 -> 5640원)
 *  2026.09.10.   	          [26A-PSP-0114] 형사공판의 재심청구서의 제출가능 사건구분 변경(형사재항고 모 추가)[SAGBN_HG_MO]
 *  2026.09.30.               [26A-PSP-0109]절차구조신청서, 절차구조취소신청서 추가
 *  2026.10.30.               [26A-PSP-0128]민사집행규칙 일부개정규칙 관련 시스템 개선
 *  2026.11.12.               [26A-PSP-0142] 개인정보보호조치 제도 안내 강화를 위한 개선  
 * ============= ============ ==========================
 */

/**
 * <pre>
 * 전자소송포털 공통 상수변수 정의
 * </pre>
 *
 */
var pspcom = {
}

//psp 는 psp.js 참조
psp["C"] = {}; //== psp.C


//임시사용자 ID
psp.C.TMPR_USER_ID = "NotUser";

/*
 * (ASIS) ecf.c.VAR_NAME ==> (TOBE) psp.C.VAR_NAME (BEGIN)
 */
//DocWriteNo 별 총 파일용량 제한(100MB)
psp.C.FILE_MAX_SIZE_DOC       = 100 * 1024 * 1024;

//서류당 파일 개수 제한(5개)
//psp.C.FILE_MAX_CNT = 5;

//파일 하나당 용량 제한(10MB) - 10MB 이상으로 수정시 devon framework 설정도 확인 필요
//psp.C.FILE_SIZE = 50 * 1024 * 1024;

//사건구분 코드
//타경코드 추가
//@psp.C.SAGBN_TAGYUNG           = "013";     //타경
//전자소송포털업무유형코드
psp.C.PSP_DJ = "PDJ";    //독촉
psp.C.PSP_GW = "PGW";    //과태료
psp.C.PSP_HJ = "PHJ";    //항고재항고
psp.C.PSP_JH = "PJH";    //강제집행
psp.C.PSP_JG = "PJG";    //민사집행
psp.C.PSP_HG = "PHG";    //형사
psp.C.PSP_CV = "PCV";    //민사
psp.C.PSP_DC = "PDC";    //전자독촉
psp.C.PSP_ET = "PET";    //기타사건
psp.C.PSP_EB = "PEB";    //비송
psp.C.PSP_GB = "PGB";    //가정보호
psp.C.PSP_GJ = "PGJ";    //기타집행
psp.C.PSP_GO = "PGO";    //공시최고
psp.C.PSP_HP = "PHP";    //회생파산
psp.C.PSP_HS = "PHS";    //행정
psp.C.PSP_JJ = "PJJ";    //재산조회
psp.C.PSP_KA = "PKA";    //민사신청
psp.C.PSP_KS = "PKS";    //가사
psp.C.PSP_PT = "PPT";    //특허
psp.C.PSP_BS = "PBS";    //민사비송
psp.C.PSP_EG = "PEG";    //비송,과태료
psp.C.PSP_HB = "PHB";    //형사보호(소년보호/가정아동성보호)

//재판사무업무유형코드 상수
psp.C.CV = "CV" ; // 민사
psp.C.KS = "KS" ; // 가사
psp.C.HS = "HS" ; // 행정
psp.C.PT = "PT" ; // 특허
psp.C.KA = "KA" ; // 신청
psp.C.GO = "GO" ; // 공시최고
psp.C.GW = "GW" ; // 과태료
psp.C.DJ = "DJ" ; // 독촉
psp.C.DC = "DC" ; // 전자독촉
psp.C.HP = "HP" ; // 회생파산
psp.C.JH = "JH" ; // 강제집행
psp.C.GJ = "GJ" ; // 기타집행
//psp.C.GH = "GH" ; // 기타집행
psp.C.ET = "ET" ; // 기타사건
psp.C.JJ = "JJ" ; // 재산조회
psp.C.HJ = "HJ" ; // 항고재항고
psp.C.IB = "IB" ; // 인신보호
psp.C.HG = "HG" ; // 형사공판
psp.C.HY = "HY" ; // 형사약식
psp.C.EY = "EY" ; // 전자약식
psp.C.SB = "SB" ; // 소년보호
psp.C.GB = "GB" ; // 가정/아동/성보호
psp.C.KT = "KT" ; // 공탁
psp.C.YJ = "YJ" ; // 영장
psp.C.GG = "GG" ; // 보존
psp.C.GS = "GS" ; // 즉결

//시스템코드
psp.C.LBA = "LBA";//본안사무
psp.C.LSC = "LSC";//신청사무
psp.C.LKS = "LKS";//기타사건사무
psp.C.LDC = "LDC";//독촉사무
psp.C.LJH = "LJH";//집행사무
psp.C.LHP = "LHP";//회생파산사무
psp.C.LHG = "LHG";//형사공판사무
psp.C.LHB = "LHB";//형사보호사무
psp.C.LHY = "LHY";//형사약식사무
psp.C.LYJ = "LYJ";//영장사무
psp.C.LGS = "LGS";//즉결사무

//법인소속인원유형코드(사용자 유형별 구분코드)
psp.C.SOSOKBYUNHO             = "01";      //소속변호사
psp.C.SOSOKBYUNLEE            = "02";      //소속변리사
psp.C.SOSOKBUBMU              = "03";      //소속법무사
psp.C.SOSOKSAMU               = "04";      //소속직원
psp.C.CTSUHANG                = "05";      //촉탁수행자
psp.C.BUBRUL                  = "06";      //법률상대리인
psp.C.JIBEIN                  = "07";      //지배인
psp.C.JUNMU                   = "08";      //전무
psp.C.SANGMU                  = "09";      //상무
psp.C.JIPHANGGWAN             = "10";      //집행관 집행비송 추가
psp.C.GEOMSA                  = "11";      //검사 집행비송 추가

//@psp.C.UPSOOTACK               = "29";      //업무수탁기관 추가
//소송포털사용자유형코드
psp.C.GAEIN                   = "11";      //개인
psp.C.FOREIGN                 = "12";      //외국인
psp.C.JAEFOREIGN              = "13";      //재외국인
psp.C.HAUSER                  = "14";      //소속사용자

psp.C.BUBIN                   = "21";      //법인
psp.C.DANCHE                  = "22";      //기타 단체 및 관공서 등
psp.C.NATION                  = "23";      //국가
psp.C.JADANCHE                = "24";      //지방자치단체
psp.C.HANGJUNG                = "25";      //행정청

psp.C.BYUNHO                  = "31";      //변호사
psp.C.BYUNLEE                 = "32";      //변리사
psp.C.BUBMU                   = "33";      //법무법인(유한회사포함)
psp.C.PTBUBIN                 = "34";      //특허법인
psp.C.HAPDONG                 = "35";      //합동법률사무소(내부관리자)
psp.C.SSUSER                  = "36";      //소송수행자
psp.C.JIPHANG                 = "37";      //집행관사무소 집행비송 추가
psp.C.GBUSER                  = "38";      //공익법무관 유형 추가

psp.C.BUBMUSA                 = "41";      //법무사
psp.C.BUBMUSAHAP              = "42";      //법무사합동법인(법무사법인)

//회생파산절차관계인 사용자유형코드 Start
psp.C.PASANGWANJAE            = "51";      //파산관재인
psp.C.GWANRI                  = "52";      //관리인
psp.C.JOSA                    = "53";      //조사위원
psp.C.GAMSA                   = "54";      //감사위원
psp.C.GAM                     = "55";      //감사
//회생파산절차관계인 사용자유형코드 End

//전문후견감독위원 사용자유형코드
psp.C.JMHUGAM                 = "59";      //전문후견감독위원

//형사소송 사용자유형코드
psp.C.BOY                      = "15";     //내국인(만10~13세)
psp.C.BOYPRTCT                 = "61";     //소년보호기관
psp.C.TRSTCF                   = "62";     //수탁기관
psp.C.DSCSNEDU                 = "63";     //상담교육기관

//보호절차관계인
psp.C.LHB_ELUP_USER_LIST  = [psp.C.BOYPRTCT,psp.C.TRSTCF,psp.C.DSCSNEDU];

//사실조회기관 법인 사용자유형코드 목록
psp.C.FCT_INQ_CORP_LST = [psp.C.BUBIN, psp.C.DANCHE, psp.C.NATION, psp.C.JADANCHE, psp.C.HANGJUNG,
                        psp.C.BUBMU, psp.C.PTBUBIN, psp.C.BUBMUSAHAP];

//srel_kind_cd(소송관계인종류코드) 코드 상수
psp.C.NONE                    = "00";      //없음 2024.07.01 추가
psp.C.WONGO                   = "01";      //원고(당사자)
psp.C.PIGO                    = "02";      //피고(당사자)
psp.C.WONDR                   = "40";      //원고대리인(대리인)
psp.C.PIDR                    = "41";      //피고대리인(대리인)
psp.C.DOCDANG                 = "03";      //독립당사자
psp.C.DOCDSDR                 = "53";      //독립당사자대리인

//당사자구분코드 추가[CJS2 유경서]
psp.C.SINCHUNG                = "05";      //신청인
psp.C.PISINCHUNG              = "06";      //피신청인
psp.C.CHAEGWON                = "27";      //채권자
psp.C.CHAEMOO                 = "28";      //채무자
psp.C.JUJUJIBUN               = "8C";      //주주지분권자 //주주지분권자 추가
psp.C.CHAEMOOSGIN             = "2F";      //채무자 승계인 채무자승계인 추가( as-is:28S 시스템에 자리수 문제로 등록 불가)
psp.C.SJDANGSA                = "43";      //선정당사자 추가
psp.C.IMCHAIN                 = "62";      //임차인

//소송관계인종류코드 추가 및 ECFUtil과 동일하게 수정 Start
psp.C.COURT                   = "15";      //법원
psp.C.DGISO                   = "83";      //등기소
psp.C.JENGIN                  = "25";      //증인
psp.C.GAMGSUNG                = "26";      //감정인
psp.C.JUNMUNSIM               = "9C";      //전문심리위원
psp.C.JOJUNG                  = "81";      //조정위원
psp.C.SREL_ETC                = "99";      //기타

//회생파산절차관계인 소송관계인종류코드 Start
psp.C.SREL_PASANGWANJAE       = "20";      //파산관재인
psp.C.SREL_GWANRI             = "8D";      //관리인
psp.C.SREL_JOSA               = "9G";      //조사위원
psp.C.SREL_GAMSA              = "A0";      //감사위원
psp.C.SREL_GAM                = "0A";      //감사
//회생파산절차관계인 소송관계인종류코드  End

//전문후견감독위원 소송관계인종류코드
//@psp.C.SREL_JMHUGAM            = "9W";      //전문후견감독위원

//준재심신청서관련 상수추가 Start
psp.C.JUNJAESINCHUNG          = "4I";      //준재심신청인
psp.C.JUNJAESINCHUNGDR        = "4J";      //준재심신청인대리인
psp.C.JUNJAEPISINCHUNG        = "4K";      //준재심피신청인
psp.C.JUNJAEPISINCHUNGDR      = "4L";      //준재심피신청인대리인
//준재심신청서관련 상수추가 End

psp.C.SREL_SINDAE             = "13";      //신청인대리인
psp.C.SREL_PISINDAE           = "14";      //피신청인대리인
psp.C.SREL_CHAEDAE            = "79";      //채권자대리인
psp.C.SREL_CHAEMDAE           = "11";      //채무자대리인
//소송관계인종류코드 추가 및 ECFUtil과 동일하게 수정 End

//당사자구분코드 추가 Start
psp.C.HGI                     = "21";      //항고인
psp.C.JHGI                    = "22";      //재항고인
psp.C.THGI                    = "23";      //특별항고인
psp.C.SDB                     = "36";      //상대방
psp.C.HGIDR                   = "84";      //항고인대리인
psp.C.JHGIDR                  = "85";      //재항고인대리인
psp.C.THGIDR                  = "86";      //특별항고인대리인
psp.C.SDBDR                   = "78";      //상대방대리인

//반소당사자구분코드
psp.C.BAN_WON                 = "1" ;  //반소원고
psp.C.BAN_PI                  = "2" ;  //반소피고
psp.C.BAN_CHUNG               = "3" ;  //반심판 청구인
psp.C.BAN_SDB                 = "4" ;  //반심판 상대방


//재심당사자구분코드
psp.C.JWP_WON                 = "1" ;  //재심원고
psp.C.JWP_PI                  = "2" ;  //재심피고
psp.C.JWP_DOC                 = "3" ;  //재심독립당사자


//참가인구분코드 민사는[CD341]
psp.C.DS_CHAM                 = "0" ;  //당사자
psp.C.BJ_CHAM                 = "1" ;  //보조참가
psp.C.GD_CHAM                 = "2" ;
psp.C.GDBJ_CHAM               = "3" ;  //공동소송적보조참가
psp.C.SENGGYE_CHAM            = "4" ;  //승계참가
psp.C.INSU_CHAM               = "5" ;  //인수참가
psp.C.SUGYE_CHAM              = "6" ;  //수계참가
psp.C.ETC_USR                 = "9" ;  //소송참가신청서
psp.C.HJ_CHUNG                = "A" ;  //소송참가신청서
//당사자구분코드 추가 End



//대리인구분코드 상수
psp.C.DR_BYUNHO               = "001";      //변호사
psp.C.DR_BUBMUSA              = "002";      //법무사
psp.C.DR_GAEIN                = "003";      //개인
psp.C.DR_TBDR                 = "004";      //특별대리인
psp.C.DR_SSUSER               = "005";      //소송수행자
psp.C.DR_LAWDR                = "006";      //법률상대리인
psp.C.DR_BUBMU                = "007";      //법무법인
psp.C.DR_BUBMUBUBIN           = "007";      // 법무법인
psp.C.BDR_BYUNHO              = "008" ;     // 복대리인(변호사)

psp.C.DR_BUBJUNG_BU           = "009";      //법정대리인(부)
psp.C.DR_BUBJUNG_MO           = "010";      //법정대리인(모)
psp.C.DR_BUBJUNG_HOO          = "011";      //법정대리인(후견인)
psp.C.DR_JIBEIN               = "012";      //지배인

psp.C.DR_JUNMU                = "013";      //전무
psp.C.DR_SANGMU               = "014" ;     //상무
psp.C.DR_JSMGR                = "015" ;     //재산관리인
psp.C.DR_SBMGR                = "016" ;     //선박관리인
psp.C.DR_CAPTAIN              = "017" ;     //선장
psp.C.DR_GBUSER               = "019";      //공익법무관 유형 추가

psp.C.DR_SSUSER_GEOMSA        = "022";      //소송수행자_검사
psp.C.DR_SSUSER_HANGJEONG     = "023";      //소송수행자_행정청
psp.C.DR_PTBUBIN              = "025";      //특허법인
psp.C.DR_BUBMUYUHAN           = "027";      //법무법인(유한)
psp.C.DR_BUBMUSABUBIN         = "028" ;     //법무사법인
psp.C.DR_UPSOOTACK            = "029";      //업무수탁기관
psp.C.DR_BYUNLEE              = "030";      //변리사
psp.C.DR_BDRIN                = "032";      //복대리인(법무법인)
psp.C.DR_JEONGBUBUBMU         = "033";      //정부법무공단
psp.C.DR_HAPDONG              = "035" ;     //합동법률사무소
psp.C.DR_TBDRWM               = "046" ;     //특별대리인(의사무능력자)
psp.C.DR_ECT                  = "999" ;     //기타

//경매목록구분코드 상수 추가 Start
psp.C.LAND                    = "01";      //토지
psp.C.BULD                    = "02";      //건물
psp.C.JIPHAPBULD              = "03";      //집합건물
//경매목록구분코드 상수 추가 End

//신청구분코드 상수 추가 Start
psp.C.SINIU                   = "01";      //신청이유
psp.C.SINCHJ                  = "02";      //신청취지
//신청구분코드 상수 추가 End

//가사, 행정 관련 소송관계인코드 추가 Start
//가사 본안, 신청 -> 송달처구분코드
psp.C.SAGEONBONIN             = "38";      //사건본인
psp.C.SAGEONBONINDR           = "39";      //사건본인대리인
psp.C.CHEONGGUIN              = "24";      //청구인
psp.C.CHEONGGUINDR            = "77";      //청구인대리인
psp.C.CHAMGAIN                = "44";      //참가인
psp.C.CHAMGAINDR              = "80";      //참가인대리인
psp.C.GWANGYEOIN              = "37";      //관계인
psp.C.GWANGYEOINDR            = "1I";      //관계인대리인
psp.C.SANGSOKIN               = "1G";      //상속인
psp.C.SANGSOKINDR             = "1H";      //상속인대리인
psp.C.SANGSOKJAESANGWANRIIN   = "1A";      //상속재산관리인
psp.C.SANGSOKJAESANGWANRIINDR = "1B";      //상속재산관리인대리인
psp.C.BJJJSNGRIN              = "1K";      //부재자재산관리인
psp.C.BJJJSNGRINDR            = "1L";      //부재자재산관리인대리인
psp.C.LEEHAEGWANGYEOIN        = "1E";      //이해관계인
psp.C.LEEHAEGWANGYEOINDR      = "1F";      //이해관계인
psp.C.SAMCHEOMUJA             = "34";      //제3채무자
psp.C.SAMCHEOMUJADR           = "12";      //제3채무자대리인
psp.C.BOJOCHAMGAIN            = "45";      //보조참가인
psp.C.BOJOCHAMGAINDR          = "47";      //보조참가인대리인
psp.C.SODEUKWONCHEON          = "3A";      //소득원천징수의무자
psp.C.SANGDAM                 = "9I";      //상담위원

//가사, 행정관련 소송관계인 코드추가(후견인,후견감독인,후견인후보자,후견감독인후보자) Start
psp.C.HUGYEONIN               = "01";      //후견인
psp.C.HUGYEONGAMDOKIN         = "02";      //후견감독인
psp.C.HUGYEONINHOOBOJA        = "04";      //후견인후보자
psp.C.HUGYEONGAMDOKINHOOBOJA  = "05";      //후견감독인후보자
//가사, 행정관련 소송관계인 코드추가(후견인,후견감독인,후견인후보자,후견감독인후보자) End

//행정 본안, 신청
psp.C.WIBANJA                  = "55";      //위반자
psp.C.WIBANJADR                = "97";      //위반자대리인
psp.C.PCHEONGGUIN              = "7P";      //피청구인
psp.C.PCHEONGGUINDR            = "7Q";      //피청구인대리인
psp.C.GUJEOCHEONGGUJA          = "2A";      //구제청구자
psp.C.GUJEOCHEONGGUJADR        = "2F";      //구제청구자대리인
psp.C.SUYONGJA                 = "2B";      //수용자
psp.C.PSUYONGJA                = "2C";      //피수용자
psp.C.SUYONGJADR               = "2G";      //수용자대리인
psp.C.PSUYONGJADR              = "2H";      //피수용자대리인
psp.C.CHEONABJA                = "2D";      //체납자
psp.C.CHEONABJADR              = "2I";      //체납자대리인
psp.C.JEOHANCHAEGWON           = "7T";      //제한채권자
psp.C.JEOHANCHAEGWONDR         = "7U";      //제한채권자대리인
psp.C.SINCHUNGANDSAGEONBONIN   = "4A";      //신청인겸사건본인
psp.C.SINCHUNGANDSAGEONBONINDR = "4B";      //신청인겸사건본인대리인
psp.C.SINCHUNGBYGWONRIJA       = "4E";      //신청인(권리자) //2D --> 4E
psp.C.SINCHUNGBYGWONRIJADR     = "4F";      //신청인(권리자)대리인
psp.C.PSINCHUNGBYUIMUJA        = "4G";      //피신청인(의무자)
psp.C.PSINCHUNGBYUIMUJADR      = "4H";      //피신청인(의무자)대리인
psp.C.MINISTRYDR               = "8E";      //'부'대리인
psp.C.PLACEDR                  = "8F";      //'처'대리인

//가사, 행정 항고
//@psp.C.PHGI                    = "87";      //피항고인
//@psp.C.PHGIDR                  = "88";      //피항고인대리인
//@psp.C.JAESIMTHGI              = "7B";      //재심특별항고인
//@psp.C.JAESIMTHGIDR            = "7C";      //재심특별항고인대리인
//@psp.C.JHGIANDPJHGI            = "7D";      //재항고인겸피재항고인
//@psp.C.JHGIANDPJHGIDR          = "7F";      //재항고인겸피재항고인대리인
//@psp.C.PJHGIANDJHGI            = "7E";      //피재항고인겸재항고인
//@psp.C.PJHGIANDJHGIDR          = "7G";      //피재항고인겸재항고인대리인
//@psp.C.JHGIANDSDB              = "7H";      //재항고인겸상대방
//@psp.C.JHGIANDSDBDR            = "7J";      //재항고인겸상대방대리인
//@psp.C.SDBANDJHGI              = "7I";      //상대방겸재항고인
//@psp.C.SDBANDJHGIDR            = "7K";      //상대방겸재항고인대리인
//@psp.C.HGIANDSDB               = "7L";      //항고인겸상대방
//@psp.C.HGIANDSDBDR             = "7N";      //항고인겸상대방대리인
//@psp.C.SDBANDHGI               = "7M";      //상대방겸항고인
//@psp.C.SDBANDHGIDR             = "7O";      //상대방겸항고인대리인
//@psp.C.THGIANDSDB              = "2E";      //특별항고인겸상대방
//@psp.C.THGIANDSDBDR            = "2J";      //특별항고인겸상대방대리인
//@psp.C.SDBANDTHGI              = "7R";      //상대방겸특별항고인
//@psp.C.SDBANDTHGIDR            = "7S";      //상대방겸특별항고인대리인
//@psp.C.HGIANDPHGI              = "48";      //항고인겸피항고인
//@psp.C.HGIANDPHGIDR            = "51";      //항고인겸피항고인대리인
//@psp.C.PHGIANDHGI              = "49";      //피항고인겸항고인
//@psp.C.PHGIANDHGIDR            = "52";      //피항고인겸항고인대리인
//@psp.C.JAESIMJHGI              = "8A";      //재심재항고인
//@psp.C.JAESIMJHGIDR            = "8B";      //재심재항고인대리인
psp.C.SEUNGGYEOIN             = "42";      //승계인
psp.C.SEUNGGYEOINDR           = "4M";      //승계인대리인
//@psp.C.SUGAEIN                 = "5B";      //수계인추가
//@psp.C.SUGAEINDR               = "4N";      //수계인대리인 추가
//가사, 행정 관련 소송관계인코드 추가 End

//집행 이해관계인코드 추가 start
psp.C.GWBUGWAGIGWAN           = "54";      //과태료부과기관
psp.C.TYPE_LEEHAEGWANGYEOIN   = "20";      //이해관계인
psp.C.TYPE_IHRELSOUJA         = "57";      //이해관계인_소유자
psp.C.TYPE_CHAEMOOSOU         = "58";      //채무자겸소유자
//집행 이해관계인코드 추가 end

//형식적경매신청서의 이해관계인코드 추가
psp.C.TYPE_SINCHUNGINSOUJA    = "5E";      //신청인겸소유자
psp.C.TYPE_SDBANDSOUJA        = "5D";      //상대방겸소유자

psp.C.TYPE_JMUJA              = "75";      //점유자 추가

psp.C.JHGWAN                  = "8G";      // 집행관

psp.C.JIKGWON                 = "AJ";      // 직권 2024.07.01 추가

// 당사자구분코드 Start (송달처구분코드와 당사자구분코드가 다른 경우)
psp.C.GAMGSUNG_DS             = "07";      // 감정인
psp.C.CHEONGGUIN_DS           = "10";      // 청구인 (asis) 24
psp.C.JIKGWON_DS              = "13";      // 직권 2024.07.01 추가
psp.C.SEUNGGYEOIN_DS          = "15";      // 승계인 (asis) SOSONGSEUNGGYEONIN
psp.C.LEEHAEGWANGYEOIN_DS     = "39";      // 이해관계인
psp.C.JENGIN_DS               = "4C";      // 증인
psp.C.SUGAEIN_DS              = "51";      // 수계인
psp.C.CHGGMSSINGOIN_DS        = "60";      // 최고가매수신고인
psp.C.CHSRANKMSSINGOIN_DS     = "61";      // 차순위매수신고인
psp.C.PHGI_DS                 = "76";      // 피항고인
psp.C.HGIANDPHGI_DS           = "85";      // 항고인겸피항고인
psp.C.JHGWAN_DS               = "89";      // 집행관 // (asis) SREL_JIPHANGGWAN
psp.C.MSNCHILD_DS             = "8G";      // 미성년자녀
psp.C.INSP_DS                 = "9H";      // 검사
psp.C.ATRNY_DS                = "9M";      // 변호인
psp.C.JUNMUNSIM_DS            = "9R";      // 전문심리위원
psp.C.ACS_DS                  = "9V";      // 피고인
psp.C.PRTCTBOY_DS             = "21";      // 보호소년
psp.C.ACTOR_DS                = "31";      // 행위자
psp.C.RLTNR_CRMSP             = "11";      // 피의자 [KJS]추가
// 당사자구분코드 End

//종속관계 코드
psp.C.JSOK_01                 = "01";      //소속변호사
psp.C.JSOK_02                 = "02";      //소속변리사
psp.C.JSOK_03                 = "03";      //소속법무사
psp.C.JSOK_04                 = "04";      //소속사무원
psp.C.JSOK_05                 = "05";      //촉탁수행자
psp.C.JSOK_06                 = "06";      //법률상대리인
psp.C.JSOK_07                 = "07";      //지배인
psp.C.JSOK_08                 = "08";      //전무
psp.C.JSOK_09                 = "09";      //상무
psp.C.JSOK_10                 = "10";      //집행관
psp.C.JSOK_11                 = "11";      //소속검사

//사용자 상태구분코드
//@psp.C.RGST                    = "R";       //등록
//@psp.C.USED                    = "U";       //사용
//@psp.C.SUSP                    = "S";       //정지
//@psp.C.CANC                    = "C";       //말소
//@psp.C.WDRW                    = "W";       //철회
//@psp.C.EXPI                    = "E";       //만료

//소장구분코드
psp.C.SO                      = "701";     //소장
psp.C.BANSO                   = "702";     //반소장
psp.C.JAESO                   = "703";     //재소
psp.C.GONGDCHAMSIN            = "320";     //공동소송 참가신청서
psp.C.BOJOCHAMSIN             = "028";     //보조 참가신청서
psp.C.SOSONGCHAMSIN           = "546";     //소송승계 참가신청서
psp.C.HJCHUNGCHAMSIN          = "754";     //행정청 소송참가신청서
psp.C.ETCUSRCHAMSIN           = "755";     //제3자의 소송참가신청서
psp.C.JOJUNGSIN               = "731";     //조정신청서
psp.C.DOCCHAMSIN              = "730";     //독립당사자 참가 신청서
psp.C.JUNGGANSO               = "732";     //소송(중간확인의 소)
psp.C.JUNJAESO                = "779";     //준재심소장
psp.C.SIMPANCHUNGGU           = "771";     //심판청구서
psp.C.BANDAECHUNGGU           = "772";     //반대청구서
psp.C.CHAMGAINSIN             = "322";     //참가신청서

//신청사건추가
psp.C.SINSA                   = "777";
psp.C.JAESIMSIN               = "778";     //준재심신청서

//회생파산 개시신청서 추가 Start
psp.C.HSPROCSTARTSIN          = "520";     //회생절차 개시신청
psp.C.PSPROCSTARTSIN          = "521";     //파산면책 개시신청
psp.C.CMPSPROCSTARTSIN        = "522";     //채무자파산 신청
psp.C.CGPSPROCSTARTSIN        = "523";     //채권자파산 신청
//회생파산 개시신청서 추가 End
psp.C.GANHSPROCSTARTSIN       = "520";     //간이회생절차 개시신청서 (as-is : 529)

//회생파산 사건명코드 추가 Start
psp.C.IRPROC                  = "101";     //개인회생
psp.C.IBPROC                  = "102";     //개인파산
psp.C.CRPROC                  = "103";     //법인회생
psp.C.CBPROC                  = "104";     //법인파산
psp.C.GRPROC                  = "105";     //일반회생
psp.C.IRPROCATTACH            = "106";     //개인회생(첨부방식)
psp.C.GTPROC                  = "107";     //기타사건
//회생파산 사건명코드 추가 End

//회생파산 신청서 추가Start
psp.C.CGJSHJJPSIN01              = "611";     //채권조사확정재판신청서(채권자⇒채무자)
psp.C.CGJSHJJPSIN02              = "612";     //채권조사확정재판신청서(제3채권자⇒채권자,채무자)
psp.C.SBCGJSHJJPSIN              = "852";     //손해배상청구 조사확정재판신청서
psp.C.BUINCGSIN                  = "615";     //부인의청구신청서
psp.C.CGNMCHGSIN                 = "160";     //채권명의변경신고서
psp.C.IMCHIBHHUGASIN             = "161";     //임치금반환허가신청서(임의코드임 - 바꿔야함)
psp.C.CGJLISTMOIDFYSIN           = "508";     //채권자목록수정허가신청

psp.C.HSCGIUISIN                 = "620";     //회생채권에대한이의서

psp.C.CGSIN                      = "631";     //회생채권신고서
psp.C.PCGSIN                     = "471";     //파산채권신고서
psp.C.GOGABGSTAGEJIJUNGSIN       = "998";     //고가품보관장소지정신청서
psp.C.MCSIN                      = "641";     //면책신청서
psp.C.IUICHSIN                   = "621";     //채권신고이의철회신청서
psp.C.IUICHHUGASIN               = "655";     //이의철회 허가신청서
psp.C.SIBUINSIN                  = "635";     //시부인표 신청

psp.C.CHUSIBUINSIN               = "626";     //추완시부인표
psp.C.MODSIBUINSIN               = "853";     //수정시부인표

psp.C.CGSINGOCHSIN               = "654";     //채권신고철회신청서
psp.C.IRCRDTRBOJUNG              = "569";     //보정서(채권자목록)
psp.C.CRDTRREPAYPLANMODIFYSIN    = "578";     //채권자목록 및 변제계획안 수정신청서
psp.C.CRDTRREPAYPLANJJHGSIN      = "596";     //채권자목록및변제계획안정정허가신청
psp.C.REPAYPLANMODIFYSIN         = "588";     //변제계확안 수정신청서
psp.C.CRDTRREPAYPLANBOJUNG       = "572";     //보정서(채권자목록 및 변제계획안)
psp.C.REPAYPLANBOJUNG            = "574";     //보정서(변제계확안)
psp.C.CRDTRMEETPOSTSIN           = "590";     //채권자 집회 연기 신청서
psp.C.MCCANCELSIN                = "642";     //면책취소신청서
psp.C.PYEJISIN                   = "513";     //폐지신청서
psp.C.IRPROCMCSIN                = "504";     //개인회생 면책신청서
psp.C.GBDSAGREESIN               = "845";     //국제도산승인신청
psp.C.GBDSSUPPORTSIN             = "846";     //국제도산지원신청
psp.C.INHERFTPSSIN               = "843";     //상속재산 파산신청서
psp.C.LTDDUTYFTPSSIN             = "844";     //유한책임신탁재산파산신청서
psp.C.BGSIN                      = "643";     //복권신청서
psp.C.CRDJSJPCHA                 = "613";     //채권조사확정재판 취하서
psp.C.SINCHA                     = "415";     //신청취하서
psp.C.HSCHASIN                   = "598";     //개인회생취하허가신청서
psp.C.HSPLANMOIDFYSIN            = "647";     //회생계획안수정허가신청서
//회생파산 신청서 추가End
psp.C.IUISIN                     = "038";     //이의신청서 추가
psp.C.GWIUISIN                   = "942";     //과태료 결정에 대한 이의신청서
psp.C.DAPBYUNSEO                 = "011";     //답변서 추가
psp.C.DAPBYUNSEOSIN              = "005";     //답변서(기타답변서)
psp.C.BDANGRESULTSIN             = "646";     //배당결과기재통지서
psp.C.GGJBHSIN                   = "516";     //채권자계좌번호신고서
psp.C.CRDTRMOK                   = "633";     //채권자목록
psp.C.CGBJHUGASIN                = "649";     //채권변제 허가신청
psp.C.CGSINGOCANCEL              = "627";     //채권신고취하서
psp.C.GYESANBOGO                 = "645";     //계산보고
psp.C.HSPLAN                     = "907";     //회생계획안
psp.C.DRBSONG                    = "836";     //대량송달부
psp.C.DGGIIPCTSIN_WHP            = "202";     //등기촉탁신청서
psp.C.GJORDERSIN_WHP             = "517";     //금지명령신청서
psp.C.BRORDERSIN_WHP             = "511";     //중지명령신청서
psp.C.COGJORDERSIN_WHP           = "582";     //포괄적금지명령신청서 추가
psp.C.BOJONSIN_WHP         = "575";    //보전처분신청서 추가
psp.C.MODIFYHUGAJP               = "656";     //각종(수정)허가신청서(재판부허가사항) 추가
psp.C.MODIFYHUGAGR               = "657";     //각종(수정)허가신청서(관리위원허가사항) 추가
psp.C.ALLHUGASINCANCEL           = "604";     //각종허가신청 취하서 추가 (asis) 803
psp.C.PASANBOGOSEO               = "618";     //파산관재인보고서 추가
psp.C.PASANBOGOSEOE              = "954";     //파산관재인보고서(e) 추가
psp.C.BJSIBUINSIN                = "975";     //시부인표 보정 추가
psp.C.CGHJSIN                    = "617";     //재권확정신고서(첨부방식) 추가
psp.C.CGHJSINE                   = "958";     //재권확정신고서(eform방식) 추가
psp.C.IUISINE                    = "959";     // 타채권에 대한 이의신청서 // 이의신청서(eform방식) 추가 (as-is : 959)

//소장외문건구분코드
psp.C.SANGGO                  = "075";   //상고장
psp.C.JUBOJUNG                = "040";   //주소보정서
psp.C.EHAENG_GJ_JUSO          = "370";   //이행원고결정등본 주소보정명령 (asis) 70
psp.C.BOJUNG                  = "041";   //보정서
psp.C.ElCCANCEL               = "721";   //전자소송절차변경신청서
psp.C.SEOJDOC                 = "060";   //서증
psp.C.CGMEANUPD               = "013";   //청구취지 변경신청
psp.C.CWONINUPD               = "016";   //청구원인 변경신청
psp.C.CGMEAN_WONINUPD         = "012";   //청구취지 및 청구원인 변경신청
psp.C.CGMEANUPDHS             = "008";   //청구취지 변경신청(항소심용)
psp.C.CGMEAN_WONINUPDHS       = "009";   //청구취지 및 청구원인 변경신청(항소심용)
psp.C.JISIN                   = "051";   //증인신청
psp.C.VERIFY_GAMSIN           = "052";   //검증및감정신청
psp.C.VERIFYSIN               = "053";   //검증신청
psp.C.GAMSIN                  = "054";   //감정신청
psp.C.DOCJMSIN                = "056";   //문서제출명령신청
psp.C.CHGOJARYO               = "061";   //참고자료
psp.C.FACTINQCTSIN            = "062";   //사실조회촉탁신청
psp.C.SASILHOIBO              = "063";   //사실조회회신 추가
psp.C.DOCSBCTSIN              = "066";   //문서송부촉탁신청
psp.C.SIGNDBSB                = "067";   //인증등본송부촉탁신청 추가
psp.C.TAXINFOJMSIN            = "121";   //과세정보제출명령신청
psp.C.KYTRDINFOJMSIN          = "122";   //금융거래정보제출명령신청
psp.C.HANGSO                  = "070";   //항소장
psp.C.CHBWHANGSO              = "601";   //추후보완 항소장
psp.C.RDYWRTNG                = "010";  //준비서면
psp.C.SDYSISIN                = "553";   //송달영수인신고
psp.C.SUHANGJAJIJEONG         = "024";   //소송수행자 지정서 추가
psp.C.WKSRECORDOPENSIN        = "330";   //재판기록열람신청서(가사) 추가
psp.C.SANGDAMBOGO             = "570";   //상담보고서 추가
psp.C.JAESANMYUNG             = "329";   //재산명시목록 추가
psp.C.PARENTSCONFIRM          = "323";   //부모교육참여확인서 추가
psp.C.JAESANSEARCHSIN         = "502";   //재산조회신청서 추가
psp.C.JAESANMYUNGSISI_KS      = "321";   //재산명시신청서(가사)
psp.C.SDYSISINNM              = "송달장소 및 송달영수인 신고서"; //송달영수인신고서 문서명 추가
psp.C.PIHGINJEASDANMOK        = "811";   //피후견인 재산목록
psp.C.HGINBOGO                = "812";   //후견보고서
psp.C.HGINGAMDOKBOGO          = "854";   //후견감독사무보고서 추가
//항고 관련 추가
psp.C.HANGGO                  = "074";   //항고장
psp.C.JSHANGGO                = "072";   //즉시항고장
psp.C.HANGBUDAE               = "059";   //부대항소장
psp.C.THANGGO                 = "810";   //특별항고장 //docCd변경 : 604 -> 810
psp.C.JEAHANGGO               = "073";   //재항고장
psp.C.HANGGOIYU               = "243";   //항고이유서
psp.C.HANGGOCHUIHA            = "551";   //항고취하서
psp.C.HANGGOCHUWAN            = "602";   //추완항고장
psp.C.JEAHANGGOIYU            = "001";   //재항고이유서
psp.C.JEAHANGGOCHUIHA         = "002";   //재항고취하서
psp.C.THANGGOIYU              = "003";   //특별항고이유서

psp.C.JUSOSDCHGSIN            = "880";     //주소/송달장소 변경신고서
psp.C.DANGSUNJUNG             = "029";     //당사자선정서 (asis) DANGSUNCHG("029"), DANGSASUN("671")

psp.C.INJIBOJUNG              = "737";     //인지액보정서
psp.C.SDBOJUNG                = "709";     //송달료보정서

//문서코드추가
psp.C.JAPANINFOSIN            = "096";     //법무사기록열람신청
psp.C.SINCGMEANUPD            = "801";     //신청취지 변경신청
psp.C.SINCWONINUPD            = "802";     //신청원인 변경신청
psp.C.SINCGMEAN_WONINUPD      = "800";     //신청취지 및 신청원인 변경신청
psp.C.SINCHUIHA               = "604";     //신청취하서 (asis) 803
psp.C.SINIBCHUIHA             = "804";     //신청일부취하서
psp.C.ETCDOC                  = "999";     //기타문서
psp.C.JINSULBOJOINSIN         = "179";     //진술보조인허가신청서 문건 추가에 따른 수정
psp.C.SANGIYDOC               = "077";     //상고이유서 페이지 제한 안내문구 추가에 따른 수정

//집행비송 추가 Start
psp.C.CHAEGWONETCCHGSIN          = "349";     //채권자변경 신청서
psp.C.GYOBUCHUNGGU               = "216";     //교부청구서
psp.C.BAEDANGGYOBUCHUNGGU        = "367";     //배당금교부청구서
psp.C.MYUNGBUDEOUNGJAE           = "317";     //채무불이행자명부등재 신청서
psp.C.MYUNGBUMALSOCHAEMOO        = "323M";    //명부등재말소(채무자신청) 신청서
psp.C.MYUNGBUMALSOCHAEGWON       = "191";     //명부등재말소신청(채권자)
psp.C.GRSINGOBDYGSIN             = "211";     //권리신고 및 배당요구신청서
psp.C.JUTIMDCHGRSINGOBDYGSIN     = "359";     //권리신고 및 배당요구신청서(주택임대차)
psp.C.SANGGIMDCHGRSINGOBDYGSIN   = "361";     //권리신고 및 배당요구신청서(상가임대차)
psp.C.BAEDANGGYESAN              = "368";     //배당계산서(관리인)
psp.C.JDCSUGIJDGMSDRCTSCSED      = "372";     //자동차소유권이전등기및말소등록촉탁신청서
psp.C.GONGUJAMESUSINGOSEO        = "377";     //공유자우선매수신고서
psp.C.JIPHENGWONJOSIN            = "375";     //집행관원조신청서
psp.C.BYUNGHAPSIN                = "032";     //병합신청서 (as-is : 355)
psp.C.SJDSWDRWSCSED              = "672";     //선정당사자지정철회서
psp.C.BUDONGSANSOUGSCSED         = "371";     //부동산소유권이전등기촉탁신청서
psp.C.IMCHAINMSSCSED             = "374";     //임대주택법에따른임차인우선매수신고서
psp.C.JSIMCHAINMSSCSED           = "956";     //전세사기특별법에따른 임차인 우선매수신고서(24년 추가)
psp.C.GYUNGMECHHASCSED           = "388";     //경매취하동의서
psp.C.MEGAGIUISCSED              = "389";     //매각허가에대한이의신청서
psp.C.GYEONGMAECANCELSCSED       = "393";     //경매절차취소신청서
psp.C.SEONBGAMSBOJSIN            = "346";     //선박감수보존신청서
psp.C.SEONBGJJSINDOMLSIN         = "347";     //선박국적증서등 인도명령신청
psp.C.WIIMJANG                   = "352";     //민사비송의 위임장
psp.C.MAEGAKBULHEOGA             = "342";     //매각불허가신청서
psp.C.MAEGAKHEOGACHUISO          = "343";     //매각허가결정 취소신청서
psp.C.SEONBAKKANGJECHUISO        = "348";     //보증의 제공에 의한 선박강제경매절차의 취소신청서
psp.C.GYEONGMAEJEOLCHACHUISO     = "396";     //경매절차 취소(일부) 신청서
psp.C.SOSONGDAERIJUSOBYEONGYEONG = "047";     //소송대리인 주소변경신청서
psp.C.BDSGRORDSIN_DOCCD          = "345";     //부동산관리명령 신청서
psp.C.GYUNGMAEJEOLCHASOKHANG     = "685";     //경매절차속행신청
psp.C.BAEDANGJONGKIYEONKI        = "686";     //배당조기연기신청서
psp.C.JHJUNGJISIN                = "201";     //강제집행정지신청서
psp.C.GWBGDSJTB                  = "871";     //과태료부과 대상자 통보(부과기관)
psp.C.CHWIHAILBUSEO              = "395";     //취하(일부)서
psp.C.CHWIHASEO                  = "386";     //취하서
psp.C.HANGGOILBUCHUIHA           = "805";     //항고취하(일부)서
psp.C.CHUSIMSINGO                = "203";     //추심신고서
psp.C.CHULSOTONGBO               = "950";     //출소통보서
psp.C.USEJMSIN                   = "227";     //사용증명신청서
psp.C.CHAEGWONESTIMATE           = "213";     //채권계산서 추가
psp.C.GRSINGO                    = "677";     //권리신고서 추가
psp.C.BDIUISCSED                 = "222";     //배당이의신청서 추가
psp.C.ARHJCSPGSIN                = "781";     //압류해제및추심포기신청(일부)
psp.C.SINCHAILBU                 = "804";     //신청취하서(일부)
psp.C.JIPHENGSOKHANG             = "782";     //강제집행속행신청서
psp.C.ATCHMRMVCLCTNWVR           = "884";     //압류해제및추심포기신청
psp.C.ATCHMRMVAPLY               = "780";     //압류해제신청
psp.C.PARTLATCHMRMVAPLY          = "783";     //일부압류해제신청
psp.C.PARTLCLCTNWVR              = "784";     //일부추심포기서
psp.C.CLCTNWVR                   = "204";     //추심포기서
//집행비송 추가 End

psp.C.SDCRDTRLIST                = "625";     //송달용채권자리스트
psp.C.GWBJCHUNGTAK               = "053";     //부정청탁 및 금품등 수수의 금지에 관한 법률 위반 사건명 추가

psp.C.HANGSOIYGIHANSIN           = "878";     //항소이유서제출기한 연장신청서
psp.C.HANGSODAPBYUNSEO           = "879";     //항소사건답변서
psp.C.HANGGOIYGIHANSIN           = "894";     //항고이유서제출기한 연장신청서
psp.C.HANGODAPBYUNSEO            = "895";     //항고사건답변서

//신청사건 사건명코드

//증거신청서관련 문서의 구별을 위한 문서명 뒤에 추가정보표시 및 사건확인 안내 메시지 추가

//신청서명추가 Start
//End

//E-FORM 양식 추가 Start
psp.C.DSDISPUPSCSED            = "027";     //당사자표시정정신청서
psp.C.PIGOUPDSIN               = "026";     //피고경정신청서
psp.C.INSUCHAMSCSED            = "738";     //인수참가신청서
psp.C.SOSONGGJSCSED            = "035";     //소송고지신청서
psp.C.SOSONGTALDOC             = "547";     //소송탈퇴서
psp.C.SSGESCSED                = "058";     //소송수계신청서
psp.C.ESNGONGSOSONGINMORESCSED = "739";     //필수적 공동소송인 추가신청서
psp.C.GIILUPDSCSED             = "030";     //기일변경신청서
psp.C.GIILUPDPOSSCSED          = "030";     //특허_기일변경신청서 (as-is : 717)
psp.C.BYEONBYUNGSCSED          = "032";     //변론병합신청서
psp.C.GIJSCSED                 = "031";     //기일지정신청서
psp.C.BYEONRESUMESCSED         = "033";     //변론재개신청서
psp.C.JISINMUNITEM             = "538";     //증인신문사항
psp.C.SCGMOKCTSCSED            = "064";     //신체감정촉탁신청서
psp.C.DSBONSINMUN              = "741";     //당사자본인신문사항
psp.C.GSSDSCSED                = "043";     //공시송달신청서
psp.C.JUSOSDCHGSIN             = "880";     //주소/송달장소 변경신고서
psp.C.SEOJIBDOC                = "126";     //서증인부서
psp.C.JBSMDOC                  = "466";     //증거설명서
psp.C.SOCHA                    = "018";     //소취하서
psp.C.BANSOCHHADOC             = "753";     //반소취하서
psp.C.SOSOUNGDARIGUGA          = "116";     //소송대리허가신청 및 위임장
psp.C.BOJUNGGIHAN              = "710";     //보정기간연장신청서
psp.C.ECFAGRWITHDRAWSCSED      = "749";     //전자소송동의철회신청서
psp.C.JOSCSEDCHHADOC           = "742";     //조정신청취하서
psp.C.IHGYULIUISCSED           = "468";     //이행권고결정에 대한 이의신청서
psp.C.IHGYULIUICHHASCSED       = "750";     //이행권고결정에 대한 이의신청취하서
psp.C.HWAGYULIUISCSED          = "464";     //화해권고결정에 대한 이의신청서
psp.C.HWAGYULIUICHHASCSED      = "751";     //화해권고결정에 대한 이의신청취하서
psp.C.JOGYULIUISCSED           = "465";     //조정 갈음 결정에 대한 이의신청서
psp.C.JOGYULIUICHHASCSED       = "752";     //조정 갈음 결정에 대한 이의신청취하서
psp.C.ILBUCCHHADOC             = "019";     //소일부취하서
//E-FORM 양식 추가 End

//E-FORM 양식 추가 Start
psp.C.GIILPOSSCSED            = "124";     //기일연기신청서 (asis) 030
//E-FORM 양식 추가 End

//E-FORM 양식 추가 START
//재산명시신청서 321->303, 명시명령에 대한 이의신청서 254->322로 변경
psp.C.JAESANMYUNGSISIN        = "303";     //재산명시신청서
psp.C.MYUNGSIORDERIUISIN      = "322";     //명시명령에 대한 이의신청서
psp.C.SANGSORESTORATIONCUNGGU = "255";     //상소권회복청구
psp.C.JAESANLIST              = "256";     //재산목록및선서서
psp.C.JAESANLISTJJHGSIN       = "257";     //재산목록정정허가 신청서
psp.C.JAESANJAESEARCHSIN      = "524";     //재산조회재조회신청서
//E-FORM 양식 추가 END

//담보취소신청서, 권리행사최고 및 담보취소 신청서 사건명추가 Start
psp.C.DAMBOCANCELSIN          = "401";     //담보취소신청서
psp.C.GWONRIDAMBOCANCELSIN    = "404";     //권리행사최고 및 담보취소 신청서
//담보취소신청서, 권리행사최고 및 담보취소 신청서 사건명추가 End
psp.C.BJCBETCSIN              = "300";     //보저처분 기타신청서 추가

//신청서명추가 Start
psp.C.JESOJUNHOAHA            = "612";     //제소전화해 신청서
psp.C.SANGGAIMCHAGWON         = "339";     //상가임차권등기명령 신청서
//신청서명추가  End
psp.C.CHAEGWONGAAPSIN         = "102";     //채권가압류신청서
psp.C.GJDGWONGAAPSIN          = "106";     //근저당권부채권가압류신청서
psp.C.JSGWONBUCHAEGWONGAAPSIN = "136";     //전세권부채권가압류신청서
//[26A-PSP-0128]가상자산/가상자산이전청구권가압류신청서 추가
psp.C.VTULPRPTYGAAPSIN        = "140";     //가상자산가압류신청서
psp.C.VTULPRPTYTRFRGHCLMGAAPSIN = "141";   //가상자산이전청구권가압류신청서

//신청서명추가 Start
psp.C.JUTAEKIMCHAII           = "330";     //주택임차권등기명령에대한이의
psp.C.SANGGAIMCHAII           = "360";     //상가임차권등기명령에대한이의
//신청서명추가  End

//주택/상가 임차권등기명령에 대한 취소신청서 추가 Start
psp.C.JUTAEKIMCHACANCEL       = "361";     //주택임차권등기명령에대한취소
psp.C.SANGGAIMCHACANCEL       = "362";     //상가임차권등기명령에대한취소
//주택/상가 임차권등기명령에 대한 취소신청서 추가 End

//[][CJS4]신청서명 추가 start
psp.C.JAESOMR                 = "321";     //제소명령 신청서 추가

psp.C.BJGACHUCNACEL           = "261";     //(보존처분) 가처분취소 신청서
psp.C.BJGAAPCNACEL            = "161";     //(보존처분) 가압류취소 신청서
//[][CJS4]신청서명 추가 end

psp.C.UISAPYOSIGONGSDSIN      = "340";     //의사표시의 공시송달 신청서 추가

//문서코드추가
psp.C.GWASYEOHOIBO            = "734";     //과세정보회보서
psp.C.GEUMYUNGHOIBO           = "115";     //금융거래회보서

//진료기록감정신청서, 진료기록감정서, 신용정보 제출명령 신청서, 신용정보회신 추가 Start
psp.C.JINRYOSIN               = "571";     //진료기록감정신청서
psp.C.JINRYOGAMJUNG           = "973";     //진료기록감정서
psp.C.SINYONGSIN              = "971";     //신용정보 제출명령 신청서
psp.C.SINYONGHOIBO            = "972";     //신용정보회신
//진료기록감정신청서, 진료기록감정서, 신용정보 제출명령 신청서, 신용정보회신 추가 End

//문건코드 추가 Start
psp.C.GAMJUNG                 = "055";     //감정서
psp.C.SINCHEGAMJUNG           = "065";     //신체감정서
psp.C.GAMJUNGPYEONGGA         = "209";     //감정평가서
//문건코드 추가 End

//문건코드 추가 Start
psp.C.SAMCHEOMUJAJINSUL       = "252";     //제3채무자진술서
psp.C.SAMCHEOMUJAGOTACK       = "190";     //제3채무자의 권리공탁 신고서
psp.C.GWANSURITONGJI          = "181";     //등록관청의 수리통지서
psp.C.GWANBULSURITONGJI       = "182";     //등록관청의 불수리통지서
psp.C.GWANBOJUNGTONGJI        = "183";     //등록관청의 보정통지서
psp.C.RGSINGO                 = "103";     //권리신고서
//문건코드 추가 End

//문건코드 추가 START
psp.C.JIPHJECANSIN            = "101";     //집행해제(취소)신청
psp.C.ILBUJIPHJECANSIN        = "102";     //일부집행취소신청
psp.C.ASIS_HJESIN             = "138";     //차세대에서는 사용하지 않는 문건구분코드이며 차세대에서는 882, 884, 980으로 나누어짐. 오픈 직전 정리하여 해당 상수 삭제 필요 (asis) 해제신청서
psp.C.HJESIN                  = "882";     //압류해제 및 집행취소신청(채무자 개인회생/청구이의/파산면책) (as-is : 해제신청서)
psp.C.JHRMVAPLFRM             = "980";     //일부신청취하 및 집행해제신청서
psp.C.SINCHHAJIPHJESIN        = "605";     //신청취하 및 집행해제신청
psp.C.GAAPGIPDGCTSIN          = "202";     //가압류기입등기촉탁신청
psp.C.IMCHAGWONHJESIN         = "173";     //임차권등기명령해제신청
psp.C.SINCHUNGCHUIHA          = "604";     //신청취하서 추가
psp.C.EXECRTRCNAPLY           = "608";     //집행취소신청(채무자 등)
//문건코드 추가 END
psp.C.CPEMAILALRAMSIN         = "537";     //휴대전화를 통한 정보수신 신청서

//전자독촉 재구축 E-FORM 문건 코드 추가 START
psp.C.JIGUBMYUNGSIN           = "970";     //지급명령신청서 (as-is : 870)
psp.C.IMUIBJ                  = "242";     //보정서(임의보정) (as-is : 871)
psp.C.GITABJ                  = "872";     //보정서(보정명령에 의한 보정)
psp.C.INJISDBJ                = "873";     //인지액·송달료보정서
psp.C.IUISINBJINJI            = "874";     //이의신청에 따른 인지액·송달료 보정서
psp.C.REVENUEBJINJI           = "875";     //소송절차회부결정에 따른 인지액·송달료 보정서
psp.C.JOJUNGBJINJI            = "876";     //조정으로의 이행신청에 따른 송달료 보정서
psp.C.DEARIINSUNIMSIN         = "020";     //소송위임장 (as-is : 877)
psp.C.DEARIINHAEIMSIN         = "673";     //소송대리인 해임신고서 (as-is : 878)
psp.C.DEARIINSAIMSIN          = "025";     //소송대리인 사임신고서 (as-is : 879)
psp.C.DRAWALBJIUI             = "859";     //사법보좌관의 처분에 대한 이의신청서 (as-is : 880)
psp.C.JIGUBMYUNGIUI           = "858";     //지급명령에 대한 이의신청서 (as-is : 881)
psp.C.DRAWALBJIUICHHA         = "861";     //사법보좌관의 처분에 대한 이의신청 취하서 (as-is : 882)
psp.C.JIGUBMYUNGIUICHHA       = "862";     //지급명령에 대한 이의신청 취하서 (as-is : 883)
psp.C.JIGUBMYUNGCHHA          = "018";     //지급명령신청 (일부)취하서 (as-is : 884)
psp.C.PAPERSAGUNGITA          = "885";     //일반 독촉사건(‘차’) 기타
//전자독촉 재구축 E-FORM 문건 코드 추가 END

//송달문코드 주소보정명령등본 추가
psp.C.JUSOBOJUNGMRDB          = "415";

//기타집행 문건명  Start
psp.C.CGJCHSARHJESIN_NM       = "압류해제및취소신청서(채권자취하서)"; //압류해제및취소신청서(채권자취하서)
//기타집행 문건명  End

//가족관계등록비송관련 문건코드, 과태료/감치 관련신청서,등기촉탁 추가 Start
psp.C.GAENMSIN                = "500";     //개명허가신청서
psp.C.REGBCORSIN              = "501";     //등록부정정허가신청서
psp.C.FAMRELREGSIN            = "502";     //가족관계등록창설허가신청서
psp.C.NATCHUIDJASIN           = "618";     //국적취득자의창성창본허가신청서
psp.C.CHULSANGCONFIRMSIN      = "632";     //친생자 출샌신고를 위한 확인 신청서 추가
psp.C.CHULSANGHWAKINSIN       = "633";     //출생확인 신청서 추가
psp.C.SUGEOMORDERWIBAN        = "923";     //수검명령위반(감치)
psp.C.LEEHANGUIMUWIBAN        = "924";     //이행의무위반(감치)
psp.C.YANGYUKORDERWIBAN       = "902";     //양육비직접지금명령위반(과태료)
psp.C.DAMBOJEOGONGWIBAN       = "903";     //담보제공명령위반(과태료)
psp.C.LEEHANGORDERWIBAN       = "904";     //이행명령위반(과태료)
psp.C.DGCHOKTAKSIN            = "218";     //등기기입(말소)촉탁신청서
psp.C.WKSBISONGETC            = "BS999";   //가사기타신청서
psp.C.IUICHUIHA               = "039";     //이의취하서(과태료)
psp.C.UIGSEO                  = "413";     //의견서(검사)
psp.C.SUNJUNGDANGCHG          = "881";     //선정당사자 변경서 (asis) 민사집행-부동산 등 집행-당사자선정(취소/변경)서 ("029")
psp.C.HANGGOPOGI              = "806";     //항고포기서
psp.C.HWANBUSIN               = "226";     //환부신청서
psp.C.GNJDANGGWONBU_NM        = "근저당권부";
//가족관계등록비송관련 문건코드, 과태료/감치 관련신청서,등기촉탁 추가 End

//청탁금지법관련 양식 추가
psp.C.UIGSEOWIBANJA           = "890";     //의견서(청탁금지법위반의 위반자)
psp.C.GWBGCANCELSAYUSIN       = "891";     //과태료 부과 취소사유 신고서

psp.C.WSIMINFOSIN             = "955";     //원심사건기록열람신청서 문건코드 추가
psp.C.SDYENAPSIN              = "974";     //송달료 예납처리 신청서 문건코드 추가


//강제집행관련 신청서 추가 Start
psp.C.HUNGSICGMSIN            = "9901";      //형식적경매신청서
psp.C.GONGUMULBHHGM           = "17";        //공유물 분할을 위한 형식적 경매
psp.C.UCHIGWONHGM             = "18";        //유치권에 의한 형식적 경매
psp.C.CHUNGSANHGM             = "19";        //청산을위한 형식적 경매
psp.C.ETCHUNGSICGMSIN         = "99";        //기타  형식적 경매
psp.C.ETCGYUNGMAESIN          = "9902";      //기타  경매
psp.C.SOSONGWIIM              = "020";       //소송위임장
psp.C.SJJABAEDANGCHAEGWON     = "369";       //선정자 및 선정별 배당채권액 목록
psp.C.BAEDANGREQCHANGESIN     = "674";       //배당요구변경신청서
psp.C.BAEDANGREQSIN           = "684";       //배당요구신청서
psp.C.SAUPJAREGJUNGMYUNG      = "47";        //사업자등록증명원
psp.C.BOHUMGONGDAN            = "1";         //건강보험공단
psp.C.JUMUGWANSEO             = "2";         //주무관서코드
psp.C.BOHUMGONGDANCD          = "99";        //건강보험공단 구분코드
psp.C.JUMUGWANSEOCD           = "12";        //주무관서 구분코드
//강제집행관련  신청서 추가 End
psp.C.JHGWEXTEXT              = "○○지방법원 20○○가단○○○○호 집행력있는 판결정본"; //강제경매 집행권원 예시문구

psp.C.BIMILUIJISIN            = "722";       // 비밀유지명령 신청서

//판결서의 열람등 제한 신청서 추가 Start


//판결서의 열람등 제한 신청서 추가 End

//신청인자격 코드 추가 Start
psp.C.SCINJAGCD_10            = "10";      //당사자
psp.C.SCINJAGCD_11            = "11";      //참가인
psp.C.SCINJAGCD_12            = "12";      //대리인, 대표자, 소송수행자, 지배인
psp.C.SCINJAGCD_13            = "13";      //증인, 감정인 등
psp.C.SCINJAGCD_14            = "14";      //기타
//신청인자격 코드 추가 End

//신청 제한사유 코드 추가 Start
psp.C.SCINLMTSAYUCD_08        = "08";      //판결서 중에 사생활에 관한 중대한 비밀이 적혀 있고, 제3자에게 비밀 기재부분의 열람 등을 허용하면 사회생활에 지장이 클 우려가 있음
psp.C.SCINLMTSAYUCD_09        = "09";      //판결서 중에 영업비밀(부정경쟁방지 및 영업비밀보호에 관한 법률, 제2조와 제2호의 영업비밀을 말한다)이 적혀 있음
psp.C.SCINLMTSAYUCD_10        = "10";      //08, 09  모두 선택시
//신청 제한사유 코드 추가 End

//법적근거 코드 추가 Start
psp.C.LMTCANBASECD_01         = "01";      //민사소송법 제163조의2 제1항 단서, 민사판결서 열람 및 복사에 관한 규칙 제5조 제1항의 규정에 따라 변론공개금지사건에 관한,
psp.C.LMTCANBASECD_02         = "02";      //민사소송법 제163조의2 제4항, 제163조 제3항, 제1항, 민사판결서 열람 및 복사에 관한 규칙 제6조 제3항의 규정에 따라 비밀보호를 위한,
psp.C.LMTCANBASECD_03         = "03";      //01, 02 모두 선택시
//법적근거 코드 추가 End

//강제집행관련 신청서명 추가 Start
psp.C.BUDONGSANGJGMSIN_NM     = "부동산강제경매 신청서";
psp.C.JADONGCHAGJGMSIN_NM     = "자동차강제경매 신청서";
psp.C.GUNSULGIGGJGMSIN_NM     = "건설기계강제경매 신청서";
psp.C.SUNBAKGJGMSIN_NM        = "선박강제경매 신청서";
psp.C.HANGONGGIGJGMSIN_NM     = "항공기강제경매 신청서";
psp.C.GWANGUPGWANGJGMSIN_NM   = "광업권강제경매 신청서";
psp.C.UPUPGWONGJGMSIN_NM      = "어업권강제경매 신청서";
psp.C.SOSUNBAKGJGMSIN_NM      = "소형선박강제경매 신청서";

psp.C.BUDONGSANIMGMSIN_NM     = "부동산임의경매 신청서";
psp.C.JADONGCHAIMGMSIN_NM     = "자동차임의경매 신청서";
psp.C.GUNSULGIGIMGMSIN_NM     = "건설기계임의경매 신청서";
psp.C.SUNBAKIMGMSIN_NM        = "선박임의경매 신청서";
psp.C.HANGONGGIIMGMSIN_NM     = "항공기임의경매 신청서";
psp.C.GWANGUPGWANIMGMSIN_NM   = "광업권임의경매 신청서";
psp.C.UPUPGWONIMGMSIN_NM      = "어업권임의경매 신청서";
psp.C.SOSUNBAKIMGMSIN_NM      = "소형선박임의경매 신청서";
//강제집행관련 신청서명 추가 End

//강제집행관련 신청서 코드 추가 Start
psp.C.BUDONGSANGJGMSIN               = "01" ;  // 부동산강제경매신청서
psp.C.BUDONGSANIMGMSIN               = "02" ;  // 부동산임의경매신청서
psp.C.JADONGCHAGJGMSIN               = "03" ;  // 자동차강제경매신청서
psp.C.JADONGCHAIMGMSIN               = "04" ;  // 자동차임의경매신청서
psp.C.GUNSULGIGGJGMSIN               = "05" ;  // 건설기계강제경매신청서
psp.C.GUNSULGIGIMGMSIN               = "06" ;  // 건설기계임의경매신청서
psp.C.SUNBAKGJGMSIN                  = "07" ;  // 선박강제경매신청서
psp.C.SUNBAKIMGMSIN                  = "08" ;  // 선박임의경매신청서
psp.C.HANGONGGIGJGMSIN               = "09" ;  // 항공기강제경매신청서
psp.C.HANGONGGIIMGMSIN               = "10" ;  // 항공기임의경매신청서
psp.C.GWANGUPGWANGJGMSIN             = "11" ;  // 광업권강제경매신청서
psp.C.GWANGUPGWANIMGMSIN             = "12" ;  // 광업권임의경매신청서
psp.C.UPUPGWONGJGMSIN                = "13" ;  // 어업권강제경매신청서
psp.C.UPUPGWONIMGMSIN                = "14" ;  // 어업권임의경매신청서
psp.C.SOSUNBAKGJGMSIN                = "15";  // 소형선박강제경매신청서
psp.C.SOSUNBAKIMGMSIN                = "16";  // 소형선박임의경매신청서
//강제집행관련 신청서 코드 추가 End


//기타집행관련 신청서명 추가 Start
psp.C.CHAEGWONARCSMRSIN_NM    = "채권압류 및 추심명령 신청서";
psp.C.GARBARIUJCGARCSMRSIN_NM = "가압류를 본압류로 이전하는 채권압류 및 추심명령 신청서";
psp.C.CHAEGWONARJBMRSIN_NM    = "채권압류 및 전부명령 신청서";
psp.C.GARBARIUJCGARJBMRSIN_NM = "가압류를 본압류로 이전하는 채권압류 및 전부명령 신청서";
//기타집행관련 신청서명 추가 End

//비송 신청서 추가 Start
psp.C.BDBOSUGYULSIN           = "921D";    //보수결정신청(비단)
psp.C.BHBOSUGYULSIN           = "921H";    //보수결정신청(비합)
//비송 신청서 추가 End

//제증명 관련 추가 Start
//제증명 신청구분 코드
//psp.C.JJM_GBN_SA              = "01";      //사건별
//psp.C.JJM_GBN_DS              = "02";      //당사자별
//2024.05.22 CGJ 요청에 따른 제증명 신청구분 코드 변경
psp.C.JJM_GBN_SA              = "11";      //사건별
psp.C.JJM_GBN_DS              = "12";      //당사자별

//제증명 문건 코드
psp.C.SDJM                    = "080";     //송달증명
psp.C.HJJM                    = "081";     //확정증명
psp.C.HJJMSAM                 = "081C3";   //확정증명(채권압류및전부명령)

//집행문 온라인 발급 관련 추가 start
psp.C.JPJB_JHM                = "960";     //집행문(정본포함)
psp.C.SDJM_GJ                 = "961";     //송달증명(경정결정)

psp.C.JPJB_JHM_NM             = "집행문(정본포함)";
psp.C.SDJM_GJ_NM              = "송달증명(경정결정)";

psp.C.JJM_SIN_STAT_03         = "03";      //수동발급 상태코드 추가 (03:수동발급 진행중)
psp.C.JJM_SIN_STAT_04         = "04";      //수동발급 상태코드 추가 (04:수동발급 가능상태임)
//집행문 온라인 발급 관련 추가 end

//이행권고결정 제증명 추가 Start
psp.C.IHJB_JHM                = "118";
psp.C.IHJB_JHM_NM             = "이행권고결정정본(수통,재도)";

psp.C.IHJB_JHM_SUTONG         = "01";      //수통
psp.C.IHJB_JHM_JARDO          = "02";      //재도
//이행권고결정 제증명 추가 End

//항고취지 및 항고이유 변경신청서 등 e-Form 추가 Start
psp.C.HGMEANCHGSIN            = "976";     //항고취지변경신청서
psp.C.HGIYCHGSIN              = "977";     //항고이유변경신청
psp.C.HGMEANIYCHGSIN          = "978";     //항고취지 및 항고이유 변경신청서
//항고취지 및 항고이유 변경신청서 등 e-Form 추가 End

//제증명 문건 코드명
//@psp.C.SDJM_NM                 = "송달증명";
//@psp.C.HJJM_NM                 = "확정증명";
//@psp.C.HJJMSAM_NM              = "확정증명(채권압류및전부명령)";
//제증명 관련 추가 End

//제3채무자 진술최고 신청서 추가
psp.C.SAMCHEOMUJAJINSULCHGSIN = "105";     //제3채무자 진술최고 신청서

//가사 사건 자녀양육안내 소감문 제출 기능 추가
psp.C.CHILDGROWGDSOGAM        = "335";     //자녀양육안내 소감문

// 영상재판신청서 추가
psp.C.VJSIN = "993";
psp.C.VJSIN_NM = "영상재판신청서";

//2026.06.22. [PDRB]행정정보공동이용사전동의서 추가 Start
psp.C.HJINFOGDAGREDOC         = "917";
psp.C.HJINFOGDAGREDOC_NM      = "행정정보 공동이용 사전동의서";
//2026.06.22. [PDRB]행정정보공동이용사전동의서 추가 End

//문서명을 직접 입력해야 하는 문건코드
// psp.C.INPUTYN = new Array();
// psp.C.INPUTYN.push(791);  //기타주장서면
// psp.C.INPUTYN.push(792);  //기타증거서면
// psp.C.INPUTYN.push(793);  //기타보정서면
// psp.C.INPUTYN.push(794);  //기타 당사자표시관련
// psp.C.INPUTYN.push(795);  //기타 소송대리관련
// psp.C.INPUTYN.push(796);  //기타 기일 및 진행관련
// psp.C.INPUTYN.push(797);  //기타 타기관회신문서
// psp.C.INPUTYN.push(798);  //기타 상소/취하관련
// psp.C.INPUTYN.push(999);  //기타
// psp.C.INPUTYN.push(622);  //기타신청서 //기타신청서 추가
// psp.C.INPUTYN.push(657);  //각종허가서(관리위원허가사항) //각종허가서(관리위원허가사항) 추가
// psp.C.INPUTYN.push(656);  //각종허가서(재판부허가사항) //각종허가서(재판부허가사항) 추가
// psp.C.INPUTYN.push(577);  //기타 허가(보고)서 //기타 허가(보고)서 추가
// psp.C.INPUTYN.push(829);  //자본변경허가신청서(주주의권리변경및신주발행) //자본변경허가신청서(주주의권리변경및신주발행) 추가
// psp.C.INPUTYN.push(650);  //회생계획안(회생계획변경신청포함) //회생계획안(회생계획변경신청포함) 추가
psp.C.INPUTYN                 = [ 791, 792, 793, 794, 795, 796, 797, 798, 999, 622, 657, 656, 577, 829, 650 ]; //문서명을 직접 입력해야 하는 문건코드

//첨부문서종류코드
psp.C.ADK_JG                  = "01";      //증거(입증,소명)
psp.C.ADK_CB                  = "02";      //첨부
//@psp.C.ADK_XML                 = "03";      //메인문서.xml
psp.C.ADK_PDF                 = "04";      //메인문서.pdf
//@psp.C.ADK_QSTXML              = "10";      //질문지.xml
psp.C.ADK_QSTPDF              = "11";      //질문지.pdf
psp.C.ADK_JUPPDF              = "13";      //접수증명.pdf
psp.C.ADK_MEAN                = "20";      //취지파일
psp.C.ADK_WONIN_IY            = "21";      //원인/이유파일
psp.C.ADK_RCRT                = "22";      //화해조항 파일   //제소전화해 화해조항 첨부문서종류 추가
psp.C.ADK_MANYDSW             = "30";      //원고CVS
psp.C.ADK_MANYDSP             = "31";      //피고CVS
psp.C.ADK_PROPERTY            = "38";      //법인자산 목록파일 //법인 자산목록 첨부문서 종류코드 추가 //[]37->38 로 변경.
psp.C.ADK_JSIN                = "40";      //증거관련 신청서 별지파일
psp.C.ADK_MANYDS3             = "45";      //제3채무자CVS //전자채권압류추심결정(타채)사건의 전자결정경정(카경)의 제3채무자 입력프로그램 개선
psp.C.ADK_DRBSONG             = "39";      //법인회생 대량발송송달부CSV

psp.C.ADK_MANYCGJ             = "32";      //채권자 목록파일 //채권자 첨부문서 종류코드 추가

//시부인표 목록파일 //시부인표 첨부문서 종류코드 추가 START
psp.C.ADK_SIBUIN              = "33";      //시부인표 CSV (파산용)
psp.C.ADK_DAMBO               = "34";      //회생 담보권자 (회생용)
psp.C.ADK_CGJ                 = "35";      //회생 채권자 (회생용)
psp.C.ADK_BULJOSE             = "36";      //벌금/조세 (회생용)
psp.C.ADK_JUJIBUN             = "37";      //주주/지분권자 (회생용)
//시부인표 목록파일 //시부인표 첨부문서 종류코드 추가 END

psp.C.ADK_GIGEGIGU            = "41";      //기계기구목록 파일
psp.C.ADK_JHGW                = "42";      //집행권원 파일
psp.C.ADK_MOKMULANNEXED       = "43";      //기타집행의 목적물 별지파일
psp.C.ADK_BSB                 = "23";      //비식별 첨부(형사)

//문서상태코드
psp.C.TMP_SAVE                = "1";       //작성중(임시저장)
psp.C.DOC_CONFIRM             = "2";       //작성확인
psp.C.DOC_SIGNED_REQ          = "3";       //서명요청
psp.C.DOC_JC_READY            = "4";       //제출대기
psp.C.TMP_SJIB                = "5";       //서증인부서 제출대기

//입력단계구분코드
//@psp.C.INPUT_JC                = 6;         //확인및제출

//상고인피상고인 구분상수, [CJS2]항소인피항소인 구분상수 추가
//@psp.C.SGIN                    = "5";       //상고인
//@psp.C.PSGIN                   = "6";       //피상고인
//@psp.C.HSIN                    = "1";       //항소인
//@psp.C.PHSIN                   = "2";       //피항소인

//소가산정 관련 변수 추가 및 수정  (50,000,100원 -> 100,000,000원로 변경/소가 사전이 불가능한 경우 추가)
psp.C.SOGA_AMT                = "100000000"; //소송목적가액 100,000,000원
psp.C.INJI_AMT                = "455000"; //인지액 50,000,100 * 0.0046 = 230,000원 // 100,000,000 *0.0040 +55,000 = 455,000원
//@psp.C.SG_INJI_AMT             = "910000"; //인지액 50,000,100 * 0.0046 = 230,000원 // 100,000,000 *0.0040 +55,000 * 2 = 910,000원

psp.C.SOGA_AMT_JAESAN         = "50000000"; //소가를 산출할 수 없는 재산권상의 소 및 비재산권상의 소인 경우 50,000,000원(20,000,100 -> 50,000,000으로)
//소가산정 관련 변수 추가 End
//시군법원 소가 체크 기준, 시군법원타입 추가
//소액기준 2000만원에서 3000만원으로 변경
psp.C.SOGA_AMT_SIGUN          = 30000000;
psp.C.SIGUNBUBTYPCD           = "80";
//소액기준 2000만원에서 3000만원으로 변경
psp.C.SMALL_AMT               = 30000000; //소액기준 추가

//송달료 3020에서 3060으로 수정
//법원송달수수료 인상에 따른 시스템 변경요청
//8월 1일 송달료 인상에 따른 송달료 안내 및 계산법 변경(3190에서 3250으로)
//2014.02.01 특별송달료 인상에 따른 송달료 변경(3250원->3550원)
//1회 송달 기준금 인상 적용 (3550원 -> 3700원)
//송달료 인상에 따른 시스템 수정 (3700원 -> 4500원)
//송달료 인상에 따른 시스템 수정(4500->4700)
//송달료 인상에 따른 시스템 수정(4700->4800)
//송달료 인상에 따른 시스템 수정(4800->5100)
//송달료 인상에 따른 시스템 수정(5100->5200)
//[25A-PSP-0031] 송달료 인상에 따른 시스템 수정(5200원 -> 5500원)
//[26A-PSP-0083] 송달료 인상에 따른 시스템 수정(5500원 -> 5640원)
psp.C.SD_FEE                  = "5640";
psp.C.SMS_FEE                 = "17";      //1회 문자 발송 요금 17원
psp.C.SINSA_INJI_AMT          = "1000";    //신청사건 인지액 1000원
//1회 송달 기준금 인상 적용 (3195원 -> 3330원)
psp.C.SD_DS_FEE               = "3330";    //회생파산 항고 전자시 송달료 10% 감액 //회생파산 추가

psp.C.JHG_SD_FEE              = "16500";   //집행관송달료 추가(기준 : 서울소재지역 야간특별송달료)

//인지환급 관련 송달물 코드(CD031)
psp.C.INGI_GENERAL_TONG       = "823";     //인지환급 통지서
psp.C.INGI_ERROR_TONG         = "916";     //과오납 통지서

//인지환급 관련 문서 코드(CD018)
psp.C.INGI_GENERAL            = "120";     //인지환급 청구서
psp.C.INGI_ERROR              = "719";     //과오납 반환 청구서
psp.C.INGI_DPCG               = "726";     //인지환급및과오납금반환 대표청구인 신고서

psp.C.INGI_GENERAL_NM         = "인지액환급청구"; //인지액환급청구서 명 상수 추가

//전자납부 처리 정보
psp.C.PAY_PRC_N               = "N";       //미처리
psp.C.PAY_PRC_Y               = "Y";       //처리
psp.C.PAY_PRC_D               = "D";       //대기
psp.C.PAY_PRC_C               = "C";       //취소
psp.C.PAY_PRC_F               = "F";       //계좌이체 실패

//전자납부방식
psp.C.PAY_WAY_C               = "001";     //신용카드
psp.C.PAY_WAY_A               = "002";     //계좌이체

//가상계좌추가
psp.C.PAY_WAY_V               = "003";     //가상계좌

psp.C.PAY_WAY_M               = "005";     //휴대폰소액결제

//가상계좌 납부상태코드
//김경한, 가상계좌 납부상태코드 추가
psp.C.NB_STAT_0               = "00";       //제출실패
psp.C.NB_STAT_1               = "01";       //발급
psp.C.NB_STAT_2               = "02";       //납부완료
psp.C.NB_STAT_3               = "03";       //동기화실패
psp.C.NB_STAT_4               = "04";       //동기화완료
psp.C.NB_STAT_99              = "99";      //보관금동기화실패
psp.C.NB_STAT_T               = "T0";       //접수실패(30회이상)
psp.C.NB_STAT_F               = "F0";       //FAIL


//안전결제 금액 ecf.xml 도 수정 필요
//안심결제 금액 0원으로 수정
//@psp.C.SAFE_PAY                = 0;         //안심결제금액의 기준값을 300,000원으로 상향조정

//안전결제 최소 금액
//안심결제 금액 0원으로 수정
//@psp.C.SAFE_MIN_PAY            = 0;         //안심결제금액의 기준값을 300,000원으로 상향조정

//PG수수료율 변경시 149번에도  smartpayinfo관련도 수정
//전자지불 과금수수료
psp.C.PG_RATE                 = 2.41;
//휴대폰소액결제 수수료
psp.C.PG_RATE_MB              = 6.98;

//PG최저 수수료
psp.C.PG_FEE_MIN              = 200;

//정액인지액
//전자소송인지액 할인률 적용
psp.C.FIX_IJAMT               = 450;

//조회기간 정보
psp.C.MAX_DAY_COUNT           = 31;        //최대 31일
psp.C.MAX_DAY_COUNT7          = 7;         //최대 7일
psp.C.MAX_DAY_COUNT365        = 365;       //최대 365일

//이전일자 추가
//@psp.C.PRE_DAY_7               = "-6";      //7일전 일자 조회
//@psp.C.PRE_DAY_30              = "-29";     //30일전 일자 조회
//@psp.C.PRE_DAY_14              = "-13";     //14일전 일자 조회 //14일전 일자 조회를 위해 추가 //누락된 변수 추가

//선정자 구분코드[CD093]
psp.C.SJDSJ                   = "1";  // 선정당사자
psp.C.SJJ                     = "2";  // 선정자
//@psp.C.SJDS_GR_A               = "A";

//전자납부 PrePage정보
psp.C.SjPREPAGE               = "PSPA0YM01";  //소장
psp.C.MGPREPAGE               = "PSPA0YM02";  //소장외서류
psp.C.PAYPREPAGE              = "PSP511M01";  //소송비용납부(조회)
psp.C.SSPAYPREPAGE            = "PSP512M01";  //상소소송비용납부(조회)
psp.C.MSPREPAGE               = "PSP221M01";  //진행중사건
psp.C.JgOrdPREPAGE            = "PSP236F01";  //지급명령신청서 일괄납부
psp.C.JgOrdBojungPREPAGE      = "PSP22JM01";  //전자독촉 일괄보정
psp.C.RTNFACTREQPREPAGE       = "PSP261F01";     //사실조회서회신

psp.C.PAYPAGE                 = "PSP513M01"; //소송비용납부(단건)


//전자서명시 파일임시저장 경로
psp.C.TMPFILEPATH             = "/SCAN/";
//@psp.C.ROOT                    = "/";
//@psp.C.CREATEFOLDER            = "/SCAN";


//카드사정보
psp.C.CRDCD_CD_KB                      = "01";      //국민카드
psp.C.CRDCD_CD_BC                      = "02";      //비씨카드
psp.C.CRDCD_CD_SM                      = "06";      //삼성카드
psp.C.CRDCD_CD_HD                      = "08";      //현대카드
psp.C.CRDCD_CD_SH                      = "09";      //신한카드
psp.C.CRDCD_CD_LT                      = "10";      //롯데카드
psp.C.CRDCD_CD_HN                      = "12";      //하나카드
psp.C.CRDCD_CD_GJ                      = "13";      //광주은행
psp.C.CRDCD_CD_SB                      = "14";      //수협은행
psp.C.CRDCD_CD_JJ                      = "15";      //제주은행
psp.C.CRDCD_CD_JB                      = "16";      //전북은행
psp.C.CRDCD_CD_IN                      = "20";      //해외카드
psp.C.CRDCD_CD_WR                      = "21";      //우리카드
psp.C.CRDCD_CD_NH                      = "22";      //농협카드
psp.C.CRDCD_CD_SY                      = "23";      //산업은행
psp.C.CRDCD_CD_CT                      = "24";      //씨티은행


//MPI인증구분코드
//@psp.C.WH_MPI                  = "4599000000000000"; //외환카드
//@psp.C.GJ_MPI                  = "4599520000000000"; //광주은행
//@psp.C.SY_MPI                  = "4655230000000000"; //산업은행
//@psp.C.SB_MPI                  = "4567029000000006"; //수협은행
//@psp.C.JB_MPI                  = "4599030000000000"; //전북은행
psp.C.HN_MPI                  = "4570473000000001"; //하나카드
psp.C.CT_MPI                  = "4539350000000000"; //씨티은행
psp.C.WR_MPI                  = "5387200000000001"; //우리카드
psp.C.LT_MPI                  = "4670080000000000"; //롯데카드

//XMPI인증구분코드
psp.C.SM_XMPI                 = "51";      //삼성카드
psp.C.HD_XMPI                 = "61";      //현대카드
psp.C.LT_XMPI                 = "71";      //롯데카드
psp.C.SH_XMPI                 = "81";      //신한카드
psp.C.JJ_XMPI                 = "42";      //제주은행
psp.C.NH_XMPI                 = "91";      //농협카드
psp.C.KB_XMPI                 = "11";      //국민카드

//신규인증방식(MPI2) 파람 Start
//MPI Extra Param 정보
//@psp.C.APVL_SELLER_ID_LT       = "1068106499";
//@psp.C.MID                     = "M200607016499H";
//@psp.C.BUSINESSTYPE            = "H";
//@psp.C.SUB_APVL_SELLER_ID_LT   = "1168119477";

//@psp.C.MPI2_CTL_RSLT           = 12006;     //결과코드 정보
//신규인증방식(MPI2) 파람 End

//법원코드
psp.C.DABUB                   = "000100";  //대법원
psp.C.PTBUB                   = "000700";  //특허법원
psp.C.ECFBUB                  = "ECF000";  //법원정보가 없을 때 임시저장용

//강릉지원, 춘천지방법원 상수 선언
psp.C.GRJIWON                 = "000261";  //강릉지원
psp.C.CCJIBUB                 = "000260";  //춘천지방법원

psp.C.INCHUNBUB               = "000240";  //인천지방법원
psp.C.BUCHUNJI                = "000241";  //인천지방법원부천지원
psp.C.ULSANBUB                = "000411";  //울산지방법원
psp.C.SUWONBUB                = "000250";  //수원지방법원
psp.C.SUNGNAMJI               = "000251";  //수원지방법원 성남지원
psp.C.YEOJUJI                 = "000252";  //수원지방법원 여주지원
psp.C.PYUNGTAKJI              = "000253";  //수원지방법원 평택지원
psp.C.ANYANGJI                = "000254";  //수원지방법원 안양지원
psp.C.ANSANJI                 = "250826";  //수원지방법원 안산지원


//selOpt공통
psp.C.SEL_OPT1                = "1";
psp.C.SEL_OPT2                = "2";
psp.C.SEL_OPT3                = "3";
psp.C.SEL_OPT4                = "4";
psp.C.SEL_OPT5                = "5";       //거래번호 조회 추가

//계좌이체유형
//@psp.C.AT_OPT_INDI             = "001";     //개인
//@psp.C.AT_OPT_BUBIN            = "002";     //법인

//신용카드유형
//@psp.C.CARD_OPT_INDI           = "001";     //개인
//@psp.C.CARD_OPT_BUBIN          = "002";     //법인
//@psp.C.CARD_OPT_FOREIGN        = "003";     //해외

//신용카드 결제방식
psp.C.CARD_CERT_MEANS_GEN           = "GEN";
psp.C.CARD_CERT_MEANS_ISP           = "ISP";
psp.C.CARD_CERT_MEANS_XMPI          = "XMPI";
psp.C.CARD_CERT_MEANS_KMPI          = "KMPI";
psp.C.CARD_CERT_MEANS_SMPI          = "SMPI";


//당사자 인격 구분코드
psp.C.DS_ING_01               = "01";      //자연인
psp.C.DS_ING_02               = "02";      //법인
psp.C.DS_ING_03               = "03";      //비법인
psp.C.DS_ING_04               = "04";      //국가
psp.C.DS_ING_05               = "05";      //지방자치단체
psp.C.DS_ING_10               = "10";      //검사 (인격구분 추가)
//psp.C.DS_ING_04H              = "04H";     //행정청 (인격구분 추가)
psp.C.DS_ING_21                = "21";     //행정청 (인격구분 추가)(as-is:04H 자리수 문제로 시스템에 등록되지 않음)

psp.C.DS_ING_06               = "06";      //외국인 (인격구분 추가)
psp.C.DS_ING_07               = "07";      //미성년자 (인격구분 추가)
psp.C.DS_ING_08               = "08";      //한정치산자 (인격구분 추가)
psp.C.DS_ING_09               = "09";      //금치산자 (인격구분 추가)
psp.C.DS_ING_11               = "11";      //과세면제대상법인,단체 (인격구분 추가)
psp.C.DS_ING_12               = "12";      //세액50%감면대상법인,단체 (인격구분 추가)
psp.C.DS_ING_14               = "14";      //법원 (인격구분 추가)
psp.C.DS_ING_13               = "13";      //외국법인 (인격구분 추가)
psp.C.DS_ING_99               = "99";      //기타 (인격구분 추가)
//피성년후견인등 추가
psp.C.DS_ING_15               = "15";      //피성년후견인
psp.C.DS_ING_16               = "16";      //피한정후견인
psp.C.DS_ING_17               = "17";      //피특정후견인
psp.C.DS_ING_18               = "18";      //피임의후견인
psp.C.DS_ING_19               = "19";      //비법인
psp.C.DS_ING_20               = "20";      //내국인

//납부확인증 height 사이즈정보
//@psp.C.PAY_YSJ_IJ              = 555;       //인지액만 존재
//@psp.C.PAY_YSJ_SD              = 610;       //송달료만 존재
//@psp.C.PAY_YSJ_IJSD            = 767;       //인지액, 송달료 존재

//사건번호 시작 년도
psp.C.SA_YEAR                    = 1998;

//소송유형
psp.C.SO_KIND_ALL =  "ALL";    //전체
psp.C.SO_KIND_PCV =  "PCV";    //민사
psp.C.SO_KIND_PPT =  "PPT";    //특허
psp.C.SO_KIND_PHJ =  "PHJ";    //항고재항고
psp.C.SO_KIND_PET =  "PET";    //기타사건
psp.C.SO_KIND_PKS =  "PKS";    //가사
psp.C.SO_KIND_PHS =  "PHS";    //행정
psp.C.SO_KIND_PGO =  "PGO";    //공시최고
psp.C.SO_KIND_PHP =  "PHP";    //회생파산
psp.C.SO_KIND_PDC =  "PDC";    //전자독촉
psp.C.SO_KIND_PJH =  "PJH";    //강제집행
psp.C.SO_KIND_PGJ =  "PGJ";    //기타집행
psp.C.SO_KIND_PGW =  "PGW";    //과태료
psp.C.SO_KIND_PEG =  "PEG";    //비송,과태료
psp.C.SO_KIND_PJG =  "PJG";    //민사집행
psp.C.SO_KIND_PJJ =  "PJJ";    //재산조회
psp.C.SO_KIND_PEB =  "PEB";    //비송
psp.C.SO_KIND_PKA =  "PKA";    //민사신청
psp.C.SO_KIND_PHG =  "PHG";    //형사
psp.C.SO_KIND_PHB =  "PHB";    //형사보호
psp.C.SO_KIND_PYJ =  "PYJ";    //영장
psp.C.SO_KIND_PGS =  "PGS";    //즉결
psp.C.SO_KIND_PGB =  "PGB";    //형사가정/아동
psp.C.SO_KIND_PHY =  "PHY";    //약식

psp.C.SO_KIND_PCV_NM = "민사";
psp.C.SO_KIND_PPT_NM = "특허";
psp.C.SO_KIND_PHJ_NM = "항고재항고";
psp.C.SO_KIND_PKA_NM = "민사신청";
psp.C.SO_KIND_PET_NM = "기타사건";
psp.C.SO_KIND_PKS_NM = "가사";
psp.C.SO_KIND_PHS_NM = "행정";
psp.C.SO_KIND_PGO_NM = "공시최고";
psp.C.SO_KIND_PHP_NM = "회생파산";
psp.C.SO_KIND_PDC_NM = "민사(지급명령)";
psp.C.SO_KIND_PJH_NM = "강제집행";
psp.C.SO_KIND_PGJ_NM = "기타집행";
psp.C.SO_KIND_PGW_NM = "과태료";
psp.C.SO_KIND_PEG_NM = "비송,과태료";
psp.C.SO_KIND_PJG_NM = "민사집행";
psp.C.SO_KIND_PJJ_NM = "재산조회";
psp.C.SO_KIND_PEB_NM = "비송";
psp.C.SO_KIND_PHG_NM = "형사";
psp.C.SO_KIND_PHB_NM = "형사보호";
psp.C.SO_KIND_PYJ_NM = "영장";
psp.C.SO_KIND_PGS_NM = "즉결";

//엄무그룹구분
//@psp.C.BIZ_GROUP_Z             = "Z";
//@psp.C.BIZ_GROUP_S             = "S";
//@psp.C.BIZ_GROUP_Y             = "Y";
//@psp.C.BIZ_GROUP_M             = "M";

//서증분할갯수
//@psp.C.SEOJDIVCNT              = "10";

//
psp.C.DS                      = "DS";
//psp.C.DR                      = "DR";

//전자문서 작성자 구분코드
psp.C.WRITER_GBNCD_DS                = "BT" ;  // 당사자
psp.C.WRITER_GBNCD_DR                = "AG" ;  // 대리인
psp.C.WRITER_GBNCD_ETC               = "ET" ;  // 제3자
psp.C.WRITER_GBNCD_DRMEM             = "CA" ;  // 담당대리인
psp.C.WRITER_GBNCD_IHREL             = "IP" ;  // 이해관계인

// 법무사유형 대리인자격 확인
psp.C.BUBMU_DR_DR                    = "AG" ;  // 법무사유형이 대리인
psp.C.BUBMU_DR_MD                    = "MD" ;  // 로그인한 법무사는 등록이 안되어 있고 법무사법인이 대리인
psp.C.BUBMU_DR_MY                    = "MY" ;  // 법무사유형이 대리인자격으로 나의사건등록 가능
psp.C.BUBMU_DR_NA                    = "NA" ;  // 법무사유형이 대리인자격 안됨

//소송관계인유형코드(코드 상수) LWSTRLTNR_를 붙여 TOBE 코드를 만들었음
psp.C.LWSTRLTNR_DANGSA               = "01"; //당사자
psp.C.LWSTRLTNR_CHAMGA               = "02"; //참가인
psp.C.LWSTRLTNR_DAERI                = "03"; //대리인
psp.C.LWSTRLTNR_JI                   = "04"; //증인
psp.C.LWSTRLTNR_GAMIN                = "05"; //감정인
psp.C.LWSTRLTNR_JW                   = "06"; //전문심리위원
psp.C.LWSTRLTNR_JOWIWON              = "07"; //조정위원
psp.C.LWSTRLTNR_POL                  = "08"; //경찰청
psp.C.LWSTRLTNR_SPO                  = "09"; //검찰청
psp.C.LWSTRLTNR_SANGDAMUIWON         = "10"; //상담위원
psp.C.LWSTRLTNR_GWANGAEIN            = "11"; //관계인
psp.C.LWSTRLTNR_HGIN                 = "12"; //후견인
psp.C.LWSTRLTNR_HPCHAEMOO            = "13"; //채무자
psp.C.LWSTRLTNR_HPCHAEGWON           = "14"; //채권자
psp.C.LWSTRLTNR_HPPASANGWANJAE       = "15"; //파산관재인
psp.C.LWSTRLTNR_HPJOSA               = "16"; //조사위원
psp.C.LWSTRLTNR_HPGAM                = "17"; //감사위원
psp.C.LWSTRLTNR_HPGWANRI             = "18"; //관리인
psp.C.LWSTRLTNR_HPGAMSA              = "19"; //감사
psp.C.LWSTRLTNR_LEEHAEGWANGYEOINDR   = "1F"; //이해관계인대리인
psp.C.LWSTRLTNR_LEEHAEGWANGYEOIN     = "20"; //이해관계인
psp.C.LWSTRLTNR_MAESUIN              = "21"; //매수인
psp.C.LWSTRLTNR_HGGAMDOKIN           = "23"; //후견감독인
psp.C.LWSTRLTNR_GIKMUDAEHANG         = "24"; //직무대행자
psp.C.LWSTRLTNR_IMSIHOOOGYEON        = "27"; //임시후견인
psp.C.LWSTRLTNR_KSJMHUGAM            = "28"; //전문후견감독위원
psp.C.LWSTRLTNR_PIGOIN               = "29"; //피고인
psp.C.LWSTRLTNR_ETC                 = "99"; //기타

psp.C.LWSTRLTNR_INJRD                = "30"; //피해자
psp.C.LWSTRLTNR_DGNS                 = "31"; //진단전문가
psp.C.LWSTRLTNR_STMT                 = "32"; //진술조력인
psp.C.LWSTRLTNR_RCLTN                = "33"; //화해권고위원
psp.C.LWSTRLTNR_CNSG                 = "34"; //위탁보호위원


//문서 전자서명상태코드
psp.C.READY_ELC_SIGNED        = "01";      //서명대기
psp.C.PART_ELC_SIGNED         = "02";      //일부서명
psp.C.FINISH_ELC_SIGNED       = "03";      //서명완료

//전자서명상태코드
psp.C.ELC_REQ                 = "01";      //서명요청
psp.C.ELC_FINISH              = "02";      //서명완료


//시스템 코드
//@psp.C.SYS_CD_ECF              = "ECF";

//청구취지/청구원인 MAX 바이트값
//@psp.C.MAX_TA_CC_TEXT          = "1000";    //청구취지 글자수
//@psp.C.MAX_TA_CC_BYTE          = "2000";    //청구취지 바이트수
//@psp.C.MAX_TA_CW_TEXT          = "2000";    //청구원인 글자수
//@psp.C.MAX_TA_CW_BYTE          = "4000";    //청구원인 바이트수

//지급명령 청구취지 MAX 바이트값 추가 Start
psp.C.MAX_TA_CC_TEXT_WDC      = "2000";
psp.C.MAX_TA_CC_BYTE_WDC      = "6000";
//지급명령 청구취지 MAX 바이트값 추가 End

//거주지 또는 의무이행지 법원에 해당하는 사건명코드 리스트
//@psp.C.GUANHAL_SA_NM_CD        = "14,9Q,78,22,66,63,67,19,26,64,16,65,72,25";

//대법원 소재지관할법원
//@psp.C.DAEBUB_GUANHAL          = "서울중앙지방법원";

//법무부 소재지관할법원
//@psp.C.BUBMU_GUANHAL           = "수원지방법원안양지원";

//전자납부 단건 다건정보, 제출대기목록
//@psp.C.PRE_PAGE_DET_710_1      = "710_1";
//psp.C.PRE_PAGE_DET_710_9      = "710_9";
psp.C.PRE_PAGE_ID_ELCTN_PAY_SGCS = "PSP513M01";
psp.C.PRE_PAGE_ID_ELCTN_PAY_MLTCS = "PSP514M01";
psp.C.PRE_PAGE_ID_ELCTN_PAY_MLTCS_GIVE_ORD = "PSP514M01_1";
//@psp.C.PRE_PAGE_DET_210_3      = "210_3";
//@psp.C.PRE_PAGE_DET_710_9_1    = "710_9_1"; //[][WDC2], 김경한 추가

//납부자 구분(당사자/대리인) 구분
psp.C.NBJ_GBN_DS              = "BTPRT";      //당사자
psp.C.NBJ_GBN_DR              = "AGNT";      //대리인

//납부 종류 코드 (PspConst.java 에도 동일하게 수정)
//기본적으로 납부비용종류코드(PAY_CST_KND_CD) 이나 송달료 자동납부는 없어서 별도 코드로 채번 (화면에서만 사용)
psp.C.PAYCD_IJ                = "002";   //인지액
psp.C.PAYCD_IJ_KO             = "인지액";   //인지액
psp.C.PAYCD_SD                = "001";   //송달료
psp.C.PAYCD_SD_KO             = "송달료";   //송달료
psp.C.PAYCD_BG                = "004";   //법원보관금
psp.C.PAYCD_BG_KO             = "보관금";   //법원보관금
psp.C.PAYCD_SD_AUTO           = "001AUTO";   //송달료자동납부 ,
psp.C.PAYCD_SD_AUTO_KO        = "송달료자동납부";   //송달료자동납부
psp.C.PAYCD_SD_AUTO_RF        = "001AUTORF";   //송달료자동납부환급
psp.C.PAYCD_SD_AUTO_RF_KO     = "송달료자동납부환급";   //송달료자동납부환급

//보관금종류코드
psp.C.BG_AMT_KINDCD_01        = "01";
psp.C.BG_AMT_KINDCD_01_NM     = "민사예납금";
psp.C.BG_AMT_KINDCD_02        = "02";
psp.C.BG_AMT_KINDCD_02_NM     = "경매예납금";
psp.C.BG_AMT_KINDCD_09        = "09";
psp.C.BG_AMT_KINDCD_09_NM     = "재산조회예납금";
psp.C.BG_AMT_KINDCD_10        = "10";
psp.C.BG_AMT_KINDCD_10_NM     = "채권등매각대금";
psp.C.BG_AMT_KINDCD_11        = "11";
psp.C.BG_AMT_KINDCD_11_NM     = "진술최고비용";


//반소 청구취지, 독립 청구취지 구분 코드
psp.C.BAN_SO_CG_CW            = "20";      //반소
psp.C.DOC_LIP_CG_CW           = "30";      //독립

psp.C.BAN_CG_CW               = "반소 청구취지 및 청구원인 변경신청";
//@psp.C.BAN_CG                  = "반소 청구취지 변경신청";
//@psp.C.BAN_CW                  = "반소 청구원인 변경신청";

psp.C.DOC_CG_CW               = "독립당사자 청구취지 및 청구원인 변경신청";
//@psp.C.DOC_CG                  = "독립당사자 청구취지 변경신청";
//@psp.C.DOC_CW                  = "독립당사자 청구원인 변경신청";

//멀티미디어 주장자료
psp.C.MULTIMEDIA_JU_JANG      = "735";

//전자소송전환허가 신청서
//@psp.C.JUNJA_SOSONG_HUGA       = "733";


//소송 구분 sosong_gbncd

psp.C.PAPER_SOSONG            = "1";       //종이소송
psp.C.ELC_SOSONG              = "2";       //전자소송

//권한정보
//@psp.C.AUTH_JCHUl              = "authJchul";
//@psp.C.AUTH_SDCFM              = "authSdcfm";
//@psp.C.AUTH_SASCH              = "authSasch";
//@psp.C.AUTH_ELPAY              = "authElpay";
//@psp.C.AUTH_SIGND              = "authSignd";

//사건구분 saGbn
//@psp.C.SAGBN_MU                = "021";     //머
//@psp.C.SAGBN_GD                = "001";     //가단
//@psp.C.SAGBN_GH                = "002";     //가합
//@psp.C.SAGBN_GS                = "003";     //가소
//@psp.C.SAGBN_JAEMU             = "064";     //재머
//@psp.C.SAGBN_JAEGD             = "050";     //재가단
//@psp.C.SAGBN_JAEGH             = "051";     //재가합
//@psp.C.SAGBN_JAEGS             = "052";     //재가소
//@psp.C.SAGBN_NA                = "004";     //나
//@psp.C.SAGBN_JAENA             = "053";     //재나
//@psp.C.SAGBN_DA                = "005";     //다
//@psp.C.SAGBN_JAEDA             = "054";     //재다

//항고 관련
//@psp.C.SAGBN_RA                = "007";     //라
//@psp.C.SAGBN_MA                = "009";     //마
//@psp.C.SAGBN_G                 = "048";     //그
//@psp.C.SAGBN_JAERA             = "168";     //재라
//@psp.C.SAGBN_JAEMA             = "123";     //재마
//@psp.C.SAGBN_JAEG              = "124";     //재그
//@psp.C.SAGBN_H                 = "032";     //흐
//@psp.C.SAGBN_HI                = "130";     //히
//@psp.C.SAGBN_JAEH              = "275";     //재흐

//가사항고재항고, 행정항고재항고 사건구분추가 Start
//@psp.C.SAGBN_B                 = "026";     //브
//@psp.C.SAGBN_JAEB              = "146";     //재브
//@psp.C.SAGBN_S                 = "027";     //스
//@psp.C.SAGBN_JAES              = "147";     //재스
//@psp.C.SAGBN_E                 = "110";     //으
//@psp.C.SAGBN_JAEE              = "310";     //재으
//@psp.C.SAGBN_ROO               = "036";     //루
//@psp.C.SAGBN_JAEROO            = "188";     //재루
//@psp.C.SAGBN_MOO               = "133";     //무
//@psp.C.SAGBN_JAEMOO            = "184";     //재무
//@psp.C.SAGBN_BOO               = "037";     //부
//@psp.C.SAGBN_JAEBOO            = "311";     //재부 //재부 추가
//@psp.C.SAGBN_SA                = "126";     //사
//@psp.C.SOO_H                   = "109";     //수흐
//가사항고재항고, 행정항고재항고 사건구분추가  End

//보전처분관련 사건구분 추가 Start



//보전처분관련 사건구분 추가  End

//카경, 재카경 추가


//특허사건구분 saGbn
//@psp.C.SAGBN_HU                = "129";     //허
//@psp.C.SAGBN_JAEHU             = "132";     //재허
//@psp.C.SAGBN_HOO               = "046";     //후
//@psp.C.SAGBN_JAEHOO            = "047";     //재후
//@psp.C.SAGBN_KAHU              = "131";     //카허 //법무사 소장,문건제출 관련 개선

//가사, 행정 사건구분 추가
//@psp.C.RE                      = "024";     //르
//@psp.C.JAERE                   = "060";     //재르
//@psp.C.ME                      = "025";     //므
//@psp.C.JAEME                   = "061";     //재므
//@psp.C.NEO                     = "029";     //너
//@psp.C.JAENEO                  = "183";     //재너

//@psp.C.NOO                     = "034";     //누
//@psp.C.JAENOO                  = "057";     //재누
//@psp.C.DOO                     = "035";     //두
//@psp.C.JAEDOO                  = "128";     //재두

//@psp.C.SOO                     = "038";     //수
//@psp.C.JAESOO                  = "040";     //재수
//@psp.C.WOO                     = "062";     //우
//@psp.C.JAEWOO                  = "063";     //재우
//@psp.C.JOO                     = "041";     //주
//@psp.C.JAEJOO                  = "940";     //재주
//@psp.C.CHOO                    = "043";     //추
//@psp.C.JAECHOO                 = "045";     //재추
//@psp.C.QOO                     = "044";     //쿠
//드단(150),드합(151),재드단(152),재드합(153) 추가
//@psp.C.SAGBN_DDAN              = "150";     //드단
//@psp.C.SAGBN_DHAB              = "151";     //드합
//@psp.C.SAGBN_JAEDDAN           = "152";     //재드단
//@psp.C.SAGBN_JAEDHAB           = "153";     //재드합

//회생파산 사건구분 추가
psp.C.HOIHAB                  = "292";     //회합
psp.C.HOIDAN                  = "291";     //회단
psp.C.GAEHOI                  = "253";     //개회
psp.C.HAHAB                   = "209";     //하합
psp.C.HADAN                   = "210";     //하단
psp.C.HAMYUN                  = "214";     //하면
psp.C.GAEHWAK                 = "254";     //개확
psp.C.GAEBO                   = "255";     //개보
psp.C.GAEGI                   = "290";     //개기
psp.C.HOIWHAK                 = "293";     //회확
psp.C.HAWHAK                  = "295";     //하확
psp.C.HAGI                    = "296";     //하기
psp.C.HOIGI                   = "294";     //회기
psp.C.KUKZI                   = "298";     //국지
psp.C.KUKSEUNG                = "297";     //국승
psp.C.HA                      = "017";     //하
psp.C.HOI                     = "180";     //회
psp.C.WHA                     = "202";     //화
psp.C.WHABO                   = "257";     //화보
psp.C.HOIBO                   = "258";     //회보
psp.C.GANHOIDAN               = "302";     //사건구분 '간회단' 추가
psp.C.GANHOIHAB               = "303";     //사건구분 '간회합' 추가
psp.C.SAGBN_IBIR              = "210,214,295,296,253,254,290"; //개인파산 : 하단(210),하면(214),하확(295),하기(296), 개인회생 : 개회(253),개확(254),개기(290) 리스트 추가

//가사비송(과태료/감치, 가족관계등록비송) 사건구분
psp.C.HOGI                    = "423";     //호기
psp.C.HOMYUNG                 = "424";     //호명
psp.C.JEONGDEU                = "245";     //정드
//@psp.C.JEONGBEU                = "246";     //정브 사건구분코드 추가
//@psp.C.JEONGSEU                = "247";     //정스 사건구분코드 추가

//민사집행 사건구분
//@psp.C.SAGBN_TABAE             = "301";     //타배
//@psp.C.SAGBN_KAJO              = "212";     //카조
//@psp.C.SAGBN_TAGI              = "014";     //타기 추가
//@psp.C.SAGBN_TAIN              = "300";     //타인 추가
//@psp.C.SAGBN_TACHAE            = "200";     //타채 추가
//@psp.C.SAGBN_KABUL             = "236";     //카불 추가
//@psp.C.SAGBN_KAMYUNG           = "201";     //카명 추가


//지급명령 사건구분 추가
psp.C.CHAJUN                  = "400";     //차전
psp.C.CHA                     = "012";     //차

//HTML => PDF 변환시 여백
psp.C.MARGIN                  = "10,20,8,14"; //페이지 margin. Left,Top,Right,Bottom 형식, 단위는 mm.
//@psp.C.MARGIN_SOJANG           = "10,20,8,18"; //소장을 PDF로 변환할 때, 바코드 위치를 고려하여 변환하도록 수정-소장만 적용
//@psp.C.MARGIN_WHP              = "10,40,8,28"; //회생파산 문서를 PDF로 변환할 때, 바코드 위치를 고려하여 변환하도록 수정-전체 회생파산 문서

/**
* 민사 신청 사건 구분 신청사건과 관련된 사건명을 소장제출/사건명에서 삭제
*/
//@psp.C.GAAP_CHI                = "32";      //가압류결정취소
//@psp.C.GACHEO_CHI              = "33";      //가처분결정취소
//@psp.C.GAAP_I                  = "34";      //가압류이의
//@psp.C.GACHEO_I                = "35";      //가처분이의

//신청사건별 제출조건 코드
//변경시 ECFUtil.java 도 변경
psp.C.SINSA_TYPE_001          = "001";     //소제기전
psp.C.SINSA_TYPE_002          = "002";     //본안소송진행중
psp.C.SINSA_TYPE_003          = "003";     //독립신청사건
psp.C.SINSA_TYPE_004          = "004";     //본안소송확정이후
psp.C.SINSA_TYPE_005          = "005";     //신청사건이진행중

//사실조회기관 요청상태 코드
//변경시 ECFUtil.java 도 변경
psp.C.SEUNGIN                 = "U";       //승인
psp.C.STOP                    = "S";       //정지
psp.C.REJECT                  = "R";       //거절
psp.C.REG_DEMAND              = "D";       //등재요청
psp.C.UPD_DEMAND              = "M";       //수정요청
psp.C.DEL_DEMAND              = "E";       //정지요청



//@psp.C.AGR_ELC_SO_MG           = "/ecf300/ECF320_J.jsp";
// 필수첨부서류 관련 정리
psp.C.SEOYAKSERNM               = "전자소송동의 확약서";
psp.C.WIIMDOCNM                 = "위임인의 확인서 및 위임장";
psp.C.TALDONGSERNM              = "소송탈퇴동의서";
psp.C.HWAKINSERNM               = "확인서 겸 위임장";
psp.C.HWAKINANDWIIM             = "확인서 및 위임장";
psp.C.JUMINDROK                 = "주민등록초본";
psp.C.SOSONGWIIMNM              = "소송위임장";
psp.C.SINBUNGWANNM              = "신분관계증명서류";
psp.C.SINBUNGWANNM              = "신분관계증명서류";
psp.C.SINBUNGWANNM              = "신분관계증명서류";

psp.C.DSBUBINREGISTERNM         = "채권자법인등기사항증명서"; //(필수첨부는 아니지만)
psp.C.DRBUBINREGISTERNM         = "채무자법인등기사항증명서"; //(필수첨부는 아니지만)
psp.C.DSGAJUKREGISTERNM         = "채권자 가족관계증명서";
psp.C.DRGAJUKREGISTERNM         = "채무자 가족관계증명서";
psp.C.SPECIALDRSINNM            = "특별대리인선임결정등본";
psp.C.SOSONGJIJUNGNM            = "소송수행자지정서";
psp.C.WIIMNM                    = "위임장";
psp.C.PREAGREEDOCNM             = "연계서류 사전동의서"; //첨부파일 유형 추가
psp.C.CHUNAPBILLNM              = "추납영수증";   //추납영수증 추가

//집행문 온라인 발급 관련 필수 첨부서류 추가 start
psp.C.JUMINDROKCMJ            = "주민등록초본 또는 법인등기부등본(채무자)";
psp.C.JUMINDROKCGJ            = "주민등록초본 또는 법인등기부등본(채권자)";
psp.C.FGNDROKCMJ              = "외국인등록 사실증명서(채무자)";
psp.C.FGNDROKCGJ              = "외국인등록 사실증명서(채권자)";
//집행문 온라인 발급 관련 필수 첨부서류 추가 end

//이행권고결정 제증명 추가 Start
psp.C.SAYONGJEUNGMYUNGNM      = "사용증명원";
psp.C.BUNSILSAYUNM            = "분실사유서";
//이행권고결정 제증명 추가 End

//제증명 3자 관련 추가 Start
psp.C.CNFDCDLGTDC             = "확인서겸위임장";
psp.C.BTPRTVNDCDATA           = "당사자임을 소명하는 자료";
//제증명 3자 관련 추가 End


//사실조회서 회신 개선 관련 일괄등록 문구 추가 start
psp.C.NOCONTENTS              = "01";
psp.C.NOMEMBER                = "02";
psp.C.DISCORDPERSON           = "03";
psp.C.NOCONTENTSNM            = "해당사항 없음";
psp.C.NOMEMBERNM              = "가입자 없음";
psp.C.DISCORDPERSONNM         = "명의인 불일치";
//사실조회서 회신 개선 관련 일괄등록 문구 추가 end

psp.C.ARR_FACTRTNCTCD         = ["067", "068", "069","070","076","203", "209", "214", "215","216", "217", "218","213", "227", "228","229", "232", "235","236", "259", "260", "806","812", "813", "814"]; //사실조회서 회신 개선 관련 사실조회회신 대상 촉탁코드 추가

//행정사건명코드 추가
//@psp.C.ETCBUDAMCANCEL          = "953";     //기타부담금부과처분취소
//@psp.C.ETCIHCANCEL             = "957";     //기타이행강제금부과처분취소

//재판부승인상태코드
//@psp.C.JP_SIGN_STATCD_N        = "01";      //미확인
//@psp.C.JP_SIGN_STATCD_Y        = "02";      //확인

//인지액 할인률 (0.9)
//@psp.C.injiDisRate             = 0.9;       //인지액 10% 할인

//사건검색 불가 사건구분(재즈기(251),재아(139), 수(038), 우(062), 주(041), 쿠(044), 재수(040), 재추(045), 재주(940), 재우(063)
psp.C.notCsSearchCsDvsCd          = "251,139,038,062,044,040,045,940,063";

//선거사건 구분( 수,재수,우,재우,수흐,주,재주,추,재추,쿠)
psp.C.ElctCsDvsCd                = "038,040,062,063,109,041,940,043,045,044";

/**
* 보전처분사건 구분( 카단,카합,재카단,재카합,재즈단,재즈합,즈단,즈합, 카기,카구,카담,카확)
* 카임(451), 카정(452), 카경(453), 카소(454) 사건구분 추가
* 재카경(455) 추가
*/
//@psp.C.boJonSaGbn              = "072,071,190,189,225,226,177,178,074,213,073,411,451,452,453,454,455";

/**
* 카임,카정,카경,카소 사건 지급명령(독촉)신청 이동 불가 관련 사건구분 추가
* 재카경(455) 추가
*/
psp.C.IMPS_CV_DC_CS_DVS_CD_ARR            = ["451", "452", "453", "454", "455"]; // (asis) ecf.c.jiSinExSaGbn

/**
* 준비서면, 상고이유서, 변론요지서(준비서면) 첨부에서 30페이지 초과 시 안내 추가
*/
//@psp.C.chkPageDocCd            = "010,077,414";
//@psp.C.chkPageCnt              = 30; //첨부파일 체크페이지 수

/**
* 행정신청사건종류코드
*/
psp.C.hsSinSaTypcd            = "01";      //행정신청사건
psp.C.sunSinSaTypcd           = "02";      //선거신청사건
psp.C.tsSinSaTypcd            = "03";      //특수(해양사고,지방자치,법관징계)신청사건

/**
* 사용자 진행중인 사건종류코드(추가 수정시 ECFUtil.java 도 수정 필요)
* 소속변호사, 소속변리사, 소속법무사 만료 처리 개선
* 업무그룹 존재 사건종류코드 추가
*/
psp.C.USER_SA_ING             = "01";      //진행중인사건존재
psp.C.USER_PAN_SD             = "02";      //판결문송달존재
psp.C.USER_SD_YSI             = "03";      //송달영수인존재
psp.C.USER_BIZ_GRP            = "04";      //업무그룹 존재
psp.C.USER_SA_ING_BIZ_GRP     = "05";      //진행중인 사건 및 업무그룹 존재


/**
* 공시최고신청서 증서 증서명코드
*/
//@psp.C.JUSIK                   = "주식";      //주식
//@psp.C.JUKWON                  = "주권";      //주권

/**
* 공시최고 사건구분 코드
*/
psp.C.YUGAJG                  = "11";      //유가증권
psp.C.DG_WGO                  = "41";      //등기
psp.C.DR_WGO                  = "42";      //등록
psp.C.ETC_WGO                 = "99";      //기타

/**
* 첨부서류명 변경 불가 대상 서류
*/
psp.C.GAAPSINJINSUL           = "가압류신청 진술서";
//@psp.C.JSCHGSIN                = "진술최고신청서(제3채무자에 대한)";
//@psp.C.DGGIIPCTSIN             = "가압류기입등기촉탁신청서";
//@psp.C.BUBINDGJMS              = "법인등기사항증명서";
//@psp.C.JUMINDB                 = "주민등록등본";



//당사자선정서추가 Start
psp.C.DANGSASUNNM             = "당사자선정서"; //[][20A-ECF-0028]당사자선정서 상수명 변경
psp.C.WILMDOC                 = "확인서 및 위임장";
//당사자선정서추가 End
//후견사무보고서 ,재산목록 보고서 문서번호 추가 Start
//후견사무보고서, 재산목록 보고서 문서변호 변경 start
psp.C.GADREPORT               = "946";
psp.C.JSNREPORT               = "947";
//후견사무보고서, 재산목록 보고서 문서변호 변경 end
//후견사무보고서 ,재산목록 보고서 문서번호 추가 End

/**
* [CJS4]신청서명
*/
psp.C.imsiGa                  = "가처분신청서(임시지위)";
psp.C.imsiGaIu                = "가처분이의 신청서(임시지위)";
psp.C.imsiGaCh                = "가처분취소 신청서(임시지위)";

//회생위원 보수추가 Start
psp.C.BINGAIRCOMMBOSU         = 150000;    //인가이전 보수(금액) (asis) ecf.c.BINGAIRCOMMBOSU
//[25A-PSP-0070]외부회생위원 인가후 보수율 변경(전체 0.5%)
psp.C.AINGAIRCOMMBOSU         = 0.005;      //인가이후 보수(비율) (asis) ecf.c.AINGAIRCOMMBOSU
psp.C.REVIVALAINGAIRCOMMBOSU  = 0.005;      //특별 적용 보수. 서울회생법원의 개인회생 사건에 대해 인가후 보수 비율을 1% -> 2%로 변경 (asis) ecf.c.

psp.C.BF_APRVL_RMNR          = 150000;     //인가이전 보수(금액) (개인회생개시신청서 TOBE 단독 사용)
psp.C.AF_APRVL_RMNR_RATE      = 0.02;      //인가이후 보수(비율) (개인회생개시신청서 TOBE 단독 사용)

//변제방법 구분코드 추가 Start
psp.C.REPAY_METHOD_GAYINCOME  = "01";      //가용소득
psp.C.REPAY_METHOD_JSCBUN     = "02";      //재산처분
//변제방법 구분코드 추가 End

//개인회생채권우선순위구분코드
psp.C.IR_CREDIT               = "01";      //일반 개인회생 채권
psp.C.MRANK_CREDIT            = "02";      //후순위 개인회생 채권
psp.C.BJGBU_CREDIT            = "03";      //별제권부 채권
psp.C.PRANK_CREDIT            = "04";      //일반에 우선권이 있는 개인회생 채권

//채권자종류코드
psp.C.CHEGUNJA                = "00";      //채권자
psp.C.BJIN                    = "01";      //보증인
psp.C.DWREPAY                 = "02";      //대위변제자

//회생파산대상자소득구분코드
psp.C.RHBL_INCM_SLY           = "01";      //급여소득
psp.C.RHBL_INCM_SALES         = "02";      //영업소득
psp.C.RHBL_INCM_SLY_AND_SALES = "03";      //급여소득+영업소득

//부속서류구분코드
psp.C.ANX_DOCMT_RGSP = "1"; // 별제
psp.C.ANX_DOCMT_FGHT = "2"; // 다툼
psp.C.ANX_DOCMT_SZRTRN = "3"; // 전부
psp.C.ANX_DOCMT_ETC = "4"; // 기타

//회생파산 자동생성문구
psp.C.HP_AUTO_001 = "채무자의 급여 등에 대한 (가)압류 등으로 △△회사가 보관중인 급여압류적립금 ○○원은 이 사건 개인회생재단에 속하고, 위 개인회생재단을 관리하고 처분할 권한은 위 사건을 담당하는 회생위원이 갖는다."; // 압류적립금 자동생성 문구
psp.C.HP_AUTO_002 = "위 채권은 채무자 회생 및 파산에 관한 법률 제581조 제2항, 제430조 제1항, 제2항의 규정에 의하여 처리한다."; // 보증인 목록 자동생성 문구


psp.C.JIGUB_OPEN_DAY          = "20141201"; //지급명령 오픈일자 (오픈 전까진 "20140000"으로 셋팅)

//사실조회촉탁 신청취지 구분코드 추가 Start
//@psp.C.BDS_FACTINQCTSIN        = "01";      //부동산
//@psp.C.CAR_FACTINQCTSIN        = "02";      //자동차
//@psp.C.GS_FACTINQCTSIN         = "03";      //건설기계
//@psp.C.SB_FACTINQCTSIN         = "04";      //선박
//@psp.C.ETC_FACTINQCTSIN        = "99";      //기타
//사실조회촉탁 신청취지 구분코드 추가 End

//지급명령 보정명령코드 상수값 추가 Start
psp.C.BJ_CD_55                = "055";      //보정명령(주소보정)
psp.C.BJ_CD_57                = "057";      //보정명령(인지액)
psp.C.BJ_CD_58                = "058";      //보정명령(송달료)
psp.C.BJ_CD_61                = "061";      //보정명령(이의신청)
psp.C.BJ_CD_62                = "062";      //보정명령(조정신청)
psp.C.BJ_CD_63                = "063";      //소송절차회부
//지급명령 보정명령코드 상수값 추가 End

//기타집행 신청서 사건명코드 추가 Start
psp.C.BDSGANGJAESIN           = "09WGJ";   //부동산강제관리 신청서  //사건명코드 변경(9901WGJ -> 09WGJ)
psp.C.JHIUISIN                = "9902WGJ"; //집행에 관한 이의신청서
psp.C.KMGSIUISIN              = "08WGJ";   //경매개시결정에 대한 이의신청서
psp.C.BDSINDOSIN              = "06WGJ";   //부동산인도명령신청서

psp.C.CHAEGWONARCSMRSIN       = "01";      //채권압류 및 추심명령 신청서
psp.C.CHAEGWONARJBMRSIN       = "02";      //채권압류 및 전부명령 신청서
psp.C.GARBARIUJCGARCSMRSIN    = "04";      //가압류를 본압류로 이전하는 채권압류 및 추심명령 신청서
psp.C.GARBARIUJCGARJBMRSIN    = "05";      //가압류를 본압류로 이전하는 채권압류 및 전부명령 신청서
psp.C.CGARORDSIN              = "14";      //채권압류명령
psp.C.JSNGARORDSIN            = "9903";    //그 밖의 재산권의 압류명령
psp.C.JSJJYMIDCGGEBORDSIN     = "9904";    //제3자가 점유하는 물건에 대한 인도청구권의 이부명령

//[26A-PSP-0128]가상자산, 가상자산이전청구권 압류/양도/매각 신청서 추가
psp.C.VTULPRPTYTRFRGHCLMARMRSIN = "30";      //가상자산이전청구권 압류명령 신청서
psp.C.VTULPRPTYARMRSIN          = "31";      //가상자산 압류명령 신청서
psp.C.VTULPRPTYTRFRGHCLMYDMRSIN = "32";      //가상자산이전청구권 양도명령 신청서
psp.C.VTULPRPTYTRFRGHCLMMGMRSIN = "33";      //가상자산이전청구권 매각명령 신청서
psp.C.VTULPRPTYYDMRSIN          = "34";      //가상자산 양도명령 신청서
psp.C.VTULPRPTYMGMRSIN          = "35";      //가상자산 매각명령 신청서

psp.C.WGJETCSIN               = "99";      //기타집행 기타신청서
psp.C.CHUSIMMRSIN             = "15";      //추심명령 신청서
psp.C.JEONBUMRSIN             = "16";      //전부명령 신청서
psp.C.CGGTJSGTBHGHORDSIN      = "18";      //채권기타재산권 특별현금화명령

psp.C.YCHMIDCGGCSORDSIN       = "9905";    //유체물인도청구권에 대한 추심명령
psp.C.BDSCGGCHUSIMORDSIN      = "9906";    //부동산청구권에 대한 추심명령
psp.C.ARGJCGBWBKSIN           = "20";      //압류금지채권의 범위변경
psp.C.BDYGCGJARCGCSHGSIN      = "9908";    //배당요구채권자의 압류채권추심허가

psp.C.DEACHJHSIN              = "11";      //대체집행 신청서
psp.C.GANJEOPGANGJAESIN       = "10";      //간접강제 신청서

psp.C.DEACHJHSIN_NM           = "대체집행";
psp.C.GANJEOPGANGJAESIN_NM    = "간접강제";



psp.C.GONGTAKSAYUSINGO1       = "0301";    //공탁사유신고서(제3채무자)
psp.C.GONGTAKSAYUSINGO2       = "0302";    //공탁사유신고서(집행관)
psp.C.GONGTAKSAYUSINGO3       = "0303";    //공탁사유신고서(추심금)

psp.C.JHGJHWIIMGBIUISIN       = "9909";    //집행관의 집행위임거부 등에 대한 이의신청서(집행관)
psp.C.YGOFFJHHGSIN            = "9910";    //야간(휴일)집행허가
psp.C.GIGMWJHCTSIN            = "9911";    //군인, 군무원에 대한 집행의 촉탁
psp.C.CMJYSGJJHTBDRISISIN     = "9912";    //채무자 유산의 강제집행을 위한 특별대리인선임
psp.C.JHBYAHJKJSIN            = "9913";    //집행비용액확정결정
psp.C.JMJJDCIDORDSIN          = "07";      //경매 전 자동차인도명령  //사건명코드 변경(9914 -> 07)
psp.C.FOREIGNGJJHCTSIN        = "9915";    //외국에서 할 강제집행에 대한 촉탁
psp.C.SBGJJSIDORDSIN          = "9916";    //선박국적증서인도명령
psp.C.ARGJMBWBGSIN            = "9917";    //압류금지물의 범위변경
psp.C.SBJBGJJHSIN             = "9918";    //선박지분에 대한 강제집행
psp.C.JSAMJAJYMIDORDSIN       = "9919";    //제3자 점유물 인도명령
psp.C.YCDSTBHGHORDSIN         = "19";      //유체동산 특별현금화명령
psp.C.JHGMGSSORDSIN           = "9921";    //집행관에 대한 매각실시명령
psp.C.DCJHBYSJGGJSIN          = "9922";    //대체집행비용 선지급결정

//기타집행 신청서 사건명코드 추가 End

psp.C.WKAETCSIN               = "99WKA";   //민사신청 기타신청서 사건명코드 추가

//@psp.C.hyunNapDay              = "20140831"; //현금납부건인 경우 2014.09.01 이후 납부 건은 직접입력 불가을 위한 기준일 코드 선언

//@psp.C.JJ_JONGANG_LIST         = "01300,01320,01330,01340,01350,01360,01370"; //재산조회 중앙회 코드

//@psp.C.DAGUN_MAX_CNT           = 10;        //다건 작성 가능 신청서 개수 제한


//새우편번호 유효값 확인용 정규식( 01XXX ~ 63XXX)
//@psp.C.POST_REG                = /^(0[1-9]|[1-5][0-9]|6[0-3])/;

//가사비송사건 라류, 마류 수수료 계산 방식 Start
//라류 신규 사건명코드 추가 4ER,4ES,4MW,4MX,4NW,4NX,4OM,4PE
//라류
psp.C.SABON_CASE_RA           = "420,430,431,440,450,460,480,497,498,499,49A,49B,4B0,4C0,4D0,4D2,4D3,4D4,4D5,4D6,4E9,4EA,4EB,4EC,4ED,4EE,4EF,4EG,4EH,4EI,4EJ,4EK,4EL,4EM,4EN,4EO,4EP,4EQ,4ER,4ES,4M0,4M1,4M2,4M3,4M4,4M5,4M6,4M7,4M8,4M9,4MA,4MB,4MC,4MD,4ME,4MF,4MG,4MH,4MI,4MJ,4MK,4ML,4MM,4MN,4MO,4MP,4MQ,4MR,4MS,4MT,4MU,4MV,4MW,4MX,4N0,4N1,4N2,4N3,4N4,4N5,4N6,4N7,4N8,4N9,4NA,4NB,4NC,4ND,4NE,4NF,4NG,4NH,4NI,4NJ,4NK,4NL,4NM,4NN,4NO,4NP,4NQ,4NR,4NS,4NT,4NU,4NV,4NW,4NX,4O0,4O1,4O2,4O3,4O4,4O5,4O6,4O7,4O8,4O9,4OA,4OB,4OC,4OD,4OE,4OF,4OG,4OH,4OI,4OJ,4OK,4OL,4OM,4P0,4P1,4P2,4P3,4P4,4P5,4P6,4P7,4P8,4P9,4PA,4PB,4PC,4PD,4PE";
psp.C.CHUNG_CASE_RA           = "4G0,4H0,4I9";
psp.C.SANGSOK_CASE_RA         = "4I1";
psp.C.PISANGSOK_CASE_RA       = "4I2,4I3,4I4,4I5,4I6,4I7,4I8";
psp.C.NOINJI_CASE_RA          = "4K0";
//마류
psp.C.SABON_CASE_MA           = "530,531,533,560,561,562,563,5A0";
psp.C.SABON_SDBANG_CASE_MA    = "564,565,566";
psp.C.BUYANG_CASE_MA          = "580";
psp.C.CHUNG_CASE_MA           = "590";
//가사비송사건 라류, 마류 수수료 계산 방식 End

//회생파산 파산관재인 보고서 구분 변수 추가 Start
//@psp.C.Jugeo                   = "Jugeo"; //최근주거
//@psp.C.Job                     = "Job"; //직업
//@psp.C.PreSagun                = "PreSagun"; //과거사건
//@psp.C.FamilyRel               = "FamilyRel"; //가족관계
//@psp.C.PsCredit                = "PsCredit"; //파산채권
//@psp.C.JdCredit                = "JdCredit"; //재단채권
//@psp.C.NowJsn                  = "NowJsn"; //현채무자 재산
//@psp.C.PreJsn                  = "PreJsn"; //과거5년 채무자 재산
//@psp.C.SpouseJsn               = "SpouseJsn"; //전현 배우자 재산
//@psp.C.ParentJsn               = "ParentJsn"; //부모 재산
//@psp.C.ChildJsn                = "ChildJsn"; //자녀 재산
//@psp.C.EtcJsn                  = "EtcJsn"; //기타 재산
//@psp.C.EtcJosa                 = "EtcJosa"; //기타조사사항
//@psp.C.CheckList               = "CheckList"; //자료제출
//@psp.C.AddCheckList            = "AddCheckList"; //추가 자료제출
//@psp.C.CmjSugi                 = "CmjSugi"; //채무자 가계수지표

//@psp.C.TaskGj                  = "TaskGj"; //업무수행일지 (관재인용)
//@psp.C.TaskBj                  = "TaskBj"; //업무수행일지 (보조인용)
//@psp.C.RealizGj                = "RealizGj"; //환가 및 배당업무 (관재인용)
//@psp.C.MailGj                  = "MailGj"; //우편물 등 수령 및 채무자 교부 (관재인용)
//@psp.C.MailBj                  = "MailBj"; //우편물 등 수령 및 채무자 교부 (보조인용)
//@psp.C.Bojoin                  = "Bojoin"; //보조인

psp.C.PS_CREDIT_CD            = "01";      //파산채권 코드
psp.C.JD_CREDIT_CD            = "02";      //재단채권 코드

psp.C.NOW_JSN_CD              = "01";      //현 채무자 명의 재산 코드
psp.C.PRE_JSN_CD              = "02";      //과거5년 채무자 명의 재산 코드
psp.C.SPOUSE_JSN_CD           = "03";      //전현 배우자 재산 코드
psp.C.PARENT_JSN_CD           = "04";      //부모 재산 코드
psp.C.CHILD_JSN_CD            = "05";      //자녀 재산 코드
psp.C.ETC_JSN_CD              = "06";      //기타 재산 코드

psp.C.POGI_JSN_CD             = "01";       //환가포기 재산 코드
psp.C.JIN_JSN_CD              = "02";       //환가진행 재산 코드

// TODO 아래 상수 사용하지 않는 것으로 보임. (24-07-31 기준)
psp.C.MULTI                      = "avi, wmv, mp4, mpg, mpeg, asf, mp3, wma, mov, ppt, pptx, m4a"; // 멀티미디어 파일
psp.C.divFiles_ABLE              = "hwp,hwpx,doc,docx,xls,xlsx,txt"; //문서분리가능확장자
psp.C.divFiles_IMAGE             = "bmp,jpg,jpeg,gif,tif,tiff,png"; //문서분리불가능 이미지 파일 확장장
psp.C.divFiles_MULTI             = "avi, wmv, mp4, mpg, mpeg, asf, mp3, wma, mov, ppt, pptx"; //문서분리불가능 멀티미디어 파일 확장자

//사건구분
psp.C.SAGBN_MU                       = "021" ;  // 머
psp.C.SAGBN_GD                       = "001" ;  // 가단
psp.C.SAGBN_GH                       = "002" ;  // 가합
psp.C.SAGBN_GS                       = "003" ;  // 가소
psp.C.SAGBN_JAEMU                    = "064" ;  // 재머
psp.C.SAGBN_JAEGD                    = "050" ;  // 재가단
psp.C.SAGBN_JAEGH                    = "051" ;  // 재가합
psp.C.SAGBN_JAEGS                    = "052" ;  // 재가소
psp.C.SAGBN_NA                       = "004" ;  // 나
psp.C.SAGBN_JAENA                    = "053" ;  // 재나
psp.C.SAGBN_DA                       = "005" ;  // 다
psp.C.SAGBN_JAEDA                    = "054" ;  // 재다

//특허사건구분
psp.C.SAGBN_HU                       = "129" ;  // 허
psp.C.SAGBN_JAEHU                    = "132" ;  // 재허
psp.C.SAGBN_HOO                      = "046" ;  // 후
psp.C.SAGBN_JAEHOO                   = "047" ;  // 재후

//가사사건구분
psp.C.SAGBN_DHAB                     = "151" ;  // 드합
psp.C.SAGBN_DDAN                     = "150" ;  // 드단
psp.C.SAGBN_REU                      = "024" ;  // 르
psp.C.SAGBN_JAEREU                   = "060" ;  // 재르
psp.C.SAGBN_MEU                      = "025" ;  // 므
psp.C.SAGBN_JAEMEU                   = "061" ;  // 재므
psp.C.SAGBN_NEO                      = "029" ;  // 너
psp.C.SAGBN_JAENEO                   = "183" ;  // 재너
psp.C.SAGBN_NEUDAN                   = "162" ;  // 느단
psp.C.SAGBN_NEUHAP                   = "163" ;  // 느합
psp.C.SAGBN_JAENEUDAN                = "164" ;  // 재느단
psp.C.SAGBN_JAENEUHAP                = "165" ;  // 재느합
psp.C.SAGBN_JEONGBEU                 = "246" ;  // 정브
psp.C.SAGBN_JEONGSEU                 = "247" ;  // 정스
psp.C.SAGBN_HOOGAE                   = "461" ;  // 후개
psp.C.SAGBN_HOOGAM                   = "462" ;  // 후감
psp.C.SAGBN_HOOGI                    = "463" ;  // 후기

//행정사건구분
psp.C.SAGBN_GUHAB                    = "195" ;  // 구합
psp.C.SAGBN_GUDAN                    = "194" ;  // 구단
psp.C.SAGBN_NOO                      = "034" ;  // 누
psp.C.SAGBN_SOO                      = "038" ;  // 수
psp.C.SAGBN_JAESOO                   = "040" ;  // 재수
psp.C.SAGBN_WOO                      = "062" ;  // 우
psp.C.SAGBN_JAEWOO                   = "063" ;  // 재우
psp.C.SAGBN_JOO                      = "041" ;  // 주
psp.C.SAGBN_JAEJOO                   = "940" ;  // 재주
psp.C.SAGBN_SOOH                     = "109" ;  // 수흐
psp.C.SAGBN_CHOO                     = "043" ;  // 추
psp.C.SAGBN_JAECHOO                  = "045" ;  // 재추
psp.C.SAGBN_QOO                      = "044" ;  // 쿠

//보전처분사건구분
psp.C.SAGBN_KADAN                    = "072" ;  // 카단
psp.C.SAGBN_KAHAB                    = "071" ;  // 카합
psp.C.SAGBN_JAEKADAN                 = "190" ;  // 재카단
psp.C.SAGBN_JAEKAHAB                 = "189" ;  // 재카합
psp.C.SAGBN_JDAN                     = "177" ;  // 즈단
psp.C.SAGBN_JHAB                     = "178" ;  // 즈합
psp.C.SAGBN_JAEJDAN                  = "225" ;  // 재즈단
psp.C.SAGBN_JAEJHAB                  = "226" ;  // 재즈합

//공시최고사건구분
psp.C.SAGBN_KAGONG                   = "069" ;  // 카공

//제소전화해사건구분
psp.C.SAGBN_JA                       = "011" ;  // 자
psp.C.SAGBN_JAEJA                    = "134" ;  // 재자

//항고재항고
psp.C.SAGBN_RA                       = "007" ;  // 라
psp.C.SAGBN_MA                       = "009" ;  // 마
psp.C.SAGBN_G                        = "048" ;  // 그
psp.C.SAGBN_JAERA                    = "168" ;  // 재라
psp.C.SAGBN_JAEMA                    = "123" ;  // 재마
psp.C.SAGBN_JAEG                     = "124" ;  // 재그
psp.C.SAGBN_H                        = "032" ;  // 흐
psp.C.SAGBN_HI                       = "130" ;  // 히
psp.C.SAGBN_JAEH                     = "275" ;  // 재흐

//가사항고재항고 행정항고재항고
psp.C.SAGBN_B                        = "026" ;  // 브
psp.C.SAGBN_JAEB                     = "146" ;  // 재브
psp.C.SAGBN_S                        = "027" ;  // 스
psp.C.SAGBN_JAES                     = "147" ;  // 재스
psp.C.SAGBN_E                        = "110" ;  // 으
psp.C.SAGBN_JAEE                     = "310" ;  // 재으
psp.C.SAGBN_ROO                      = "036" ;  // 루
psp.C.SAGBN_JAEROO                   = "188" ;  // 재루
psp.C.SAGBN_MOO                      = "133" ;  // 무
psp.C.SAGBN_JAEMOO                   = "184" ;  // 재무
psp.C.SAGBN_BOO                      = "037" ;  // 부
psp.C.SAGBN_SA                       = "126" ;  // 사

//가사항고재항고 행정항고재항고 사건구분추가
psp.C.SAGBN_JAEBOO                   = "311" ;  // 재부

//행정상고 항소 사건구분추가
psp.C.SAGBN_DOO                      = "035" ;  // 두
psp.C.SAGBN_JAEDOO                   = "128" ;  // 재두
psp.C.SAGBN_JAENOO                   = "057" ;  // 재누
psp.C.SAGBN_JAEGUDAN                 = "196" ;  // 재구단
psp.C.SAGBN_JAEGUHAB                 = "197" ;  // 재구합

psp.C.SAGBN_JAEDHAB                  = "153" ;  //재드합
psp.C.SAGBN_JAEDDAN                  = "152" ;  //재드단

//민사신청 사건구분
psp.C.SAGBN_KAGU                     = "213" ;  // 카구
psp.C.SAGBN_KAGI                     = "074" ;  // 카기

//민사신청 사건구분
psp.C.SAGBN_KAIM                     = "451" ;  // 카임
psp.C.SAGBN_KAJUNG                   = "452" ;  // 카정
psp.C.SAGBN_KAGYOUNG                 = "453" ;  // 카경
psp.C.SAGBN_KASO                     = "454" ;  // 카소

//민사신청 사건구분
psp.C.SAGBN_JAEKAGYOUNG              = "455" ;  // 재카경
psp.C.SAGBN_KADAM                    = "073" ;  // 카담
psp.C.SAGBN_KAWHAK                   = "411" ;  // 카확
psp.C.SAGBN_KABUL                    = "236" ;  // 카불
psp.C.SAGBN_KAMYUNG                  = "201" ;  // 카명
psp.C.SAGBN_KAJO                     = "212" ;  // 카조
psp.C.SAGBN_BIDAN                    = "216" ;  // 비단
psp.C.SAGBN_BIHAP                    = "215" ;  // 비합
psp.C.SAGBN_JAEBIDAN                 = "272" ;  // 재비단
psp.C.SAGBN_JAEBIHAP                 = "271" ;  // 재비합

//가사신청 사건구분추가
psp.C.SAGBN_JKI                      = "211" ;  // 즈기
psp.C.SAGBN_JAEJKI                   = "251" ;  // 재즈기

//기타신청 사건구분
psp.C.SAGBN_JAEKAGU                  = "217" ;  // 재카구
psp.C.SAGBN_JAEKAGI                  = "192" ;  // 재카기
psp.C.SAGBN_JAEKAGAN                 = "191" ;  // 재카담
psp.C.SAGBN_JAEKAWHAK                = "412" ;  // 재카확
psp.C.SAGBN_KAHU                     = "131" ;  // 카허

//행정신청 사건구분추가
psp.C.SAGBN_A                        = "127" ;  // 아
psp.C.SAGBN_JAEA                     = "139" ;  // 재아

//회생파산 사건구분추가
psp.C.SAGBN_HOIHAB                   = "292" ;  // 회합
psp.C.SAGBN_HOIDAN                   = "291" ;  // 회단
psp.C.SAGBN_GAEHOI                   = "253" ;  // 개회
psp.C.SAGBN_HAHAB                    = "209" ;  // 하합
psp.C.SAGBN_HADAN                    = "210" ;  // 하단
psp.C.SAGBN_HAMYUN                   = "214" ;  // 하면
psp.C.SAGBN_GAEHWAK                  = "254" ;  // 개확
psp.C.SAGBN_GAEBO                    = "255" ;  // 개보
psp.C.SAGBN_GAEGI                    = "290" ;  // 개기
psp.C.SAGBN_HOIWHAK                  = "293" ;  // 회확
psp.C.SAGBN_HAWHAK                   = "295" ;  // 하확
psp.C.SAGBN_HAGI                     = "296" ;  // 하기
psp.C.SAGBN_HOIGI                    = "294" ;  // 회기
psp.C.SAGBN_KUKZI                    = "298" ;  // 국지
psp.C.SAGBN_KUKSEUNG                 = "297" ;  // 국승
psp.C.SAGBN_HA                       = "017" ;  // 하
psp.C.SAGBN_HOI                      = "180" ;  // 회
psp.C.SAGBN_WHA                      = "202" ;  // 화
psp.C.SAGBN_WHABO                    = "257" ;  // 화보
psp.C.SAGBN_HOIBO                    = "258" ;  // 회보

//전자독촉-민사(지급명령신청) 사건구분추가
psp.C.SAGBN_CHAJUN                   = "400" ;  // 차전
psp.C.SAGBN_CHA                      = "012" ;  // 차
psp.C.SAGBN_KAGIJEON                 = "401" ;  // 카기전

//집행비송추가
psp.C.SAGBN_GWA                      = "179" ;  // 과
psp.C.SAGBN_TAGYUNG                  = "013" ;  // 타경
psp.C.SAGBN_TAGI                     = "014" ;  // 타기
psp.C.SAGBN_TAIN                     = "300" ;  // 타인
psp.C.SAGBN_TABAE                    = "301" ;  // 타배
psp.C.SAGBN_HOGI                     = "423" ;  // 호기
psp.C.SAGBN_HOMYUNG                  = "424" ;  // 호명
psp.C.SAGBN_JEONGGI                  = "248" ;  // 정기
psp.C.SAGBN_JEONGDEU                 = "245" ;  // 정드
psp.C.SAGBN_JEONGMYUNG               = "241" ;  // 정명
psp.C.SAGBN_JEONGRA                  = "242" ;  // 정라
psp.C.SAGBN_JEONGMA                  = "243" ;  // 정마

//집행비송추가
psp.C.SAGBN_TACHAE                   = "200" ;  // 타채

psp.C.JA                             = "011" ;  // 자

// 형사공판(신청)
psp.C.SAGBN_BO                       = "087"	//보--
//psp.C.SAGBN_CHO                      = "091"	//초
//psp.C.SAGBN_GAMCHO                   = "092"	//감초
psp.C.SAGBN_KO                       = "093"	//코--
//psp.C.SAGBN_TO                       = "095"	//감토
psp.C.SAGBN_CHOJEOG                  = "204"	//초적--
//psp.C.SAGBN_CHOBO                    = "205"	//초보
psp.C.SAGBN_CHOGI                    = "206"	//초기--
//psp.C.SAGBN_CHOSA                    = "235"	//초사
//psp.C.SAGBN_JEONRO                   = "264"	//전로
//psp.C.SAGBN_JEONCHO                  = "269"	//전초
//psp.C.SAGBN_DONGCHO                  = "354"	//동초
//psp.C.SAGBN_CHICHO                   = "364"	//치초
//psp.C.SAGBN_JAECHOJAE                = "376"	//재초재
//psp.C.SAGBN_BOCHO                    = "384"	//보초
psp.C.SAGBN_CHOJEA                   = "422"	//초재--
//[26A-PSP-0069]형사사건 열람신청 및 기록열람 개선
psp.C.SAGBN_JAECHOJAE                   = "376"	//재초재

// 약식
psp.C.SAGBN_GOYAG                    = "078"	//고약
psp.C.SAGBN_GOYAGJEON                = "234"	//고약전

// 영장
psp.C.SAGBN_YJ                       = "193"	//영장

// 즉결
psp.C.SAGBN_JO                       = "090"	//조

// 소년보호
psp.C.SAGBN_PU                       = "098"	//푸
psp.C.SAGBN_K                        = "099"	//크
psp.C.SAGBN_T                        = "111"	//트
psp.C.SAGBN_PUCHO                    = "187"	//푸초
psp.C.SAGBN_PUZIB                    = "510"	//푸집

//신청사건 사건명코드 추가 ECF에서 사용하는 사건명코드이므로 내부에서 사용하는 코드와 다를 수있음
psp.C.JGBOJONSIN                     = "315" ;  // 증거보전신청
psp.C.SOSOUNGSANMCD                  = "301" ;  // 소송비용액확정신청서
psp.C.GIPISIN                        = "304" ;  // 법관/직원에대한기피신청서
psp.C.DAMBOKWENRISIN                 = "402" ;  // 담보권리행사최고신청
psp.C.WIIHYUNBYJAECHUNGSIN           = "329" ;  // 위헌법률심판재청신청
psp.C.PANGGJSIN                      = "310" ;  // 판결경정신청서
psp.C.GYULJUNGGJSIN                  = "311" ;  // 결정경정신청서
psp.C.SOSONGBDJSIN                   = "306" ;  // 소송비용담보제공신청서
psp.C.SOSONGGJSIN                    = "309" ;  // 소송구조신청서
psp.C.GANGJJHJJSIN                   = "312" ;  // 강제집행정지신청서
psp.C.TEUKBDRISISIN                  = "314" ;  // 특별대리인선임신청서
psp.C.JEAJUKSIN                      = "305" ;  // 제척신청서
psp.C.JEASAMJASIN                    = "307" ;  // 제3자에대한소송비용액상환신청서
psp.C.KWOANHALSIN                    = "308" ;  // 관할법원지정신청서
psp.C.GWANHALBGSIN                   = "341" ;  // 후견사건 관할변경신청서
psp.C.DAMBOCHUISOSIN                 = "401" ;  // 담보취소신청서
psp.C.DAMBOBKSIN                     = "406" ;  // 담보물변경신청서
psp.C.BUBWONSMSIN                    = "316" ;  // 법원사무관등처분에대한이의신청서
psp.C.SOSONGISSIN                    = "302" ;  // 소송이송신청서
psp.C.GWONRHSCHGSIN                  = "404" ;  // 권리행사최고및담보취소신청서
psp.C.DAMBOKRCHGSIN                  = "402" ;  // 담보권리행사최고신청서
psp.C.BIMILSIN                       = "700" ;  // 비밀보호위한열람제한신청서
psp.C.BYUNHOSASIN                    = "313" ;  // 변호사 집행관보수 체당금의비용액확정신청서
psp.C.SOSONGGUJOCHSIN                = "326" ;  // 소송구조취소신청서
psp.C.YULRAMSIN                      = "702" ;  // 열람 등 제한결정 취소신청서
psp.C.JOJUNGISSIN                    = "703" ;  // 조정사건이송신청서
psp.C.SOSONGBUDAMSIN                 = "704" ;  // 소송비용부담및확정신청
psp.C.SOSONGHUGASIN                  = "627" ;  // 소송허가신청서
psp.C.PANMGNGLMTSIN                  = "708" ;  // 비밀보호를위한판결열람등제한신청서 코드 추가
psp.C.PANMGNGLMTCANSIN               = "709" ;  // 판결서의열람등제한취소신청서 코드 추가
psp.C.UISAPYOSIGONGSISDSIN           = "340" ;  // 민사신청 의사표시의 공시송달 신청사건명 추가

psp.C.SAJEONSIN                      = "281" ;  // 사전처분 신청서
psp.C.LEEHANGSIN                     = "282" ;  // 이행명령 신청서
psp.C.GEUMJUNSIN                     = "283" ;  // 금전임치 신청서
psp.C.JULCHAGUJOSIN                  = "286" ;  // 절차구조신청서
psp.C.JULCHAGUJOCHSIN                = "287" ;  // 절차구조취소신청서
psp.C.JOJEONGJOSEOSIN                = "331" ;  // 조정조서경정 신청서
psp.C.SIMPANKYEONGJEONGSIN           = "332" ;  // 심판경정 신청서
psp.C.YANGSIN                        = "336" ;  // 양육비직접지급명령 신청서
psp.C.YANGCANCELSIN                  = "337" ;  // 양육비 직접지급명령 취소 신청서
psp.C.ILCANCELSIN                    = "338" ;  // 일시금지급명령신청서
psp.C.DAMBOSIN                       = "405" ;  // 담보제공명령신청서
psp.C.GACHUSIN                       = "706" ;  // 가처분신청서
psp.C.GACHUCANCELSIN                 = "033" ;  // 가처분취소 신청서
psp.C.GACHUIISIN                     = "035" ;  // 가처분이의 신청서
psp.C.GAAPSIN                        = "705" ;  // 가압류 신청서
psp.C.GAAPCANCELSIN                  = "032" ;  // 가압류취소 신청서
psp.C.GAAPIISIN                      = "034" ;  // 가압류이의 신청서
psp.C.JIPHANGCANCELSIN               = "707" ;  // 집행정지취소 신청서
psp.C.JIPHANGSIN                     = "619" ;  // 집행정지 신청서
psp.C.GANJEOPGANGJAE                 = "701" ;  // 간접강제 신청서
psp.C.ETCSIN                         = "999" ;  // 기타신청서

psp.C.BJGAAPSIN                      = "100" ;  // 가압류 신청서
psp.C.BJGACHUSIN                     = "200" ;  // 가처분 신청서
psp.C.JUTAEKIMCHAGWON                = "328" ;  // 주택임차권등기명령 신청서
psp.C.SANGGAIMCHAGWON                = "339" ;  // 상가임차권등기명령 신청서
psp.C.GONGSICHOIGO                   = "401G" ; // 공시최고 신청서
psp.C.JESOJUNHOAHA                   = "612" ;  // 제소전화해 신청서
psp.C.JIKMUDAEHANGSIN                = "237" ;  // 직무대행자선임 가처분 신청서

psp.C.GAMSUBOJON                     = "325" ;  // 감수보존 신청서
psp.C.JAESOMR                        = "321" ;  // 제소명령 신청서
psp.C.GAAPJIPCANCEL                  = "324" ;  // 가압류집행취소 신청(해방공탁에 의한)
psp.C.BJGACHUCANCELSIN               = "261" ;  // (보존처분) 가처분취소 신청서
psp.C.BJGACHUIISIN                   = "260" ;  // (보존처분) 가처분이의 신청서
//psp.C.BJGAAPCANCELSIN                = "161" ;  // (보존처분) 가압류취소 신청서 BJGAAPCANCEL 과 중복되어 삭제함. 23.07.28 이동섭
psp.C.BJGAAPIISIN                    = "160" ;  // (보존처분) 가압류이의 신청서
psp.C.JUTAEKIMCHAII                  = "330" ;  // 주택임차권등기명령에대한이의
psp.C.SANGGAIMCHAII                  = "360" ;  // 상가임차권등기명령에대한이의
psp.C.GJEODANGBOOCG                  = "106" ;  // 근저당권부채권
psp.C.JSBOOCG                        = "136" ;  // 전세권부채권

//주택/상가 임차권등기명령에 대한 취소신청서 추가
psp.C.JUTAEKIMCHACANCEL              = "361" ;  // 주택임차권등기명령에 대한 취소신청서
psp.C.SANGGAIMCHACANCEL              = "362" ;  // 상가임차권등기명령에 대한 취소신청서
//기타집행 신청서명 추가
psp.C.BDSGANGJAESIN                  = "09WGJ" ;  // 부동산강제관리 신청서 사건명코드 변경(9901WGJ -> 09WGJ)
psp.C.JHIUISIN                       = "9902WGJ"; // 집행에 관한 이의신청서
psp.C.KMGSIUISIN                     = "08WGJ" ;  // 경매개시결정에 대한 이의신청서
psp.C.BDSINDOSIN                     = "06WGJ" ;  // 부동산인도명령신청서

psp.C.BDSGRORDSIN                    = "9923WGJ" ;// 부동산관리명령신청서(saNmCd)

//기타집행 신청서 사건명코드 추가
psp.C.BDSGANGJAESIN_WGJ              = "09" ;  // 부동산강제관리 신청서 사건명코드 변경(9901 -> 09)
psp.C.JHIUISIN_WGJ                   = "9902" ;// 집행에 관한 이의신청서
psp.C.KMGSIUISIN_WGJ                 = "08" ;  // 경매개시결정에 대한 이의신청서
psp.C.BDSINDOSIN_WGJ                 = "06" ;  // 부동산인도명령신청서
psp.C.BDSGRORDSIN_WGJ                = "9923" ;// 부동산관리명령신청서(saNmCd)

//권한코드 상수
psp.C.AUTH_SBMSN                     = "10" ;  // 전자제출 (asis) AUTH_JCHUL
psp.C.AUTH_DLVR                      = "20" ;  // 송달확인 (asis) AUTH_SDCFM
psp.C.AUTH_CSINQ                     = "30" ;  // 사건조회 (asis) AUTH_SASCH
psp.C.AUTH_PAY                       = "40" ;  // 전자납부 (asis) AUTH_ELPAY
psp.C.AUTH_SGNT                      = "50" ;  // 각종서명 (asis) AUTH_SIGND
psp.C.AUTH_BTPRT                     = "60" ;  // 당사자조회 : 발급문서 당사자정보조회 권한
psp.C.AUTH_CRMCS                     = "70" ;  // 형사사건조회 : 형사전자사본화사건 조회 권한

//민사(가압류, 가처분 신청서 중에서 제3채무자가 보여야 하고 입력필수 사건명)
psp.C.fillJaeSamSaNmCd                   = "102,106,115,136,137";

//가사 가압류, 가처분 신청서 중에서 제3채무자가 보여야 하는 사건명
//[26A-PSP-0128] (141)가상자산이전청구권가압류 추가
psp.C.jaeSamSaNmCd                   = "100,102,106,107,108,109,112,115,119,121,124,125,126,127,128,133,134,136,137,138,141,200,206,209,220,221,222,226,229,235,236,244";

// 사건구분 명 추가
psp.C.CHA_NM                         = "차";   // 012
psp.C.CHAJUN_NM                      = "차전"; // 400
psp.C.SAGBN_TAGYUNG_NM               = "타경"; // 013
psp.C.SAGBN_TAGI_NM                  = "타기"; // 014
psp.C.SAGBN_TACHAE_NM                = "타채"; // 200
psp.C.SAGBN_TAIN_NM                  = "타인"; // 300
psp.C.SAGBN_TABAE_NM                 = "타배"; // 301
psp.C.JA_NM                          = "자";  // 011

// 채무불이행자명부등재신청, 재산명시신청서 '호','호협' 사건구분이 필요없는 법원코드
// 대법원,고등법원, 서울행정법원, 서울회생법원, 특허법원, 법원행정처, (부산고등법원(울산)) 추가
// 20230708 수원회생법원, 부산회생법원 추가(23. 6. 15 기준)
// 20260301 광주회생법원, 대전회생법원, 대구회생법원 추가
psp.C.CHK_BUB_CD                     = "000100,000200,000400,000300,000600,000500,000501,000502,000601,000201,000401,000402,000220,000221,000700,000110,000249,000443,000543,000291,000321";
/*
 * (ASIS) ecf.c.VAR_NAME ==> (TOBE) psp.C.VAR_NAME (END)
 */

//기타서류 제출 제한 서류명 추가
psp.C.ETC_DOC_LMT_NM=["감정신청서","신체감정신청서","사실조회신청서","과세정보제출명령신청서","금융거래정보제출명령신청서","문서제출명령신청서"
                      ,"인증등본송부촉탁신청서","증인신청서","소송대리허가신청및소송위임장","피고경정신청서","검증신청서","당사본인신문신청서"
                      ,"검증신청","증거신청","감정신청","당사자본인신문신청서","문서송부촉탁신청서","문서송부촉탁신청","진료기록감정신청서"];

//제증명 문건 코드
psp.C.SD_JM                          = "080";  // 송달증명
psp.C.HJ_JM                          = "081";  // 확정증명
psp.C.HJ_JM_SAM                      = "081C3";  // 확정증명(채권압류및전부명령)- 실제문건코드는 아님(구분하기 위한 코드값)
psp.C.JPJB_JHM                       = "960";  // 집행문(정본포함)
psp.C.SDJM_GJ                        = "961";  // 송달증명(경정결정)
psp.C.IHJB_JHM                       = "118";  // 이행권고결정 제증명
psp.C.SDHJ_JM                        = "100";  // 송달및확정
psp.C.PG_JB                          = "189";  // 판결정본
psp.C.PG_DB                          = "089";  // 판결등본
psp.C.GJ_JB                          = "540";  // 결정정본
psp.C.GJ_DB                          = "662";  // 결정등본
psp.C.JS_JB                          = "541";  // 조서정본
psp.C.JS_DB                          = "088";  // 조서등본
psp.C.BDP_DB                         = "206";  // 배당표등본
psp.C.JHM_ST                         = "988";  // 집행문수통부여신청(정본포함)
psp.C.JHM_JD                         = "989";  // 집행문재도부여신청(정본포함)
psp.C.SY_JM                          = "227";  // 사용증명
psp.C.JGMR_JB                        = "542";  // 지급명령정본(수통,재도)
psp.C.JGMR_DB                        = "663";  // 지급명령등본
psp.C.IHDB_JHM                       = "664";  // 이행권고결정등본
psp.C.BJSHNI_JM                      = "234";  // 변제수행납입증명원
psp.C.SOGYESOK_JM                    = "092";  // 소계속증명원


//제증명 문건 리스트
psp.C.CELS_JJM_LIST = [
	psp.C.SD_JM,                          // 송달증명
	psp.C.HJ_JM,                          // 확정증명
	psp.C.HJ_JM_SAM,                      // 확정증명(채권압류및전부명령)- 실제문건코드는 아님(구분하기 위한 코드값)
	psp.C.JPJB_JHM,                       // 집행문(정본포함)
	psp.C.SDJM_GJ,                       // 송달증명(경정결정)
	psp.C.IHJB_JHM,                       // 이행권고결정 제증명
	psp.C.SDHJ_JM,                        // 송달및확정
	psp.C.PG_JB,                          // 판결정본
	psp.C.PG_DB,                          // 판결등본
	psp.C.GJ_JB,                          // 결정정본
	psp.C.GJ_DB,                          // 결정등본
	psp.C.JS_JB,                          // 조서정본
	psp.C.JS_DB,                          // 조서등본
	psp.C.BDP_DB,                         // 배당표등본
	psp.C.JHM_ST,                         // 집행문수통부여신청(정본포함)
	psp.C.JHM_JD,                         // 집행문재도부여신청(정본포함)
	psp.C.SY_JM,                          // 사용증명
	psp.C.JGMR_JB,                        // 지급명령정본(수통,재도)
	psp.C.JGMR_DB,                        // 지급명령등본
	psp.C.IHDB_JHM,                       // 이행권고결정등본
	psp.C.BJSHNI_JM,                      // 변제수행납입증명원
	psp.C.SOGYESOK_JM                     // 소계속증명원
];

//[26A-PSP-0070]송달/확정증명 조건부 수동발급대상 사건구분
psp.C.CDTL_PVE_ISSU_CS_DVS_CD_SD_JM = "071,072,177,178,200,300";
psp.C.CDTL_PVE_ISSU_CS_DVS_CD_HJ_JM = "071,072,073,177,178,200";

//비송 코드 추가 Start 23.08.16 이동섭
psp.C.CHUNGSANHEAIMSIN               = "926";  // 김은정, 2015.03.05 [CJS6] 청산인의 해임 추가
//비단
psp.C.BDGUNGYOSIN                    = "609D"; // 서류보존인선임신청
psp.C.BDCHUNGSANINSIN                = "611D"; // 청산인선임신청
//psp.C.BDBOSUGYULSIN            = "921D"; // 보수결정신청
psp.C.BDCHUNGSANHEAIMSIN             = "926D"; // 청산인의 해임
psp.C.BDBISONGETC                    = "999D"; // 기타 신청서
psp.C.GTAKSJJGTAKMBGISISIN           = "918";  // 변제물의 공탁소 지정과 공탁물보관인의 선임
psp.C.FOREIGNHSYUPSPSSIN             = "922";  // 외국회사 영업소폐쇄
psp.C.BJCHDHGSIN                     = "919";  // 질물(유치물)에 의한 변제충당의 허가
psp.C.SUTACJAHEAIM                   = "927";  // 수탁자의 해임
psp.C.SINTACSUNIM                    = "928";  // 신탁재산관리인 선임
psp.C.SINSUTAKSUNIM                  = "929";  // 신수탁자 선임
psp.C.UHANHAPBYUNG                   = "930";  // 유한회사의 주식회사에의 합병인가
psp.C.GADUNGGIMR                     = "931";  // 가등기가처분명령
//비합
psp.C.BHGUNGYOSIN                    = "609H"; // 서류보존인선임신청
psp.C.BHCHUNGSANINSIN                = "611H"; // 청산인선임신청
//psp.C.BHBOSUGYULSIN            = "921H"; // 보수결정신청
psp.C.BHCHUNGSANHEAIMSIN             = "926H"; // 청산인의 해임
psp.C.BHBISONGETC                    = "999H"; // 기타 신청서
psp.C.FOREIGNHSJC                    = "608";  // 외국회사청산절차개시및청산인선임신청
psp.C.CHEMUBYUNJE                    = "610";  // 채무변제허가신청
psp.C.BALGISULIP                     = "907";  // 발기설립 조사
psp.C.SINJUBALHANG                   = "908";  // 신주발행 조사
psp.C.IMSICHONGHEA                   = "909";  // 임시(대의원)총회소집허가
psp.C.JUJUCHONGHEA                   = "910";  // 주주총회소집허가신청
psp.C.SANGMUHANGWE                   = "911";  // 상무 외 행위
psp.C.GUMSAINSUNIM                   = "912";  // 검사인 선임
psp.C.JOJICBYUNGYUNG                 = "913";  // 유한회사를 주식회사로의 조직변경인가
psp.C.IMUIMAGAC                      = "914";  // 단주의 임의매각 허가
psp.C.MOJIBJOSA                      = "917";  // 모집설립조사
psp.C.DAERIINSUNIM                   = "920";  // 특별대리인선임
psp.C.GUMSAHUGA                      = "932";  // 회계장부열람 및 검사허가
psp.C.JIPHESOJIPHUGA                 = "933";  // 관리단집회소집허가
psp.C.DAEPYOESASUNIM                 = "934";  // 대표이사직무대행자 선임
psp.C.ACMUNMIDALINGA                 = "935";  // 주식 액면미달 발행인가
psp.C.JUSICMAESU                     = "936";  // 주식매수가액결정
psp.C.SACHEGUNJA                     = "937";  // 사채권자집회결의인가
psp.C.IMSIESASUNIM                   = "938";  // 임시이사선임
psp.C.IMSIJOHAPJANG                  = "939";  // 임시조합장선임
psp.C.JUNGJAEIN                      = "940";  // 중재인선임
psp.C.GAMSAWEWON                     = "941";  // 일시 사외이사 겸 일시 감사위원선임
psp.C.ACNTCNCLTN                     = "593" ;  // 계좌해지허가신청서

//2024.03.07 (민사, 가사)가처분 사건중 등록(면허)세 영수필통지서 제외 사건
//가처분기타(200), 가등기(211), 공사금지(213), 공사중지(214), 방해금지(218), 부동산명도단행(219), 분양금지(221), 영업금지(228), 직무대행자선임(237), 직무집행정지(238),
//철거단행(239), 출입금지(240), 상호사용금지(245), 경업금지(246), 의결권행사금지(247), 의결권행사허용(248), 신주발행금지(249), 장부등열람허용(250), 임금지급(251), 지위보전(252)
//접근금지(253)
psp.C.PRDSP_EXCL_CS_DTL_CD           = "200,211,213,214,218,219,221,228,237,238,239,240,245,246,247,248,249,250,251,252,253";

// 송달료 환급통지방식
psp.C.RFND_AVTSMT_MEANS_1 = "1"; //문자메세지
psp.C.RFND_AVTSMT_MEANS_2 = "2"; //모바일 메신저(카카오톡)
psp.C.RFND_AVTSMT_MEANS_3 = "3"; //우편
psp.C.RFND_AVTSMT_MEANS_SMS = "문자메시지"; //1
psp.C.RFND_AVTSMT_MEANS_SMA = "모바일 메신저(카카오톡)"; //2
psp.C.RFND_AVTSMT_MEANS_POST = "우편"; //3

// 가사비송 사건명코드
psp.C.WILLSIMPANSANMCD = "68"; // 유언에 관한 사건 심판청구 사건명코드

// 서류목록화면탭
psp.C.ECDOC_LST_TAB_CV_DC = "PSPA13M03"; // 민사 서류 - 지급명령(독촉)신청

// 화면아이디
psp.C.SCRN_CS_IDNTY = "PSPA0UM01"; // 사건확인 화면
psp.C.SCRN_CRTFCS_IDNTY = "PSPA2HM01"; // 제증명 사건확인 화면

// 문서목록기본 세번째조건내용(THRTM_COND_CTT)
psp.C.THRTM_PVE = "PVE"; // 제증명 수동발급만 가능

// 문서목록키 Start

psp.C.LCL_CL_CD_PCV = "01"; // 민사서류
psp.C.LCL_CL_CD_PKS = "02"; // 가사서류
psp.C.LCL_CL_CD_PHS = "03"; // 행정서류
psp.C.LCL_CL_CD_PPT = "04"; // 특허서류
psp.C.LCL_CL_CD_PHP = "05"; // 회생파산서류
psp.C.LCL_CL_CD_PJG = "06"; // 민사집행서류
psp.C.LCL_CL_CD_PEG = "07"; // 비송과태료서류
psp.C.LCL_CL_CD_PHG = "09"; // 형사서류

psp.C.MCL_CL_CD_RPLYDC = "91"; // 회신서 등 제출

psp.C.OFDOC_CL_CD_ARR_GIVE_ORD_APLY = [ // 지급명령(독촉)신청
	"40", // 지급명령신청 관련
	"41", // 지급명령 청구취지 관련
	"42", // 지급명령 보정서/송달 관련
	"43", // 지급명령 당사자 관련
	"44", // 지급명령 소송대리 관련
	"45", // 지급명령 절차 관련
	"46", // 지급명령 기타
	"47", // 일반 독촉사건(‘차’)관련
];

psp.C.KEY_ES_IR_HSPROCSTARTSIN         = "05132259"; // 개인회생절차 개시신청서(간)
psp.C.KEY_ES_IRCRDTRBOJUNG             = "05132260"; // 보정서(채권자목록)(간)
psp.C.KEY_ES_REPAYPLANBOJUNG           = "05132261"; // 보정서(변제계획안)(간)
psp.C.KEY_ES_CRDTRREPAYPLANBOJUNG      = "05132262"; // 보정서(채권자목록 및 변제계획안)(간)
psp.C.KEY_ES_CGJLISTMOIDFYSIN          = "05132263"; // 채권자목록수정허가신청(간)
psp.C.KEY_ES_CRDTRREPAYPLANMODIFYSIN   = "05132264"; // 채권자목록 및 변제계획 수정안 제출서(간)
psp.C.KEY_ES_REPAYPLANMODIFYSIN        = "05132265"; // 변제계획 수정안 제출서(간)

psp.C.KEY_ES_PASANBOGOSEO              = "05142443"; // 파산관재인보고서(파일첨부)

psp.C.KEY_LIST_JIGUBMYUNGSIN_BTC = [ // 지급명령신청서 일괄제출
        "0103402", // 민사서류 - 민사전체서류 - 지급명령신청 관련 - 지급명령신청서 일괄제출
        "0104402"  // 민사서류 - 지급명령(독촉) 신청 - 지급명령신청 관련 - 지급명령신청서 일괄제출
];

psp.C.KEY_LIST_ES_EFORM_HP = [ // 간이Eform (회생파산) 목록
	psp.C.KEY_ES_IR_HSPROCSTARTSIN, // 개인회생절차 개시신청서(간)
	psp.C.KEY_ES_IRCRDTRBOJUNG, // 보정서(채권자목록)(간)
	psp.C.KEY_ES_REPAYPLANBOJUNG, // 보정서(변제계획안)(간)
	psp.C.KEY_ES_CRDTRREPAYPLANBOJUNG, // 보정서(채권자목록 및 변제계획안)(간)
	psp.C.KEY_ES_CGJLISTMOIDFYSIN, // 채권자목록수정허가신청(간)
	psp.C.KEY_ES_CRDTRREPAYPLANMODIFYSIN, // 채권자목록 및 변제계획 수정안 제출서(간)
	psp.C.KEY_ES_REPAYPLANMODIFYSIN  // 변제계획 수정안 제출서(간)
];

psp.C.KEY_GNRL_RHBL_STRT_APLY = "0517251"; // 일반회생 개시신청서
psp.C.KEY_CORP_RHBL_STRT_APLY = "0515251"; // 법인회생 개시신청서
psp.C.KEY_GNRL_RHBL_ES_STRT_APLY = "0517254"; // 일반회생 간이회생절차 개시신청서
psp.C.KEY_CORP_RHBL_ES_STRT_APLY = "0515254"; // 법인회생 간이회생절차 개시신청서
// 문서목록키 End

//파일프로퍼티파라미터키 Start
psp.C.FPPKEY_OPEN_YMD_STR           = "fppkeyOpenYmdStr";           // 오픈일자
psp.C.FPPKEY_IDNTY_USEYN_LAWYER1    = "fppkeyIdntyUseYnLawyer1";    // 확인여부(변호사1)
psp.C.FPPKEY_IDNTY_USEYN_LAWYER2    = "fppkeyIdntyUseYnLawyer2";    // 확인여부(변호사2)
psp.C.FPPKEY_IDNTY_USEYN_LAWYER3    = "fppkeyIdntyUseYnLawyer3";    // 확인여부(변호사3)
psp.C.FPPKEY_IDNTY_USEYN_REALNAME   = "fppkeyIdntyUseYnRealname";   // 확인여부(실명)
psp.C.FPPKEY_TEL_USER               = "fppkeyTelUser";              // 통신3사 아이디 (사실조회회신)
psp.C.FPPKEY_URL_EKT                = "fppkeyUrlEkt";               // 공탁사무URL
psp.C.FPPKEY_URL_ICHATBOT           = "fppkeyUrlIchatbot";          // 지능형 전자소송 챗봇 서비스URL
psp.C.FPPKEY_URL_INTGLGN_PGJ        = "fppkeyUrlIntglgnPgj";        // 통합로그인 시스템별 리턴URL(PGJ)
psp.C.FPPKEY_URL_INTGLGN_PGP        = "fppkeyUrlIntglgnPgp";        // 통합로그인 시스템별 리턴URL(PGP)
psp.C.FPPKEY_URL_INTGLGN_SSGO       = "fppkeyUrlIntglgnSsgo";       // 통합로그인 시스템별 리턴URL(SSGO)
psp.C.FPPKEY_URL_PGJ                = "fppkeyUrlPgj";               // 법원경매정보URL
psp.C.FPPKEY_URL_PGP                = "fppkeyUrlPgp";               // 사법정보공개포털URL
psp.C.FPPKEY_URL_PGP_OVRLLWINF      = "fppkeyUrlPgpOvrllwinf";      // 종합법률정보URL
psp.C.FPPKEY_URL_PGP_URI_STAT       = "fppkeyUrlPgpUriStat";        // 사법정보공개포털URL 쿼리스트링
psp.C.FPPKEY_URL_LINK_PJG           = "fppkeyUrlLinkPjg";           // 로그인연동(전자공탁) URL

psp.C.FPPKEY_MAX_NORMAL_FILE       = "fppkeyMaxNormalFile";         // SMKO BIG을 사용하기 위한 한계용량
// 파일프로퍼티파라미터키 End
// 일반사용자중 [법인/단체] 사용자유형 목록 : 21=법인, 22=단체(비법인), ..., 35=행정청
psp.C.G_ORGS  = [ psp.C.BUBIN, psp.C.DANCHE, psp.C.JADANCHE, psp.C.NATION, psp.C.HANGJUNG ];

// 자격사 사용자중 [자격대리인] 사용자유형 목록 : 31=변호사, 32=변리사, ..., 38=공익법무관. (주의) 37=집행사문소 제외
psp.C.Q_AGNTS = [ psp.C.BYUNHO, psp.C.BYUNLEE, psp.C.BUBMU, psp.C.PTBUBIN, psp.C.HAPDONG, psp.C.SSUSER, psp.C.GBUSER ];

// 자격사 사용자중 [법무사] 사용자유형 목록 : 41=법무사, 42=법무사합동법인(법무사법인)
psp.C.Q_CJSS = [ psp.C.BUBMUSA, psp.C.BUBMUSAHAP ];

//형사 문건 코드
psp.C.BYEONRONYOJISEO = "414";     //변론요지서
psp.C.GONGPANJUNBISEOMYEON = "010";     //공판준비서면
psp.C.UIGYEONSEOPIGOINYONG = "474";     //의견서피고인용
psp.C.UIGYEONSEOGITA = "576";     //의견서기타
psp.C.BANSEONGMUN = "410";     //반성문
psp.C.CHAMGOSEORYU = "061";     //참고서류
psp.C.JUSOBYEONGYEONGSINGOSEO = "040";     //주소변경신고서
psp.C.JUSOSONGDALJANGSOBYEONGYEONG   = "550" ;  //주소/송달장소 변경신고서 (형사 : 550 / 민사 : 880)
psp.C.SONGDALJANGSOSONGDARYEONGSUIN = "553";     //송달장소및송달영수인신고서
psp.C.JEUNGGEOSEOLMYEONGSEO = "466";     //증거설명서
psp.C.JEUNGGEOINBUSEO = "239";     //증거인부서
psp.C.JEUNGGEOJARYO = "475";     //증거자료
psp.C.JEUNGINSINCHEONGSEO = "051";     //증인신청서
psp.C.JEUNGINJINSULSEO = "740";     //증인진술서
psp.C.JEUNGINJIWONJEOLCHASINCHEONGSEO = "868";     //증인지원절차신청서
psp.C.JEUNGINJIWONJEOLCHASINCHEONGSEOCH = "868";     //증인지원절차신청서(취약)
psp.C.GEOMJEUNGSINCHEONGSEO = "053";     //검증신청서
psp.C.GAMJEONGSINCHEONGSEO = "054";     //감정신청서
psp.C.SASILJOHOESINCHEONGSEO = "563";     //사실조회신청서
psp.C.GWASEJEONGBOJECHULMYEONGSEONG = "121";     //과세정보제출명성신청서
psp.C.GEUMYUNGGEORAEJEBOJECHULMRSC = "122";     //금융거래정보제출명령신청서
psp.C.MUNSEOJECHULMYEONGRYEONG = "056";     //문서제출명령신청서
psp.C.MUNSEOSONGBUCHOKTAKSINCHEONGSEO = "066";     //문서송부촉탁신청서
psp.C.INJEUNGDEUNGBONSONGBUCHOKTAK = "067";     //인증등본송부촉탁신청서
psp.C.GAMJEONGSEO = "055";     //감정서
psp.C.SASILJOHOEHOESIN = "063";     //사실조회회신
psp.C.MUNSEOSONGBUSEO = "068";     //문서송부서
psp.C.GWASEJEONGBOHOESIN = "734";     //과세정보회신
psp.C.GEUMYUNGGEORAEJEBOJEGONGYGHS = "115";     //금융거래정보제공요구서회신
psp.C.MUNSEOJECHUL = "290";     //문서제출
psp.C.GONGPANGIILBYEONGYEONGSINCHEONGSEO = "483";     //공판기일변경신청서
psp.C.GIILJIJEONGSINCHEONGSEO = "031";     //기일지정신청서
psp.C.BYEONRONJAEGAESINCHEONGSEO = "033";     //변론재개신청서
psp.C.BYEONGHAPSINCHEONGSEO = "032";     //병합신청서
psp.C.BUNRISINCHEONGSEO = "877";     //분리신청서
psp.C.GUKSEONBYEONHOINSEONJEONGCG = "420";     //국선변호인선정청구서
psp.C.BYEONHOINSEONIMGYE = "412";     // 변호인선임계
psp.C.PIHAEJABYEONHOINSEONIMGYE = "370";     //피해자 변호사선임계
psp.C.DAMDANGBYEONHOSAJIJEONGSEO = "023";     //담당변호사지정서
psp.C.BYEOHOINSAIMSEO = "025";     //벼호인사임서
psp.C.SAIMHEOGASC = "586";     //사임허가신청서
psp.C.BYEONHOINJUSOBYEONGYEONGSG = "047";     //변호인주소변경신고서
psp.C.BOJOINSINGOSEO = "435";     //보조인신고서
psp.C.DAEPYOBYEONHOINJIJEONGSC = "999";     //대표변호인지정신청서
psp.C.GOSOCHWIHASEOCHEOBEOLBS = "545";     //고소취하서처벌불원서
psp.C.HABUISEO = "424";     //합의서
psp.C.GUSOKJIPHAENGJEONGJISC = "431";     //구속집행정지신청서
psp.C.GMCHAMYEOJAEPANHUIMANG = "860";     //국민참여재판의사확인서희망
psp.C.GMCHAMYEOJAEPANBULHUIMANG = "863";     //국민참여재판의사확인서불희망
psp.C.GWATAERYOGYEOLJEONGEDAEHANIUISC = "942";     //과태료결정에대한이의신청서
psp.C.IUISINCHEONGSEO = "038";     //이의신청서
psp.C.BULCHULSEOKHEOGASINCHEONGSEOPIGO = "125";     //불출석허가신청서피고인
psp.C.BULCHULSEOKSAYUSEOJEUNGIN = "046";     //불출석사유서증인
psp.C.YEOHAENGHEOGASINCHEONGSEO = "418";     //여행허가신청서
psp.C.HANGSOJANG = "070";     //항소장
psp.C.HANGSOIYUSEO = "036";     //항소이유서
psp.C.SANGGOJANG = "075";     //상고장
psp.C.SANGGOIYUSEO = "077";     //상고이유서
psp.C.HANGGOJANG = "074";     //항고장
psp.C.HANGGOIYUSEO = "243";     //항고이유서
psp.C.JAEHANGGOJANG = "073";     //재항고장
psp.C.JAEHANGGOIYUSEO = "001";     //재항고이유서
psp.C.JEUKSIHANGGOJANG = "072";     //즉시항고장
psp.C.JAESIMCHEONGGUSEO = "699";     //재심청구서
psp.C.HANGSOCHWIHASEO = "037";     //항소취하서
psp.C.HANGSOPOGISEO = "745";     //항소포기서
psp.C.SANGGOCHWIHASEO = "078";     //상고취하서
psp.C.SANGGOPOGISEO = "747";     //상고포기서
psp.C.HANGGOCHWIHASEO = "551";     //항고취하서
psp.C.HANGGOPOGISEO = "806";     //항고포기서
psp.C.JAEHANGGOCHWIHASEO = "002";     //재항고취하서
psp.C.JAEHANGGOPOGISEO = "808";     //재항고포기서
psp.C.JAESIMCHWIHASEO = "403";     //재심취하서
psp.C.JMSIMRIWIWONCHAMYGYEOLJEONGSC = "554";     //전문심리위원참여결정신청서
psp.C.JMSIMRIWIWONCHAMYGYEOLJEONGCHSOAHABUI = "556";     //전문심리위원참여결정취소신청서합의
psp.C.JMSIMRIWIWONCHAMYGYEOLJEONGCHSO = "555";     //전문심리위원참여결정취소신청서
psp.C.SEOLMYEONGUIGYEONSEO = "557";     //설명의견서
psp.C.JUNBIJISUSUHAENGBOGOSEO = "558";     //준비지수수행보고서
psp.C.BULCHULSEOKMJSINCHEONGBSIMWONYONG = "867";     //불출석면제신청배심원용
psp.C.JILMUNPYOBAESIMWONYONG = "866";     //질문표배심원용
psp.C.JANGAEINSABEOPJIWONSINCHEONGSEO = "693";     //장애인사법지원신청서
psp.C.JANGAEINEURWIHANTONGYEOGANNAEMUN = "694";     //장애인을위한통역안내문
psp.C.APSUMULHWANBUSINCHEONGSEO = "433";     //압수물환부신청서
psp.C.GITA = "999";     //기타
psp.C.BOSEOKHEOGACHEONGGUSEO = "406";     //보석허가청구서
psp.C.GUSOKJEOKBUSIMCHEONGGUSEO = "407";     //구속적부심청구서
psp.C.GUSOKCHWISOCHEONGGUSEO = "408";     //구속취소청구서
psp.C.BAESANGMYEONGRYEONGSINCHEONGSEO = "287";     // 배상명령신청서
psp.C.BAESANGMYEONGRYEONGGAJUNGSINCHEONGSEO = "284";     //배상명령신청서(저)사건(가정)
psp.C.BAESANGMYEONGRYEONGADONGSINCHEONGSEO = "285";     //배상명령신청서(동저)사건(아동)
psp.C.SANGSOGWONHOEBOKCHEONGGUSEO = "255";     //상소권회복청구서
psp.C.PANGYEOLGYEONGJEONGSINCHEONGSEO = "777";     //판결경정신청서
psp.C.JAEPANSEOGYEONGJEONGSINCHEONGSEO = "777";     //재판서경정신청서
psp.C.JEUNGGEOBOJEONCHEONGGUSEO = "776";     //증거보전청구서
psp.C.MOLSUBOJEONMYEONGRYEONGCHWISOCG = "776";     //몰수보전명령취소청구서
psp.C.CHUJINGBOJEONMYEONGRYEONGCHWISOCG = "776";     //추징보전명령취소청구서
psp.C.SOSONGHATEUKBYEOLDAERIINSEONIMCG = "776";     //소송행위특별대리인선임청구서
psp.C.APSUMULGAHWANBUCHEONGGUSEO = "776";     //압수물가환부청구서
psp.C.WIHEONSIMPANJECHEONGSINCHEONGSEO = "773";     //위헌심판제청신청서
psp.C.GIPISINCHEONGSEO = "777";     //기피신청서
psp.C.TOJIGWANHARUIBYEONGHAMSIMRISC = "777";     //토지관할의병함심리신청서
psp.C.BIYONGBOSANGCHEONGGUSEO = "774";     //비용보상청구서
psp.C.HYEONGSABOSANGCHEONGGUSEO = "774";     //형사보상청구서
psp.C.PANSAJUNHANGGOJANG = "442";     // 법관의 재판에 대한 준항고장
psp.C.SUSAJUNHANGGOJANG = "442";     // 수사기관 처분에 대한 준항고장
psp.C.JAEJEONGSINCHEONGBIYONGJIGEUMSIC = "439";     //재정신청비용지금신청서
psp.C.SOSONGBIYONGUIBINHAENGMYEONJEUISIC = "777";     //소송비용의집행면제의신청서
psp.C.GWANHARIJEONUISINCHEONGSEO = "777";     //관할이전의 신청서
psp.C.SUSAGIROGYEOLLAMDEUNGSAHEOYONGSIC = "718";     //수사기록열람등사허용신청서
psp.C.JEONGSIKJAEPANCHEONGGUGWONHOEBOKCG = "775";     //정식재판청구권회복청구서
psp.C.GITASINCHEONGCHWIHASEO = "604";     //기타신청취하서
psp.C.BOSEOKJOGEONBYEONGYEONGSINCHEONGSEOUG = "576";     //보석조건변경신청서의견서
psp.C.JAESANGWANGYEJINSULSEOBOSEOKGW = "106";     //재산관계진술서보석관련
psp.C.SOSONGDAERIHEOGASINCHEONGSEOBAESANGSC = "116";     //소송대리허가신청서배상신청
psp.C.BSSCPIGOINJEUNGINSINMUNSCJEUNGGEOSC = "999";     //배상신청인의피고인증인신문신청및증거신청서
psp.C.JAEJEONGSINCHEONGCHWIHASEO = "604";     //재정신청취하서
psp.C.SOSONGBIYONGUIJIPHAENGMYEONJEUICS = "415";     //소송비용의집행면제의취하서
psp.C.IUISINCHEONGCHWIHASEO = "039";     //이의신청취하서
psp.C.BAESANGMYEONGRYEONGSINCHEONGCS = "604";     //배상명령신청취하서
psp.C.HYEONGSABOSANGCHEONGGUCHWIHASEO = "415";     //형사보상청구취하서
psp.C.JEONJASOSONGDONGUICHEOROESINCHEONGSEO = "749";     //전자소송동의철외신청서
psp.C.JAEPANJIPHAENGEGWANHANIUISCWIHASEOCS = "039";     //재판집행에관한 이의신청취하서
psp.C.HYEONGSAPANGYEOLSEODEUNGYEOLLAMJEHANSC = "722";     //형사판결서등열람제한신청
psp.C.JEONGSIKJAEPANCHEONGGUSEO = "400";     //정식재판청구서
psp.C.JEONGSIKJAEPANCHEONGGUCHWIHASEO = "402";     //정식재판청구취하서
psp.C.GOSOCHWIHASEOCHEOBEOLBURWONSEO = "545";     //고소취하서처벌불원서
psp.C.BYEONHOINUIGYEONSEO = "688";     //변호인의견서
psp.C.BULCHULSEOKSAYUSEO = "046";     //불출석사유서
psp.C.CHAMGOSEOMYEON = "123";     //참고서면
psp.C.GUKSEONBOJOINSEONJEONGCHEONGGU = "420";     //국선보조인선정청구
psp.C.BOJOINSEONIMHEOGACHEONGGUSEOGAJEONG = "665";     //보조인선임허가청구서가정
psp.C.ISONGSINCHEONG = "034";     //이송신청
psp.C.AMSUMULHWANBUSINCHEONG = "433";     //암수물환부신청
psp.C.WITAKBYEONGYEONGSINCHEONG = "436";     //위탁변경신청
psp.C.BOHOCHEOBUNBYEONGYEONGCHWISOJONGRYOSC = "440";     //보호처분변경취소종료신청서
psp.C.IMSIJOCHICHWISOBYEONGYEONGSINCHEONG = "514";     //임시조치취소변경신청
psp.C.GOJIHWAGINSEOGYEOMSINCHEONGSEO = "354";     //고지확인서겸신청서
psp.C.JINSULJORYEOGINGYEJWABEONHOSINGOSEO = "354";     //진술조력인계좌번호신고서
psp.C.JINSULJORYEOGINSUDANGJEUNGAEKSINCHEONGSEO = "354";     //진술조력인수당증액신청서
psp.C.GUKSEONBOJOBOSUJEUNGAEKSINCHEONGSEO = "561";     //국선보조보수증액신청서
psp.C.JIPHAENGSANGHWANGBOGOSEOSUTAKGIGWAN = "354";     //집행상황보고서수탁기관
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRIGEOMSA = "354";     //전문가진단의견서심리검사
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRISANGDAM = "354";     //전문가진단의견서심리상담
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRIJINDAN = "354";     //전문가진단의견서심리진단
psp.C.CHEOBUNBYEONGYEONGSINCHEONGSEO = "286";     //처분변경신청서
psp.C.TONGGOSEOILBANYONG = "334";     //통고서일반용
psp.C.TONGGOSEOHAKGYOJANGYONG = "334";     //통고서학교장용
psp.C.UIGYUNSEOPIGO                  = "474" ;  // 의견서(피고인용) 추가
psp.C.UIGYUNSEOGITA                  = "576" ;  // 의견서(기타) 추가
psp.C.TBYLGYMYNGWIBANTONGI = "354";     // 특별교육명령위반사항통지(수탁기관용)
psp.C.CHSOYEONCHYEOBJEONGCHUISAHSEO = "999";//   청소년참여법정참여의사확인서
psp.C.HWAHAEGWONGOGIILCHAMGADONGUISEO = "999";// 화해권고기일참가동의서
psp.C.HWAHAEGWONGOGIILCHAMGACHEOLHOESEO = "999";// 화해권고기일참가철회서
psp.C.HWAHAEGWONGOUIGYEONCHEONGCHWISEO = "999";// 화해권고 의견청취서
psp.C.SONYEONGAMHOILJI = "354";// 소년감호일지
psp.C.BOHOJAJIPHAENGSANGHWANGBOGOSEO = "354";// 보호자 집행상황보고서
psp.C.CHYOYAGASADAILJI = "354";// 치료요양감호상담에관한일지
psp.C.JEJINDANSUDANGCHEONGGUSEO = "354";// 전문가진단수당청구서
psp.C.TKYMJIPHAENGSANGHWANGBOGOSEO = "354";// 특별교육명령집행상황보고서(수탁기관)
psp.C.HWAHAEGGOWISUCHSEOYEONGSUSEO = "354";// 화해권고위원수당청구서영수서
psp.C.HWAHAEGWONGOWIWONUIGYEONSEO = "999";// 화해권고위원의견서
psp.C.SOKGIROKDEUNGSABONSINCHEONGSEO = "330";// 속기록 등 열람신청서
psp.C.WITAKBOHOWIWONBIYONGCHEONGGUSEOWIWON = "953";// 위탁보호위원비용청구서(위원)
psp.C.WITAKBATNEUNGIGWANBIYONGCHEONGGUSEOGIGWAN = "953";// 위탁받는기관비용청구서(기관)
psp.C.JAEPANGIROGYEOLLAMSINCHEONGSEO = "330";// 재판기록열람신청서
psp.C.PIHAEJAJAEPANGIROGYEOLLAMSINCHEONG = "449";// 피해자 재판기록열람신청
psp.C.PIHAEJASOKGIROKDEUNGYEOLLAMSINCHEONG = "446";// 피해자 속기록등열람신청
psp.C.NAUISAGUNJAEPANGIROGYEOLLAMSINCHEONGSEO = "448"; // 나의사건 재판기록열람신청서
//psp.C.PIHAEJA_WKSRECORDOPENSIN = "449" ;// 피해자 속기록등열람신청서, 피해자 재판기록열람신청서(형사)

//형사 신청사건 사건명코드 추가 내부에서 사용하는 코드와 다를 수있음
psp.C.JEUNGINJIWONJEOLCHASINCHEONGSEO_INTG = "1500";     //증인지원절차신청서
psp.C.JEUNGINJIWONJEOLCHASINCHEONGSEOCH_INTG = "1501";     //증인지원절차신청서(취약)
psp.C.DAEPYOBYEONHOINJIJEONGSC_INTG = "1503";     //대표변호인지정신청서
psp.C.BULCHULSEOKMJSINCHEONGBSIMWONYONG_INTG = "1504";     // 불출석/면제신청(배심원용)
psp.C.JILMUNPYOBAESIMWONYONG_INTG = "1502";     //질문표배심원용 (1505 중복으로 -> 1502)변경함
psp.C.GITA_G_INTG = "1558";     // 기타(공판)
psp.C.BOSEOKHEOGACHEONGGUSEO_INTG = "1505";     //보석허가청구서
psp.C.GUSOKJEOKBUSIMCHEONGGUSEO_INTG = "1506";     //구속적부심청구서
psp.C.GUSOKCHWISOCHEONGGUSEO_INTG = "1507";     //구속취소청구서
psp.C.BAESANGMYEONGRYEONGSINCHEONGSEO_INTG = "1508";     // 배상명령신청서
psp.C.SANGSOGWONHOEBOKCHEONGGUSEO_INTG = "1509";     // 상소권(항소권)회복청구서
psp.C.PANGYEOLGYEONGJEONGSINCHEONGSEO_INTG = "1510";     //판결경정신청서
psp.C.JAEPANSEOGYEONGJEONGSINCHEONGSEO_INTG = "1511";     // 재판서경정신청서(약식)
psp.C.JEUNGGEOBOJEONCHEONGGUSEO_INTG = "1512";     //증거보전청구서
psp.C.MOLSUBOJEONMYEONGRYEONGCHWISOCG_INTG = "1513";     //몰수보전명령취소청구서
psp.C.CHUJINGBOJEONMYEONGRYEONGCHWISOCG_INTG = "1514";     //추징보전명령취소청구서
psp.C.SOSONGHATEUKBYEOLDAERIINSEONIMCG_INTG = "1515";     //소송행위특별대리인선임청구서
psp.C.APSUMULGAHWANBUCHEONGGUSEO_INTG = "1516";     //압수물가환부청구서
psp.C.WIHEONSIMPANJECHEONGSINCHEONGSEO_INTG = "1517";     //위헌심판제청신청서
psp.C.GIPISINCHEONGSEO_INTG = "1518";     //기피신청서
psp.C.TOJIGWANHARUIBYEONGHAMSIMRISC_INTG = "1519";     //토지관할의병함심리신청서
psp.C.BIYONGBOSANGCHEONGGUSEO_INTG = "1520";     //비용보상청구서
psp.C.HYEONGSABOSANGCHEONGGUSEO_INTG = "1521";     //형사보상청구서
psp.C.PANSAJUNHANGGOJANG_INTG = "1522";     // 법관의 재판에 대한 준항고장
psp.C.JAEJEONGSINCHEONGBIYONGJIGEUMSIC_INTG = "1523";     //재정신청비용지금신청서
psp.C.SOSONGBIYONGUIBINHAENGMYEONJEUISIC_INTG = "1524";     //소송비용의집행면제의신청서
psp.C.GWANHARIJEONUISINCHEONGSEO_INTG = "1525";     //관할이전의 신청서
psp.C.SUSAGIROGYEOLLAMDEUNGSAHEOYONGSIC_INTG = "1526";     //수사기록열람등사허용신청서
psp.C.JEONGSIKJAEPANCHEONGGUGWONHOEBOKCG_INTG = "1527";     //정식재판청구권회복청구서
psp.C.BSSCPIGOINJEUNGINSINMUNSCJEUNGGEOSC_INTG = "1528";     //배상신청인의피고인증인신문신청및증거신청서
psp.C.BOJOINSEONIMHEOGACHEONGGUSEOGAJEONG_INTG = "1529";     //보조인선임허가청구서가정
psp.C.BAESANGMYEONGRYEONGGAJUNGSINCHEONGSEO_INTG = "1530";     //배상명령신청서(저)사건(가정)
psp.C.BAESANGMYEONGRYEONGADONGSINCHEONGSEO_INTG = "1531";     //배상명령신청서(동저)사건(아동)
psp.C.GOJIHWAGINSEOGYEOMSINCHEONGSEO_INTG = "1532";     //고지확인서 겸 신청서(진술조력인)
psp.C.JINSULJORYEOGINGYEJWABEONHOSINGOSEO_INTG = "1533";     //진술조력인계좌번호신고서
psp.C.JINSULJORYEOGINSUDANGJEUNGAEKSINCHEONGSEO_INTG = "1534";     //진술조력인수당증액신청서
psp.C.JIPHAENGSANGHWANGBOGOSEOSUTAKGIGWAN_GB_INTG = "1535";     //집행상황보고서수탁기관
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRIGEOMSA_GB_INTG = "1536";     //전문가진단의견서심리검사(가정)
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRISANGDAM_GB_INTG = "1537";     //전문가진단의견서심리상담
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRIJINDAN_GB_INTG = "1538";     //전문가진단의견서심리진단
psp.C.CHEOBUNBYEONGYEONGSINCHEONGSEO_INTG = "1539";     //처분변경신청서
psp.C.CHSOYEONCHYEOBJEONGCHUISAHSEO_INT = "1540";//    1540        청소년참여법정참여의사확인서
psp.C.HWAHAEGWONGOGIILCHAMGADONGUISEO_INT = "1541";//    1541        화해권고기일참가동의서
psp.C.HWAHAEGWONGOGIILCHAMGACHEOLHOESEO_INT = "1542";//    1542        화해권고기일참가철회서
psp.C.HWAHAEGWONGOUIGYEONCHEONGCHWISEO_INT = "1543";//    1543        화해권고 의견청취서
psp.C.SONYEONGAMHOILJI_INT = "1544";//    1544        소년감호일지
psp.C.BOHOJAJIPHAENGSANGHWANGBOGOSEO_INT = "1545";//    1545        보호자 집행상황보고서
psp.C.CHYOYAGASADAILJI_INT = "1546";//    1546        치료요양감호상담에관한일지
psp.C.JEJINDANSUDANGCHEONGGUSEO_INT = "1550";//    1550        전문가진단수당청구서
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRIGEOMSA_SB_INTG = "1547";     // 전문가진단의견서심리검사(소년)
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRIGEOMSA_SB_1_INTG = "1548";     // 전문가진단의견서-1(심리상담)
psp.C.JEONMUNGAJINDANUIGYEONSEOSIMRIGEOMSA_SB_2_INTG = "1549";     // 전문가진단의견서-2(심리진단)
psp.C.JIPHAENGSANGHWANGBOGOSEOSUTAKGIGWAN_SB_INTG = "1551";     // 집행상황보고서수탁기관
psp.C.TKYMJIPHAENGSANGHWANGBOGOSEO_INT = "1552";//    1552        특별교육명령집행상황보고서(수탁기관)
psp.C.HWAHAEGGOWISUCHSEOYEONGSUSEO_INT = "1553";//    1553        화해권고위원수당청구서영수서
psp.C.HWAHAEGWONGOWIWONUIGYEONSEO_INT = "1554";//    1554        화해권고위원의견서
psp.C.TBYLGYMYNGWIBANTONGI_INTG = "1555";     // 특별교육명령위반사항통지(수탁기관용)
psp.C.GITA_J_INTG = "1556";     // 기타(즉결)
psp.C.SOKGIROKDEUNGSABONSINCHEONGSEO_INT = "1557";//            속기록 등 열람신청서
psp.C.GITASINCHEONGCHWIHASEO_INT = "1558";//            기타 신청취하서
psp.C.JAEJEONGSINCHEONGCHWIHASEO_INT = "1559";//            재정신청취하서
psp.C.SOSONGBIYONGUIMYEONJEUICHWIHASEO_INT = "1560";//            소송비용의집행면제의취하서
psp.C.BAESANGMYRSINCHEONGCHWIHASEO_INT = "1561";//            배상명령신청취하서
psp.C.HYEONGSABOSANGCHEONGGUCHWIHASEO_INT = "1562";//            형사보상청구취하서
psp.C.GUSOKJEOKBUSIMSACHEONGGUCHWIHASEO_INT = "1563";//            구속적부심사청구취하서
psp.C.IUISINCHEONGCHWIHASEO_INT = "1564";//            이의신청취하서
psp.C.JAEJIPIUISINCHEONGCHWIHASEO_INT = "1565";//            재판집행에 관한 이의신청 취하서
psp.C.GUKSEONBYEONHOINSEONJEONGCHEONGGUSEO_INT = "1566";//        국선변호인선정청구서
psp.C.GUKSEONBOJOINSEONJEONGCHEONGGUSEO_INT = "1567";//           국선보조인선정청구
psp.C.IMSIJOCHICHWISOBYEONGYEONGSINCHEONGSEO_INT = "1568";//           임시조치취소ㆍ변경신청서
psp.C.IMSIJOCHICHWISOBYEONGYEONGSINCHEONGSEOPIHAEJA_INT = "1569";//    임시조치취소ㆍ변경신청서(피해자용)
psp.C.WITAKBOHOWIWONBIYONGCHEONGGUSEOWIWON_INT = "1570";// 위탁보호위원비용청구서(위원)
psp.C.WITAKBATNEUNGIGWANBIYONGCHEONGGUSEOGIGWAN_INT = "1571";// 위탁받는기관비용청구서(기관)
psp.C.JAEPANGIROGYEOLLAMSINCHEONGSEO_INT = "1572"; // 재판기록열람신청서
psp.C.PIHAEJAJAEPANGIROGYEOLLAMSINCHEONG_INT = "1573"; // 피해자 재판기록열람신청
psp.C.PIHAEJASOKGIROKDEUNGYEOLLAMSINCHEONG_INT = "1574"; // 피해자 속기록등열람신청
psp.C.JAESIMCHEONGGUSEO_INT = "1575"; // 재심청구서
psp.C.SUSAJUNHANGGOJANG_INT = "1576";     // 수사기관 처분에 대한 준항고장
psp.C.SMSSINCHEONGSEO_INT = "1577"; // 휴대전화 문자메시지를 통한 정보수신 신청서
psp.C.SMSSINCHEONGSEOPIHAEJA_INT = "1578"; // 휴대전화 문자메시지를 통한 정보수신 신청서(피해자용)
psp.C.TONGGOSEOILBANYONG_INT = "1579";     //통고서일반용
psp.C.TONGGOSEOHAKGYOJANGYONG_INT = "1580";     //통고서학교장
psp.C.JEUNGINJIWONJEOLCHASINCHEONGSEO_STR = "증인지원절차신청서";     //증인지원절차신청서

// 형사 청구서 리스트
psp.C.CHEONGUSEO = [
	psp.C.JAESIMCHEONGGUSEO,                      // 재심청구서
	psp.C.BOSEOKHEOGACHEONGGUSEO,                 // 보석허가청구서
	psp.C.GUSOKJEOKBUSIMCHEONGGUSEO,              // 구속적부심청구서
	psp.C.GUSOKCHWISOCHEONGGUSEO,                 // 구속취소청구서
	psp.C.SANGSOGWONHOEBOKCHEONGGUSEO,            // 상소권(항소권)회복청구서
	psp.C.JEUNGGEOBOJEONCHEONGGUSEO,              // 증거보전청구서
	psp.C.MOLSUBOJEONMYEONGRYEONGCHWISOCG,        // 몰수보전명령취소청구서
	psp.C.CHUJINGBOJEONMYEONGRYEONGCHWISOCG,      // 추징보전명령취소청구서
	psp.C.SOSONGHATEUKBYEOLDAERIINSEONIMCG,       // 소송행위 특별대리인 선임청구서
	psp.C.APSUMULGAHWANBUCHEONGGUSEO,             // 압수물가환부청구서
	psp.C.WIHEONSIMPANJECHEONGSINCHEONGSEO,       // 위헌심판제청신청서
	psp.C.BIYONGBOSANGCHEONGGUSEO,                // 비용보상청구서
	psp.C.HYEONGSABOSANGCHEONGGUSEO,              // 형사보상청구서
	psp.C.PANSAJUNHANGGOJANG,                     // 법관의 재판에 대한 준항고장
	psp.C.SUSAJUNHANGGOJANG,                      // 수사기관 처분에 대한 준항고장
	psp.C.JAEJEONGSINCHEONGBIYONGJIGEUMSIC,       // 재정신청비용지급신청서
	psp.C.JEONGSIKJAEPANCHEONGGUGWONHOEBOKCG,     // 정식재판청구권회복청구서
//	psp.C.JEONGSIKJAEPANCHEONGGUSEO,              // 정식재판청구서
	psp.C.CHEOBUNBYEONGYEONGSINCHEONGSEO,          // 처분변경신청서
	psp.C.BAESANGMYEONGRYEONGSINCHEONGSEO,     		// 배상명령신청서
	psp.C.BAESANGMYEONGRYEONGGAJUNGSINCHEONGSEO,     //배상명령신청서(저)사건(가정)
	psp.C.BAESANGMYEONGRYEONGADONGSINCHEONGSEO      //배상명령신청서(동저)사건(아동)
];

// 형사 열람신청 서류
psp.C.CELS_YEOLLAMSINCHEONG = [
	//psp.C.PIHAEJA_WKSRECORDOPENSIN,					// 피해자 속기록등열람신청서, 피해자 재판기록열람신청서(형사)
	psp.C.PIHAEJAJAEPANGIROGYEOLLAMSINCHEONG,		// 피해자 재판기록열람신청
	psp.C.PIHAEJASOKGIROKDEUNGYEOLLAMSINCHEONG,		// 피해자 속기록등열람신청
	psp.C.NAUISAGUNJAEPANGIROGYEOLLAMSINCHEONGSEO,	// 나의사건 재판기록열람신청서(비식별처리)
];

// 신청서(청구서) 이메일 체크  불필요 리스트
psp.C.CELS_EML_NOTVALID_LIST = [
	psp.C.JAESIMCHEONGGUSEO_INT,                    	// 재심청구서
	psp.C.GUSOKJEOKBUSIMCHEONGGUSEO_INTG,           	// 구속적부심청구서
	psp.C.BAESANGMYEONGRYEONGSINCHEONGSEO_INTG,     	// 배상명령신청서
	psp.C.PANGYEOLGYEONGJEONGSINCHEONGSEO_INTG,     	// 판결경정신청서
	psp.C.JEUNGGEOBOJEONCHEONGGUSEO,              		// 증거보전청구서
	psp.C.APSUMULGAHWANBUCHEONGGUSEO,             		// 압수물가환부청구서
	psp.C.GIPISINCHEONGSEO_INTG,						// 기피신청서
	psp.C.TOJIGWANHARUIBYEONGHAMSIMRISC_INTG,			// 토지관할 병합심리신청서
	psp.C.BIYONGBOSANGCHEONGGUSEO_INTG,					// 비용보상 청구서
	psp.C.HYEONGSABOSANGCHEONGGUSEO_INTG,     			// 형사보상청구서
	psp.C.PANSAJUNHANGGOJANG_INTG,						// 법관의 재판에 대한 준항고장
	psp.C.SUSAJUNHANGGOJANG_INT,						// 수사기관 처분에 대한 준항고장
	psp.C.SOSONGBIYONGUIBINHAENGMYEONJEUISIC_INTG,		// 소송비용 집행면제 신청서
	psp.C.GWANHARIJEONUISINCHEONGSEO_INTG,				// 관할이전 신청서
	psp.C.JAEJEONGSINCHEONGBIYONGJIGEUMSIC_INTG,		// 재정신청비용지금신청서
	psp.C.BAESANGMYEONGRYEONGGAJUNGSINCHEONGSEO_INTG,	// 배상명령신청서(저)사건(가정)
	psp.C.BAESANGMYEONGRYEONGADONGSINCHEONGSEO_INTG,	// 배상명령신청서(동저)사건(아동)
	psp.C.MOLSUBOJEONMYEONGRYEONGCHWISOCG_INTG,			// 몰수보전명령취소청구서
	psp.C.CHUJINGBOJEONMYEONGRYEONGCHWISOCG_INTG,		// 추징보전명령취소청구서
	psp.C.SOSONGHATEUKBYEOLDAERIINSEONIMCG_INTG,		// 소송행위특별대리인선임청구서
	psp.C.WIHEONSIMPANJECHEONGSINCHEONGSEO_INTG,		// 위헌심판제청신청서
	psp.C.GUSOKCHWISOCHEONGGUSEO_INTG,					// 구속취소청구서
	psp.C.JAEPANSEOGYEONGJEONGSINCHEONGSEO_INTG			// 재판서경정신청서(약식)
];

//신청서(청구서) 휴대폰 번호 체크  불필요 리스트
psp.C.CELS_TEL_NOTVALID_LIST = [
	psp.C.JAESIMCHEONGGUSEO_INT,                    	// 재심청구서
	psp.C.GUSOKJEOKBUSIMCHEONGGUSEO_INTG,           	// 구속적부심청구서
	psp.C.BAESANGMYEONGRYEONGSINCHEONGSEO_INTG,     	// 배상명령신청서
	psp.C.PANGYEOLGYEONGJEONGSINCHEONGSEO_INTG,     	// 판결경정신청서
	psp.C.JEUNGGEOBOJEONCHEONGGUSEO,              		// 증거보전청구서
	psp.C.APSUMULGAHWANBUCHEONGGUSEO,             		// 압수물가환부청구서
	psp.C.GIPISINCHEONGSEO_INTG,						// 기피신청서
	psp.C.TOJIGWANHARUIBYEONGHAMSIMRISC_INTG,			// 토지관할 병합심리신청서
	psp.C.BIYONGBOSANGCHEONGGUSEO_INTG,					// 비용보상 청구서
	psp.C.HYEONGSABOSANGCHEONGGUSEO_INTG,     			// 형사보상청구서
	psp.C.PANSAJUNHANGGOJANG_INTG,						// 법관의 재판에 대한 준항고장
	psp.C.SUSAJUNHANGGOJANG_INT,						// 수사기관 처분에 대한 준항고장
	psp.C.SOSONGBIYONGUIBINHAENGMYEONJEUISIC_INTG,		// 소송비용 집행면제 신청서
	psp.C.GWANHARIJEONUISINCHEONGSEO_INTG,				// 관할이전 신청서
	psp.C.JAEJEONGSINCHEONGBIYONGJIGEUMSIC_INTG,		// 재정신청비용지금신청서
	psp.C.BAESANGMYEONGRYEONGGAJUNGSINCHEONGSEO_INTG,	// 배상명령신청서(저)사건(가정)
	psp.C.BAESANGMYEONGRYEONGADONGSINCHEONGSEO_INTG,	// 배상명령신청서(동저)사건(아동)
	psp.C.MOLSUBOJEONMYEONGRYEONGCHWISOCG_INTG,			// 몰수보전명령취소청구서
	psp.C.CHUJINGBOJEONMYEONGRYEONGCHWISOCG_INTG,		// 추징보전명령취소청구서
	psp.C.SOSONGHATEUKBYEOLDAERIINSEONIMCG_INTG,		// 소송행위특별대리인선임청구서
	psp.C.WIHEONSIMPANJECHEONGSINCHEONGSEO_INTG,		// 위헌심판제청신청서
	psp.C.GUSOKCHWISOCHEONGGUSEO_INTG,					// 구속취소청구서
	psp.C.JAEPANSEOGYEONGJEONGSINCHEONGSEO_INTG			// 재판서경정신청서(약식)
]

//형사전자소송업무유형코드 리스트 - 2025.04.09 추가
psp.C.CRMCS_TASK_TYP_CD_LIST = [
	psp.C.SO_KIND_PHG,   //형사
	psp.C.SO_KIND_PHB,   //형사보호
	psp.C.SO_KIND_PYJ,   //영장
	psp.C.SO_KIND_PGS,   //즉결
	psp.C.SO_KIND_PGB,   //형사가정/아동
	psp.C.SO_KIND_PHY    //약식
];



//공판으로 들어가는 약식 신청서
psp.C.CRMCS_HY_LIST = [
	psp.C.JAESIMCHEONGGUSEO_INT,                    //재심청구서
	psp.C.JAEPANSEOGYEONGJEONGSINCHEONGSEO_INTG,    //재판서경정신청서(약식)
	psp.C.JEONGSIKJAEPANCHEONGGUGWONHOEBOKCG_INTG,  //정식재판청구권회복청구서
	psp.C.APSUMULGAHWANBUCHEONGGUSEO_INTG           //압수물가환부청구서
];

// 공판으로 들어가는 즉결신청서
psp.C.CRMCS_GS_LIST = [
	psp.C.GIPISINCHEONGSEO_INTG, // 기피신청서
	psp.C.JEONGSIKJAEPANCHEONGGUGWONHOEBOKCG_INTG //정식재판청구권회복청구서
];

// 공판으로 들어가는 영장신청서
psp.C.CRMCS_YJ_LIST = [
	psp.C.GUSOKJEOKBUSIMCHEONGGUSEO_INTG,  // 구속적부심
	psp.C.PANSAJUNHANGGOJANG_INTG,         // 법관의 재판에 대한 준항고장
	psp.C.SUSAJUNHANGGOJANG_INT            // 수사기관 처분에 대한 준항고장
];

//형사 시스템코드 리스트
psp.C.CRMCS_SYSTM_CD_LIST = [
	psp.C.LHG,
	psp.C.LHB,
	psp.C.LHY,
	psp.C.LYJ,
	psp.C.LGS
];

//형사전자소송유형코드 리스트 - 2026.05.28 추가
psp.C.CRMCS_TYP_CD_LIST = [
	psp.C.HG,   //형사공판
	psp.C.HY,   //형사약식
	psp.C.EY,   //전자약식
	psp.C.SB,   //소년보호
	psp.C.GB,   //가정/아동/성보호
	psp.C.KT,   //공탁
	psp.C.YJ,   //영장
	psp.C.GG,  //보존
	psp.C.GS   //즉결
];

// 형사 사건구분 코드
psp.C.SAGBN_HG_RO                      = "083";  // 형사항고 로
psp.C.SAGBN_HG_MO                      = "085";  // 형사재항고 모 [26A-PSP-0114]추가
psp.C.SAGBN_HG_GAMRO                   = "084";  // 치료감호항고 감로
psp.C.SAGBN_HG_JUNRO                   = "264";  // 부착명령항고 전로
psp.C.SAGBN_HG_BORO                    = "385";  // 보호관찰명령항고 보로
psp.C.SAGBN_HG_CHIRO                   = "366";  // 치료명령항고 치로
psp.C.SAGBN_HB_K                       = "099";  // 소년보호항고 크
psp.C.SAGBN_HB_SEO                     = "136";  // 가정보호항고 서
psp.C.SAGBN_HB_DONGSEO                 = "441";  // 아동보호항고 동서
psp.C.SAGBN_HB_SUNGRO                  = "261";  // 성매매관련보호항고 성로
psp.C.SAGBN_HG_GODAN                   = "077";  // 형사 1심 고단
psp.C.SAGBN_HG_GOHAB                   = "075";  // 형사 1심 고합
psp.C.SAGBN_HG_GOJUNG                  = "230";  // 형사 1심 고정
psp.C.SAGBN_HG_GAMGO                   = "076";  // 치료감호1심 감고
psp.C.SAGBN_HG_JUNGO                   = "265";  // 부착명령1심 전고
psp.C.SAGBN_HG_BOGO                    = "380";  // 보호관찰명령1심 보고
psp.C.SAGBN_HG_CHIGO                   = "360";  // 치료명령1심 치고
psp.C.SAGBN_HG_CHOCHI                  = "365";  // 성폭력수형자치료명령1심 초치
psp.C.SAGBN_HG_DONGGO                  = "350";  // 아동청소년보호1심 동고
psp.C.SAGBN_HG_NO                      = "079";  // 형사항소 노
psp.C.SAGBN_HG_GAMNO                   = "080";  // 치료감호항소 감노
psp.C.SAGBN_HG_JUNNO                   = "266";  // 부착명령항소 전노
psp.C.SAGBN_HG_BONO                    = "381";  // 보호관찰명령항소 보노
psp.C.SAGBN_HG_CHINO                   = "361";  // 치료명령항소 치노
psp.C.SAGBN_HG_DONGNO                  = "351";  // 아동청소년보호항소 동노

// 통고서
psp.C.TONGGOIN              = "10";      // 통고인
psp.C.BOHOSONYEON           = "21";      // 보호소년
psp.C.BOHOJA                = "22";      // 보호자

//형사 서류 대분류코드
psp.C.ELPECDOCLCLCD_09 = "09";       // 형사서류

psp.C.SAGBN_HG_DO = "081";   //형사 상소심 사건유형 '도'

psp.C.PIHAEJA_WKSRECORDOPENSIN        = "449";   // 피해자 속기록등열람신청서, 피해자 재판기록열람신청서(형사)

//형사소송 송달처구분코드
psp.C.ACS                 = "AT";	 // 피고인
//psp.C.CHEONGGUIN          = "24";  //청구인 -> 사용
psp.C.PRTCTBOY            = "A8";  // 보호소년
psp.C.ACTOR               = "31";  // 행위자
psp.C.ATRNY               = "A6";  // 변호인
psp.C.ASSITN              = "A7";  // 보조인
//psp.C.JENGIN              = "25";  // 증인 -> 사용
psp.C.INJRD               = "AP";  // 피해자
psp.C.INJRDKID            = "AM";  // 피해아동
psp.C.INJRDATRNY          = "AR";  // 피해자변호사
psp.C.INJRDAGNT           = "BC";  // 피해자대리인
psp.C.INJRDKIDDAGNT       = "AN";  // 피해아동대리인
psp.C.INJRDKIDATRNYSASUN  = "AO";  // 피해아동변호사(사선)
psp.C.INJRDKIDATRNYAPGV   = "46";  // 피해아동변호사(국선)
psp.C.GRDN                = "A9";  // 보호자
psp.C.INDMDAGNT           = "A3";  // 배상신청인
psp.C.INDMAPLYDAGNT       = "BA";  // 배상신청대리인
//psp.C.IMSIHOOGYEONIN      = "9M";  // 임시후견인 -> 사용
//psp.C.GAMGSUNG            = "26";  //감정인 -> 사용
psp.C.ITPRTR              = "08";  // 통역인
psp.C.TRNSL               = "09";  // 번역인
//psp.C.JUNMUNSIM           = "9C";  // 전문심리위원 -> 사용
psp.C.DGNSEXPRT           = "AH";  // 진단전문가
psp.C.STMTHLPR            = "AK";  // 진술조력인
psp.C.RCLTNRCMDCMSNR      = "AS";  // 화해권고위원
psp.C.CNSGPRTCTCMSNR      = "AE";  // 위탁보호위원
psp.C.JENGININJRD         = "2#";  // 증인(피해자)

psp.C.GOJUNG = "230";// 고정
psp.C.GODAN = "077"; // 고단
psp.C.GOHAP = "075"; //  고합

//[26-PSP-0142]소장안내문구(소제기) 목록
psp.C.SO_GDNC_LIST = [
    psp.C.SO                      ,     //소장
    psp.C.BANSO                   ,     //반소장
    psp.C.JAESO                   ,     //재소
    psp.C.DOCCHAMSIN              ,     //독립당사자 참가 신청서
    psp.C.JOJUNGSIN               ,     //조정신청서
    psp.C.JUNGGANSO               ,     //소송(중간확인의 소)
    psp.C.SIMPANCHUNGGU           ,     //심판청구서
    psp.C.BANDAECHUNGGU           ,     //반대청구서
    psp.C.JUNJAESO                ,     //준재심소장
    psp.C.GONGDCHAMSIN            ,     //공동소송 참가신청서
    
    //문건이지만 소제기목록
    psp.C.CHAMGAINSIN             ,     //참가신청서
    psp.C.BOJOCHAMSIN             ,     //보조 참가신청서
    psp.C.SOSONGCHAMSIN           ,     //소송승계 참가신청서
    psp.C.HJCHUNGCHAMSIN          ,     //행정청 소송참가신청서
    psp.C.ETCUSRCHAMSIN                 //제3자의 소송참가신청서
];

/**
 * 서류의 [문서대분류, 문서중분류]에 따른 주메뉴정보
 * (참고) 서류의 분류정보를 참조하여 이동한 주메뉴 참조
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2024.06.20.   안종광        [NELS]최초 생성
 *  2024.11.20.   임병열        [CELS]형사서류 추가
 * ============= ============ ==========================
 */
psp["docmenu"] = {
	"01" : { //민사서류 : [ 01=민사본안, 02=민사신청, 04=지급명령(독촉) 신청, 03=민사전체서류 ]
		"mnm": "민사서류",
		"01" : { "mid": "PSPA13M01", "mnm": "민사본안" },
		"02" : { "mid": "PSPA13M02", "mnm": "민사신청" },
		"04" : { "mid": "PSPA13M03", "mnm": "지급명령(독촉) 신청" },
		"03" : { "mid": "PSPA13M04", "mnm": "민사전체서류" },
	},
	"02" : { // [ 05=가사소송·비송, 06=가사 조정, 07=가사 신청, 08=과태료/감치, 09=가족관계등록비송, 10=가사전체서류 ]
		"mnm": "가사서류",
		"05" : { "mid": "PSPA14M01", "mnm": "가사 조정·비송" },
		"06" : { "mid": "PSPA14M02", "mnm": "가사 조정" },
		"07" : { "mid": "PSPA14M03", "mnm": "가사 신청" },
		"08" : { "mid": "PSPA14M04", "mnm": "과태료/감치" },
		"09" : { "mid": "PSPA14M05", "mnm": "가족관계등록비송" },
		"10" : { "mid": "PSPA14M06", "mnm": "가사전체서류" },
	},
	"03" : { // [ 11=행정서류  ]
		"mnm": "행정서류",
		"11" : { "mid": "PSPA15M01", "mnm": "행정서류" },
	},
	"04" : { // [ 12=특허서류  ]
		"mnm": "특허서류",
		"12" : { "mid": "PSPA16M01", "mnm": "특허서류" },
	},
	"05" : { // [ 13=개인회생, 14=개인파산, 15=법인회생(간이회생 포함), 16=법인파산, 17=일반회생(간이회생 포함), 18=기타 사건 ]
		"mnm": "회생파산서류",
		"13" : { "mid": "PSPA17M01", "mnm": "개인회생" },
		"14" : { "mid": "PSPA17M02", "mnm": "개인파산" },
		"15" : { "mid": "PSPA17M03", "mnm": "법인회생(간이회생 포함)" },
		"16" : { "mid": "PSPA17M04", "mnm": "법인파산" },
		"17" : { "mid": "PSPA17M05", "mnm": "일반회생(간이회생 포함)" },
		"18" : { "mid": "PSPA17M06", "mnm": "기타 사건" },
	},
	"06" : { // [ 19=부동산 등 집행, 20=채권압류 등, 21=채권배당, 22=재산명시/감치, 23=재산조회/채무불이행자명부, 24=그 밖의 집행 ]
		"mnm": "회생파산서류",
		"19" : { "mid": "PSPA18M01", "mnm": "부동산 등 집행" },
		"20" : { "mid": "PSPA18M02", "mnm": "채권압류 등" },
		"21" : { "mid": "PSPA18M03", "mnm": "채권배당" },
		"22" : { "mid": "PSPA18M04", "mnm": "재산명시/감치" },
		"23" : { "mid": "PSPA18M05", "mnm": "재산조회/채무불이행자명부" },
		"24" : { "mid": "PSPA18M06", "mnm": "그 밖의 집행" },
	},
	"07" : { // [ 25=비송·과태료서류  ]
		"mnm": "비송·과태료서류",
		"25" : { "mid": "PSPA19M01", "mnm": "비송·과태료서류" },
	},
	"09" : { // 형사서류
		"mnm": "형사서류",
		"30" : { "mid": "PSPK00M01", "mnm": "형사공판" },
		"31" : { "mid": "PSPK00M02", "mnm": "형사신청" },
		"33" : { "mid": "PSPK00M03", "mnm": "형사약식" },
		"34" : { "mid": "PSPK00M04", "mnm": "영장/즉결" },
		"35" : { "mid": "PSPK00M04", "mnm": "영장/즉결" },
		"32" : { "mid": "PSPK00M05", "mnm": "형사보호" },
		"78" : { "mid": "PSPK00M01", "mnm": "열람신청" },
	},
	"99" : { // [ 91=회신서등제출  ]
		"mnm": "기타",
		"91" : { "mid": "PSPA2IM01", "mnm": "회신서등제출" },
		"92" : { "mid": "PSPA2GM01", "mnm": "제증명" },
		"90" : { "mnm": "법무사,원심사건기록열람신청서",
				"99" : { "mnm": "법무사,원심사건기록열람신청서",
						"1" : { "mid": "PSP2H1M01", "mnm": "법무사기록열람신청서" },
						"2" : { "mid": "PSP2F1M01", "mnm": "원심사건기록열람신청서" },
			},
		},
	},

	/**
	 * 전달된 파라미터의 [문서대분류(elpEcdocLclCd), 문서중분류(elpEcdocMclCd)]에 따른 주메뉴아이디를 구하여 반환
	 *
	 * @param	param	서류정보객체
	 * @return	이동할 주메뉴아이디
	 */
	getMid : function(param) {
		_debug("[docmenu#get.m] [param]", param);
		var mid = '';
		try {
			mid = psp.docmenu[param.elpEcdocLclCd][param.elpEcdocMclCd]['mid'];
			_debug("[docmenu#get.m] (info)", psp.docmenu[param.elpEcdocLclCd][param.elpEcdocMclCd]);
			if(undefined == mid){
				mid = psp.docmenu[param.elpEcdocLclCd][param.elpEcdocMclCd][param.ofdocClCd][param.elpEcdocLstSeq]['mid'];
				_debug("[docmenu#get.m] (info)", psp.docmenu[param.elpEcdocLclCd][param.elpEcdocMclCd][param.ofdocClCd][param.elpEcdocLstSeq]);
			}
		}
		catch(e) {
			_warn("[docmenu#get.m] message :", e.message);
		}
		return mid;
	}
};
//(endof psp.docmenu)

/**
 * 현재 세션 사용자 관련 데이터에 따른 유형판단 도구 함수들
 * (참조)  psp.js
 * ============= ============ ==========================
 *  Date          Author       Description
 * ============= ============ ==========================
 *  2023.11.16.   안종광        [NELS]최초 생성
 * ============= ============ ==========================
 */
psp.sesn = {

	// 현재 세션이 있고(이하 모든 함수에 적용), [소속사용자]이면 true를 반환. 그외 false
	isBlgtUser : function() {
		return scutilo.isNotEmpty(psp.session("corpBlgtNpplTypCd"));
	}
	,
	// [소속변호사]이면 true를 반환. 그외 false
	isBlgtLwyr : function() {
		return "01"==psp.session("corpBlgtNpplTypCd");
	}
	,
	// [소속변리사]이면 true를 반환. 그외 false
	isBlgtPtntr : function() {
		return "02"==psp.session("corpBlgtNpplTypCd");
	}
	,
	// [소속법무사]이면 true를 반환. 그외 false
	isBlgtCjs : function() {
		return "03"==psp.session("corpBlgtNpplTypCd");
	}
	,
	// [소속직원]이면 true를 반환. 그외 false
	// @param	excludeUprTyps	제외할 상위사용자유형코드 목록. 즉, 소속직원이더라고, 이 목록에 상위사용자유형코드가 포함되면 false를 반환
	isBlgtEmp : function(excludeUprTyps) {
		let b = "04"==psp.session("corpBlgtNpplTypCd"); //소속직원이면 true
		if ( null!=excludeUprTyps && Array.isArray(excludeUprTyps) && excludeUprTyps.length>0 ) {
			b &&= ! excludeUprTyps.includes( psp.session("uprUserTypCd") );
		}
		return b;
	}
	,
	// [법률상대리인]이면 true를 반환. 그외 false
	isBlgtLwAgnt : function() {
		return "06"==psp.session("corpBlgtNpplTypCd");
	}
	,
	// 일반사용자중 [법인, 단체]이면 true를 반환. 그외 false
	isGOrgs : function() { //법인, 단체 : 법인(21), 단체(비법인), 국가, ..., 행정정(25)
		return 21<=psp.session("elpUserTypCd") && psp.session("elpUserTypCd")<=25;
	}
	,
	// 일반사용자중 [법인]이면 true를 반환. 그외 false
	isGCorp : function() {
		return "21"==psp.session("elpUserTypCd");
	}
	,
	// 자격사용자중 [자격대리인]이면 true를 반환. 그외 false
	isQAgnts : function() { //자격대리인 : 변호사, 변리사, 법무법인, ..., 공익법무관, 37은 집행관사문소
		return 31<=psp.session("elpUserTypCd") && psp.session("elpUserTypCd")<=38 && 37 != psp.session("elpUserTypCd");
	}
	,
	// 자격사용자중 [법무법인, 특허법인]이면 true를 반환. 그외 false
	isQCorps : function() {
		return "33"==psp.session("elpUserTypCd") || "34"==psp.session("elpUserTypCd");
	}
	,
	// (회생파산 절차 관계인)이면 true를 반환. 그외 false
	isRbRltnr : function() { //회생파산 절차 관계인 : 파산관재인(51), 관리인(52), ..., 감사(55)
		return 51<=psp.session("elpUserTypCd") && psp.session("elpUserTypCd")<=55;
	}
	,
	// (가사행정 후견 절차 관계인)이면 true를 반환. 그외 false
	isHaRltnr : function() { //가사행정 후견 절차 관계인: 전문후견감독위원(59)
		return "59"==psp.session("elpUserTypCd");
	}
	,
	// (민사집행관련) 사용자이면 true를 반환. 그외 false
	isCxRltnr : function() { //민사집행관련: 집행관사무소(37), (노트) 관리인, 감수/보존인은 사용자유형이 11(개인)으로 처리됨
		return "59"==psp.session("elpUserTypCd");
	}
	,
	// (관리자)이면 true를 반환. 그외 false
	isMngr : function() { //관리자: 문의등대관리자(96), 고객의소리관리자(97), .., 최상위관리자(99)
		return 96<=psp.session("elpUserTypCd") && psp.session("elpUserTypCd")<=99;
	}
	,
};
//(endof psp.sesn)