window.MODELOS['dominio|alterar'] = f => `${HDR}

request = InputBox("Enter the change request")

' ── Navegar ao SE11 e abrir domínio para edição ──
session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE11"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/radRSRD1-DOMA").setFocus
session.findById("wnd[0]/usr/radRSRD1-DOMA").select
session.findById("wnd[0]/usr/ctxtRSRD1-DOMA_VAL").text = "${esc(f.name)}"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/btnPUSHEDIT").press
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/btnPUSH1").press

' ── Alterar tipo de dado ──
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpTAB1/ssubTS_SCREEN:SAPLSD11:1201/ctxtDD01D-DATATYPE").text = "${esc(f.datatype)}"
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpTAB1/ssubTS_SCREEN:SAPLSD11:1201/ctxtDD01D-DATATYPE").setFocus
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpTAB1/ssubTS_SCREEN:SAPLSD11:1201/ctxtDD01D-DATATYPE").caretPosition = ${cp(f.datatype)}
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[1]").sendVKey 0

' ── Salvar e ativar ──
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").caretPosition = 10
session.findById("wnd[1]").sendVKey 0
session.findById("wnd[0]/tbar[1]/btn[27]").press
session.findById("wnd[1]/usr/btnCONT").press
session.findById("wnd[1]/usr/btnSPOP-OPTION2").press`;
