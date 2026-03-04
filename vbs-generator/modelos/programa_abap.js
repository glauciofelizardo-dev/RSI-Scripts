window.MODELOS['programa_abap|criar'] = f => {
  const vbs = abapToVbs(f.source_code);
  return `${HDR}

request = InputBox("Enter the change request")
package = InputBox("Enter the package")

' ── Navegar ao SE38 e criar programa ──
session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "SE38"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/ctxtRS38M-PROGRAMM").text = "${esc(f.name)}"
session.findById("wnd[0]/usr/ctxtRS38M-PROGRAMM").caretPosition = ${cp(f.name)}
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/usr/btnNEW").press

' ── Preencher atributos do programa ──
session.findById("wnd[1]/usr/txtRS38M-REPTI").text = "${esc(f.title)}"
session.findById("wnd[1]/usr/cmbTRDIR-SUBC").setFocus
session.findById("wnd[1]/usr/cmbTRDIR-SUBC").key = "${esc(f.prog_type || '1')}"
session.findById("wnd[1]/tbar[0]/btn[0]").press

' ── Atribuir pacote e request ──
session.findById("wnd[2]/usr/ctxtKO007-L_DEVCLASS").text = package
session.findById("wnd[2]/tbar[0]/btn[0]").press
session.findById("wnd[2]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[2]/tbar[0]/btn[0]").press

' ── Inserir código fonte ──
session.findById("wnd[0]/usr/cntlEDITOR/shellcont/shell").deleteRange 1,1,7,1
session.findById("wnd[0]/usr/cntlEDITOR/shellcont/shell").insertText ${vbs},1,1

' ── Verificar sintaxe e ativar ──
session.findById("wnd[0]").sendVKey 11
session.findById("wnd[0]/tbar[1]/btn[27]").press
On Error Resume Next
Err.Clear
session.findById("wnd[1]/tbar[0]/btn[0]").press
If Err.Number <> 0 Then
    Err.Clear
End If
On Error GoTo 0
`;
};
