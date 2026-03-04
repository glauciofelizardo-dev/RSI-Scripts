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
session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE11"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/radRSRD1-DDTYPE").setFocus
session.findById("wnd[0]/usr/radRSRD1-DDTYPE").select
session.findById("wnd[0]/usr/ctxtRSRD1-DDTYPE_VAL").text = "ZRSI_PARAM"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/btnPUSHEDIT").press
session.findById("wnd[0]/mbar/menu[2]/menu[2]").select
session.findById("wnd[1]/usr/ctxtRSETX-MASTERLANG").text = "PT"
session.findById("wnd[1]/usr/ctxtRSETX-TARG_LANGU").text = "EN"
session.findById("wnd[1]/usr/ctxtRSETX-TARG_LANGU").setFocus
session.findById("wnd[1]/usr/ctxtRSETX-TARG_LANGU").caretPosition = 2
session.findById("wnd[1]").sendVKey 0
session.findById("wnd[0]/usr/txt[0,4]").text = "Paramter"
session.findById("wnd[0]/usr/txt[0,4]").caretPosition = 8
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/txt[0,9]").text = "Parameter"
session.findById("wnd[0]/usr/txt[0,9]").setFocus
session.findById("wnd[0]/usr/txt[0,9]").caretPosition = 0
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/txt[0,14]").text = "Parameter"
session.findById("wnd[0]/usr/txt[0,14]").setFocus
session.findById("wnd[0]/usr/txt[0,14]").caretPosition = 9
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/txt[0,19]").text = "Parameter"
session.findById("wnd[0]/usr/txt[0,19]").setFocus
session.findById("wnd[0]/usr/txt[0,19]").caretPosition = 9
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/txt[0,24]").text = "Parameter"
session.findById("wnd[0]/usr/txt[0,24]").setFocus
session.findById("wnd[0]/usr/txt[0,24]").caretPosition = 9
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/tbar[0]/btn[11]").press
