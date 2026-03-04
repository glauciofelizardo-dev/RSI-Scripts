window.MODELOS['elemento_dados|criar'] = f => `${HDR}

request = InputBox("Enter the change request")
package = InputBox("Enter the package")

' ── Navegar ao SE11 e criar elemento de dados ──
session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE11"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/radRSRD1-DDTYPE").setFocus
session.findById("wnd[0]/usr/radRSRD1-DDTYPE").select
session.findById("wnd[0]/usr/ctxtRSRD1-DDTYPE_VAL").text = "${esc(f.name)}"
session.findById("wnd[0]/usr/btnPUSHADD").press
session.findById("wnd[1]/tbar[0]/btn[0]").press

' ── Preencher campos (PT) ──
session.findById("wnd[0]/usr/txtDD04D-DDTEXT").text = "${esc(f.description)}"
session.findById("wnd[0]/usr/tabsTS/tabpTYPE/ssubSUB_DATA:SAPLSD51:1002/ctxtDD04D-DOMNAME").text = "${esc(f.domain)}"
session.findById("wnd[0]/usr/tabsTS/tabpTYPE/ssubSUB_DATA:SAPLSD51:1002/ctxtDD04D-DOMNAME").setFocus
session.findById("wnd[0]/usr/tabsTS/tabpTYPE/ssubSUB_DATA:SAPLSD51:1002/ctxtDD04D-DOMNAME").caretPosition = ${cp(f.domain)}
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/tabsTS/tabpTEXT").select
session.findById("wnd[0]/usr/tabsTS/tabpTEXT/ssubSUB_DATA:SAPLSD51:1003/txtDD04D-SCRTEXT_S").text = "${esc(f.scrtext_s)}"
session.findById("wnd[0]/usr/tabsTS/tabpTEXT/ssubSUB_DATA:SAPLSD51:1003/txtDD04D-SCRTEXT_M").text = "${esc(f.scrtext_m)}"
session.findById("wnd[0]/usr/tabsTS/tabpTEXT/ssubSUB_DATA:SAPLSD51:1003/txtDD04D-SCRTEXT_L").text = "${esc(f.scrtext_l)}"
session.findById("wnd[0]/usr/tabsTS/tabpTEXT/ssubSUB_DATA:SAPLSD51:1003/txtDD04D-REPTEXT").text = "${esc(f.reptext)}"
session.findById("wnd[0]/usr/tabsTS/tabpTEXT/ssubSUB_DATA:SAPLSD51:1003/txtDD04D-REPTEXT").setFocus
session.findById("wnd[0]/usr/tabsTS/tabpTEXT/ssubSUB_DATA:SAPLSD51:1003/txtDD04D-REPTEXT").caretPosition = ${cp(f.reptext)}
session.findById("wnd[0]").sendVKey 0

' ── Salvar e atribuir pacote/request ──
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[1]/usr/ctxtKO007-L_DEVCLASS").text = package
session.findById("wnd[1]").sendVKey 0
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[1]").sendVKey 0

' ── Ativar ──
session.findById("wnd[0]/tbar[1]/btn[27]").press

On Error Resume Next
Err.Clear
session.findById("wnd[1]/tbar[0]/btn[0]").press
If Err.Number <> 0 Then
    Err.Clear
End If
On Error GoTo 0

' ── Abrir para tradução ──
session.findById("wnd[0]/tbar[0]/btn[3]").press
session.findById("wnd[0]/usr/btnPUSHEDIT").press
session.findById("wnd[0]/mbar/menu[2]/menu[2]").select
session.findById("wnd[1]/usr/ctxtRSETX-MASTERLANG").text = "${esc(f.master_lang || 'PT')}"
session.findById("wnd[1]/usr/ctxtRSETX-TARG_LANGU").text = "${esc(f.target_lang || 'EN')}"
session.findById("wnd[1]/tbar[0]/btn[0]").press

' ── Preencher tradução (EN) ──
session.findById("wnd[0]/usr/txt[0,4]").text = "${esc(f.trans_scrtext_m)}"
session.findById("wnd[0]/usr/txt[0,9]").text = "${esc(f.trans_scrtext_m)}"
session.findById("wnd[0]/usr/txt[0,14]").text = "${esc(f.trans_scrtext_l)}"
session.findById("wnd[0]/usr/txt[0,19]").text = "${esc(f.trans_reptext)}"
session.findById("wnd[0]/usr/txt[0,24]").text = "${esc(f.trans_scrtext_s)}"
session.findById("wnd[0]/usr/txt[0,24]").setFocus
session.findById("wnd[0]/usr/txt[0,24]").caretPosition = ${cp(f.trans_scrtext_s)}
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/txt[0,19]").setFocus
session.findById("wnd[0]/usr/txt[0,19]").caretPosition = ${cp(f.trans_reptext)}
session.findById("wnd[0]").sendVKey 0

' ── Gerar labels e salvar ──
session.findById("wnd[0]/mbar/menu[3]/menu[3]").select
session.findById("wnd[1]/usr/btnDYNP_300-B1").press
session.findById("wnd[0]/tbar[0]/btn[11]").press`;

window.MODELOS['elemento_dados|alterar'] = f => `${HDR}

request = InputBox("Enter the change request")

' ── Navegar ao SE11 e abrir elemento para edição ──
session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE11"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/radRSRD1-DDTYPE").setFocus
session.findById("wnd[0]/usr/radRSRD1-DDTYPE").select
session.findById("wnd[0]/usr/ctxtRSRD1-DDTYPE_VAL").text = "${esc(f.name)}"
session.findById("wnd[0]/usr/btnPUSHEDIT").press
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/btnPUSH1").press
session.findById("wnd[0]/mbar/menu[1]/menu[0]/menu[7]").select
session.findById("wnd[1]/tbar[0]/btn[0]").press

' ── Alterar domínio ──
session.findById("wnd[0]/usr/tabsTS/tabpTYPE/ssubSUB_DATA:SAPLSD51:1002/ctxtDD04D-DOMNAME").text = "${esc(f.domain)}"
session.findById("wnd[0]/usr/tabsTS/tabpTYPE/ssubSUB_DATA:SAPLSD51:1002/ctxtDD04D-DOMNAME").caretPosition = ${cp(f.domain)}
session.findById("wnd[0]").sendVKey 0

' ── Salvar e ativar ──
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[0]/tbar[1]/btn[27]").press
session.findById("wnd[1]/usr/btnSPOP-OPTION2").press`;
