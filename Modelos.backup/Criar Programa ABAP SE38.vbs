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
package = InputBox("Enter the package")

session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE38"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/ctxtRS38M-PROGRAMM").text = "ZTESTE0000001"
session.findById("wnd[0]/usr/ctxtRS38M-PROGRAMM").caretPosition = 13
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/btnNEW").press
session.findById("wnd[1]/usr/txtRS38M-REPTI").text = "Titulo"
session.findById("wnd[1]/usr/cmbTRDIR-SUBC").setFocus
session.findById("wnd[1]/usr/cmbTRDIR-SUBC").key = "1"
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[2]/usr/ctxtKO007-L_DEVCLASS").text = package
session.findById("wnd[2]/tbar[0]/btn[0]").press
session.findById("wnd[2]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[2]/tbar[0]/btn[0]").press
session.findById("wnd[0]/usr/cntlEDITOR/shellcont/shell").deleteRange 1,1,7,1
session.findById("wnd[0]/usr/cntlEDITOR/shellcont/shell").insertText "report ZTESTE0000001." + vbCr + "" + vbLf + "" + vbCr + "" + vbLf + "data: vg_var type i value 1." + vbCr + "" + vbLf + "" + vbCr + "" + vbLf + "",1,1
session.findById("wnd[0]").sendVKey 11
session.findById("wnd[0]/tbar[1]/btn[27]").press
session.findById("wnd[1]/tbar[0]/btn[0]").press
