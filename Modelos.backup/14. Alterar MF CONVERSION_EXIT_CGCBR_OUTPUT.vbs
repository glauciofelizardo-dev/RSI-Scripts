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
session.findById("wnd[0]/tbar[0]/okcd").text = "SE37"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/ctxtRS38L-NAME").text = "CONVERSION_EXIT_CGCBR_output"
session.findById("wnd[0]/usr/btnBUT4").press
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/btnPUSH1").press

' Trata popup de modificação no idioma original
On Error Resume Next
Err.Clear
session.findById("wnd[1]/usr/btnPUSH1").press
If Err.Number <> 0 Then
Err.Clear
End if

' Verifica se precisa desativar o assistente de modificação
On Error Resume Next
Err.Clear
session.findById("wnd[0]/mbar/menu[1]/menu[10]/menu[7]").select
session.findById("wnd[1]/tbar[0]/btn[0]").press
If Err.Number <> 0 Then
Err.Clear
End If 

session.findById("wnd[0]/usr/tabsFUNC_TAB_STRIP/tabpSOURCE/ssubSCREEN_HEADER:SAPLEDITOR_START:8430/cntlEDITOR/shellcont/shell").deleteRange 1,1,40,13
session.findById("wnd[0]/usr/tabsFUNC_TAB_STRIP/tabpSOURCE/ssubSCREEN_HEADER:SAPLEDITOR_START:8430/cntlEDITOR/shellcont/shell").insertText "FUNCTION CONVERSION_EXIT_CGCBR_OUTPUT." + vbCr + "" + vbLf + "*""----------------------------------------------------------------------" + vbCr + "" + vbLf + "*""Local interface:" + vbCr + "" + vbLf + "*""       IMPORTING" + vbCr + "" + vbLf + "*""             INPUT" + vbCr + "" + vbLf + "*""       EXPORTING" + vbCr + "" + vbLf + "*""             OUTPUT" + vbCr + "" + vbLf + "**""----------------------------------------------------------------------" + vbCr + "" + vbLf + "" + vbCr + "" + vbLf + "*---> RSI - Brazil's Tax Reform - Alphanumeric CNPJ" + vbCr + "" + vbLf + "" + vbCr + "" + vbLf + "*  IF NOT INPUT IS INITIAL." + vbCr + "" + vbLf + "*    WRITE INPUT USING EDIT MASK 'RR__.___.___/____-__'" + vbCr + "" + vbLf + "*          TO OUTPUT." + vbCr + "" + vbLf + "**" + vbCr + "" + vbLf + "*    DO." + vbCr + "" + vbLf + "*      REPLACE ' ' WITH '0' INTO OUTPUT." + vbCr + "" + vbLf + "*      IF SY-SUBRC NE 0." + vbCr + "" + vbLf + "*        EXIT." + vbCr + "" + vbLf + "*      ENDIF." + vbCr + "" + vbLf + "*    ENDDO." + vbCr + "" + vbLf + "*  ENDIF." + vbCr + "" + vbLf + "" + vbCr + "" + vbLf + "**** RSI - New rule to edit mask considering Alphanumeric characters ***" + vbCr + "" + vbLf + "" + vbCr + "" + vbLf + "   IF INPUT CA '123456789'." + vbCr + "" + vbLf + "    WRITE INPUT USING EDIT MASK 'RR__.___.___/____-__'" + vbCr + "" + vbLf + "          TO OUTPUT." + vbCr + "" + vbLf + "*" + vbCr + "" + vbLf + "    DO 18 TIMES." + vbCr + "" + vbLf + "      REPLACE ' ' WITH '0' INTO OUTPUT." + vbCr + "" + vbLf + "      IF SY-SUBRC NE 0." + vbCr + "" + vbLf + "        EXIT." + vbCr + "" + vbLf + "      ENDIF." + vbCr + "" + vbLf + "    ENDDO." + vbCr + "" + vbLf + "  ENDIF." + vbCr + "" + vbLf + "" + vbCr + "" + vbLf + "*<--- RSI - Brazil's Tax Reform - Alphanumeric CNPJ" + vbCr + "" + vbLf + "" + vbCr + "" + vbLf + "ENDFUNCTION.",1,1
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").caretPosition = 10
session.findById("wnd[1]").sendVKey 0
session.findById("wnd[0]/tbar[1]/btn[27]").press

' Trata tela de ativação
On Error Resume Next
Err.Clear
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/btnPUSH1").press
If Err.Number <> 0 Then
Err.Clear
session.findById("wnd[1]/usr/btnPUSH1").press
End If

