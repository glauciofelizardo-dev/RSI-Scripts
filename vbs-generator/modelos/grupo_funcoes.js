window.MODELOS['grupo_funcoes|criar'] = f => {
  const nm  = esc(f.name);
  const nm1 = nm.length > 1 ? nm.slice(0, -1) : nm;
  return `${HDR}

request = InputBox("Enter the change request")
package = InputBox("Enter the package")

' ── Navegar ao SE80 e criar grupo de funções ──
session.findById("wnd[0]").maximize
session.findById("wnd[0]/tbar[0]/okcd").text = "se80"
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]").sendVKey 0
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","sapbu_cl= &sapse_cl=A1F1S1NAME:TYPE_SELECTION&sapin_cl= &A1F1S1=F&A1F1I2=CL_TREE_MODEL&A1F1S4=WA","sapevent:A1F1"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","","sapevent:SUGGEST?name=${nm}&type=F"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","","sapevent:SUGGEST?name=${nm1}&type=F"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","","sapevent:SUGGEST?name=${nm}&type=F"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[0]/shell/shellcont[1]/shell").sapEvent "Frame0","sapbu_cl= &sapse_cl= &sapin_cl=A1F1I2NAME:TYPE_NAMEsapENTER&A1F1S1=F&A1F1I2=${nm}&A1F1S4=WA","sapevent:A1F1"

' ── Preencher descrição e atribuir pacote/request ──
session.findById("wnd[1]/usr/btnBUTTON_1").press
session.findById("wnd[1]/usr/txtTLIBT-AREAT").text = "${esc(f.description)}"
session.findById("wnd[1]/usr/txtTLIBT-AREAT").setFocus
session.findById("wnd[1]/usr/txtTLIBT-AREAT").caretPosition = ${cp(f.description)}
session.findById("wnd[1]/tbar[0]/btn[0]").press
session.findById("wnd[2]/usr/ctxtKO007-L_DEVCLASS").text = package
session.findById("wnd[2]/tbar[0]/btn[0]").press
session.findById("wnd[2]/usr/ctxtKO008-TRKORR").text = request
session.findById("wnd[2]/tbar[0]/btn[0]").press

' ── Ativar ──
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[2]/shell").selectNode "          1"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[2]/shell").nodeContextMenu "          1"
session.findById("wnd[0]/shellcont/shell/shellcont[3]/shell/shellcont[2]/shell").selectContextMenuItem "WB_ACTIVATE"
session.findById("wnd[1]/tbar[0]/btn[0]").press`;
};
