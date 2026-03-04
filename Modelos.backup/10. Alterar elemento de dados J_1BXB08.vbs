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
session.findById("wnd[0]/tbar[0]/okcd").text = "se11"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/radRSRD1-DDTYPE").setFocus
session.findById("wnd[0]/usr/radRSRD1-DDTYPE").select
session.findById("wnd[0]/usr/ctxtRSRD1-DDTYPE_VAL").text = "J_1BXB08"
session.findById("wnd[0]/usr/btnPUSHEDIT").press
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/btnPUSH1").press
session.findById("wnd[0]/mbar/menu[1]/menu[0]/menu[7]").select
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[0]/usr/tabsTS/tabpTYPE/ssubSUB_DATA:SAPLSD51:1002/ctxtDD04D-DOMNAME").text = "CHAR14"
session.findById("wnd[0]/usr/tabsTS/tabpTYPE/ssubSUB_DATA:SAPLSD51:1002/ctxtDD04D-DOMNAME").caretPosition = 6
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").caretPosition = 10
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[0]/tbar[1]/btn[27]").press
session.findById("wnd[1]/usr/btnSPOP-OPTION2").press
