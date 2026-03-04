window.MODELOS['modulo_funcao|alterar_codigo'] = f => {
  const vbs = abapToVbs(f.source_code);
  return `${HDR}

request = InputBox("Enter the change request")

' ── Navegar ao SE37 e abrir função para edição ──
session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE37"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/ctxtRS38L-NAME").text = "${esc(f.name)}"
session.findById("wnd[0]/usr/btnBUT4").press
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/btnPUSH1").press

' ── Trata popup de modificação no idioma original ──
On Error Resume Next
Err.Clear
session.findById("wnd[1]/usr/btnPUSH1").press
If Err.Number <> 0 Then
   Err.Clear
End If

' ── Verifica se precisa desativar o assistente de modificação ──
On Error Resume Next
Err.Clear
session.findById("wnd[0]/mbar/menu[1]/menu[10]/menu[7]").select
session.findById("wnd[1]/tbar[0]/btn[0]").press
If Err.Number <> 0 Then
   Err.Clear
End If

' ── Inserir código fonte ──
session.findById("wnd[0]/usr/tabsFUNC_TAB_STRIP/tabpSOURCE/ssubSCREEN_HEADER:SAPLEDITOR_START:8430/cntlEDITOR/shellcont/shell").deleteRange 1,1,200,1
session.findById("wnd[0]/usr/tabsFUNC_TAB_STRIP/tabpSOURCE/ssubSCREEN_HEADER:SAPLEDITOR_START:8430/cntlEDITOR/shellcont/shell").insertText ${vbs},1,1

' ── Salvar e atribuir request ──
session.findById("wnd[0]/tbar[0]/btn[11]").press
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[1]/usr/ctxtKO008-TRKORR").caretPosition = 10
session.findById("wnd[1]").sendVKey 0
session.findById("wnd[0]/tbar[1]/btn[27]").press

' ── Trata tela de ativação ──
On Error Resume Next
Err.Clear
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[1]/usr/btnPUSH1").press
If Err.Number <> 0 Then
   Err.Clear
   session.findById("wnd[1]/usr/btnPUSH1").press
End If`;
};
