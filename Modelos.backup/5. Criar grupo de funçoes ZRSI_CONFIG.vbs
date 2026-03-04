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
session.findById("wnd[0]/tbar[0]/okcd").text = "se80"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","sapbu_cl= &sapse_cl=A1F1S1NAME:TYPE_SELECTION&sapin_cl= &A1F1S1=F&A1F1I2=CL_TREE_MODEL&A1F1S4=WA","sapevent:A1F1"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","","sapevent:SUGGEST?name=ZRSI_CONFIG&type=F"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","","sapevent:SUGGEST?name=ZRSI_CO&type=F"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","","sapevent:SUGGEST?name=ZRSI_CONFIG&type=F"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","sapbu_cl= &sapse_cl= &sapin_cl=A1F1I2NAME:TYPE_NAMEsapENTER&A1F1S1=F&A1F1I2=ZRSI_CONFIG&A1F1S4=WA","sapevent:A1F1"
session.findById("wnd[1]/usr/btnBUTTON_1").press
session.findById("wnd[1]/usr/txtTLIBT-AREAT").text = "ZRSI Configuration"
session.findById("wnd[1]/usr/txtTLIBT-AREAT").setFocus
session.findById("wnd[1]/usr/txtTLIBT-AREAT").caretPosition = 18
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[2]/usr/ctxtKO007-L_DEVCLASS").text = package
session.findById("wnd[2]/tbar[0]/btn[0]").press
session.findById("wnd[2]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[2]/tbar[0]/btn[0]").press
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[2]/shell").selectNode "          1"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[2]/shell").nodeContextMenu "          1"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[2]/shell").selectContextMenuItem "WB_ACTIVATE"
session.findById("wnd[1]/tbar[0]/btn[0]").press
