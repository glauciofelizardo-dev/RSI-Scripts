window.MODELOS['tabela|criar'] = (f, fields) => {
  let fieldLines = '';
  (fields || []).forEach((fld, i) => {
    if (fld.key)     fieldLines += `\nsession.findById("wnd[0]/usr/tabsTAB_STRIP/tabpDEF/ssubTS_SCREEN:SAPLSD41:2201/tblSAPLSD41TC0/chkDD03P-KEYFLAG[1,${i}]").selected = true`;
    if (fld.notnull) fieldLines += `\nsession.findById("wnd[0]/usr/tabsTAB_STRIP/tabpDEF/ssubTS_SCREEN:SAPLSD41:2201/tblSAPLSD41TC0/chkDD03P-NOTNULL[2,${i}]").selected = true`;
    fieldLines += `\nsession.findById("wnd[0]/usr/tabsTAB_STRIP/tabpDEF/ssubTS_SCREEN:SAPLSD41:2201/tblSAPLSD41TC0/txtDD03D-FIELDNAME[0,${i}]").text = "${esc(fld.name)}"`;
    fieldLines += `\nsession.findById("wnd[0]/usr/tabsTAB_STRIP/tabpDEF/ssubTS_SCREEN:SAPLSD41:2201/tblSAPLSD41TC0/ctxtDD03D-ROLLNAME[3,${i}]").text = "${esc(fld.rollname)}"`;
  });
  const focusIdx = fields && fields.length > 1 ? 1 : 0;
  return `${HDR}

request = InputBox("Enter the change request")
package = InputBox("Enter the package")

' ── Navegar ao SE11 e criar tabela ──
session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE11"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/radRSRD1-TBMA").setFocus
session.findById("wnd[0]/usr/radRSRD1-TBMA").select
session.findById("wnd[0]/usr/ctxtRSRD1-TBMA_VAL").text = "${esc(f.name)}"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/btnPUSHADD").press

' ── Preencher atributos da tabela ──
session.findById("wnd[0]/usr/txtDD02D-DDTEXT").text = "${esc(f.description)}"
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpMAIN/ssubTS_SCREEN:SAPLSD41:2202/ctxtDD02D-CONTFLAG").text = "${esc(f.delivery_class || 'A')}"
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpMAIN/ssubTS_SCREEN:SAPLSD41:2202/ctxtDD02D-CONTFLAG").setFocus
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpMAIN/ssubTS_SCREEN:SAPLSD41:2202/ctxtDD02D-CONTFLAG").caretPosition = 1
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpMAIN/ssubTS_SCREEN:SAPLSD41:2202/cmbDD02D-MAINFLAG").setFocus
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpMAIN/ssubTS_SCREEN:SAPLSD41:2202/cmbDD02D-MAINFLAG").key = "X"
session.findById("wnd[0]").sendVKey 0

' ── Preencher campos da tabela ──
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpDEF").select
${fieldLines}
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpDEF/ssubTS_SCREEN:SAPLSD41:2201/tblSAPLSD41TC0/ctxtDD03D-ROLLNAME[3,${focusIdx}]").setFocus
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpDEF/ssubTS_SCREEN:SAPLSD41:2201/tblSAPLSD41TC0/ctxtDD03D-ROLLNAME[3,${focusIdx}]").caretPosition = 10
session.findById("wnd[0]").sendVKey 0

' ── Salvar e atribuir pacote/request ──
session.findById("wnd[0]/tbar[1]/btn[45]").press
session.findById("wnd[1]/usr/btnSPOP-OPTION1").press
session.findById("wnd[1]/usr/ctxtKO007-L_DEVCLASS").text = package
session.findById("wnd[1]").sendVKey 0
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[1]").sendVKey 0

' ── Configurar armazenamento (Technical Settings) ──
On Error Resume Next

' Tenta o primeiro layout
Err.Clear
session.findById("wnd[0]/usr/tabsTABS/tabpGNRL/ssubTABS_SUBSC:SAPMSEDS1:0050/ctxtDD09V-TABART").text = "${esc(f.tabart || 'APPL0')}"
session.findById("wnd[0]/usr/tabsTABS/tabpGNRL/ssubTABS_SUBSC:SAPMSEDS1:0050/ctxtDD09V-TABKAT").text = "${esc(f.tabkat || '0')}"
session.findById("wnd[0]/usr/tabsTABS/tabpGNRL/ssubTABS_SUBSC:SAPMSEDS1:0050/ctxtDD09V-TABKAT").setFocus
session.findById("wnd[0]/usr/tabsTABS/tabpGNRL/ssubTABS_SUBSC:SAPMSEDS1:0050/ctxtDD09V-TABKAT").caretPosition = 1

' Se der erro, executa o segundo layout
If Err.Number <> 0 Then
    Err.Clear
    session.findById("wnd[0]/usr/ctxtDD09V-TABART").text = "${esc(f.tabart || 'APPL0')}"
    session.findById("wnd[0]/usr/ctxtDD09V-TABKAT").text = "${esc(f.tabkat || '0')}"
    session.findById("wnd[0]/usr/ctxtDD09V-TABKAT").setFocus
    session.findById("wnd[0]/usr/ctxtDD09V-TABKAT").caretPosition = 1
End If

On Error GoTo 0

' ── Ativar tabela ──
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[0]/tbar[0]/btn[3]").press

' ── Gerar visão de manutenção (VIM) ──
session.findById("wnd[0]/mbar/menu[4]/menu[7]").select
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/radDESED7-R_FINAL").select
session.findById("wnd[1]/usr/radDESED7-R_FINAL").setFocus
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[0]/tbar[1]/btn[27]").press

' ── Configurar visão de manutenção ──
session.findById("wnd[0]/mbar/menu[3]/menu[10]").select
session.findById("wnd[0]/usr/radVIMDYNFLDS-MTYPE1").select
session.findById("wnd[0]/usr/radVIMDYNFLDS-CORR_CON_S").select
session.findById("wnd[0]/usr/ctxtTDDAT-CCLASS").text = "${esc(f.vim_cclass || '&NC&')}"
session.findById("wnd[0]/usr/ctxtTVDIR-AREA").text = "${esc(f.vim_func_group)}"
session.findById("wnd[0]/usr/radVIMDYNFLDS-CORR_CON_S").setFocus
session.findById("wnd[0]/tbar[1]/btn[19]").press
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[0]/tbar[1]/btn[6]").press
session.findById("wnd[1]/tbar[0]/btn[0]").press`;
};
