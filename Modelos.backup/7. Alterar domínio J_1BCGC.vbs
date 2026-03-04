If Not IsObject(application) Then
   Set SapGuiAuto  = GetObject("SAPGUI")
   Set application = SapGuiAuto.GetScriptingEngine
End If
If Not IsObject(connection) Then
   Set connection = application.Children(0)
End If
If Not IsObject(session) Then
   Set session    = connection.Children(0)
End If
If IsObject(WScript) Then
   WScript.ConnectObject session,     "on"
   WScript.ConnectObject application, "on"
End If

request = InputBox("Enter the change request")

session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE11"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/radRSRD1-DOMA").setFocus
session.findById("wnd[0]/usr/radRSRD1-DOMA").select
session.findById("wnd[0]/usr/ctxtRSRD1-DOMA_VAL").text = "j_1bcgc"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/btnPUSHEDIT").press
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/btnPUSH1").press ' Janela de aviso de objeto modificável somente no idioma original
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpTAB1/ssubTS_SCREEN:SAPLSD11:1201/ctxtDD01D-DATATYPE").text = "char"
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpTAB1/ssubTS_SCREEN:SAPLSD11:1201/ctxtDD01D-DATATYPE").setFocus
session.findById("wnd[0]/usr/tabsTAB_STRIP/tabpTAB1/ssubTS_SCREEN:SAPLSD11:1201/ctxtDD01D-DATATYPE").caretPosition = 4
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[1]").sendVKey 0
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").caretPosition = 10
session.findById("wnd[1]").sendVKey 0
session.findById("wnd[0]/tbar[1]/btn[27]").press
session.findById("wnd[1]/usr/btnCONT").press  'Tela de ajuste de objetos que utilizam o domínio
session.findById("wnd[1]/usr/btnSPOP-OPTION2").presssession.findById("wnd[1]/usr/btnSPOP-OPTION2").press
