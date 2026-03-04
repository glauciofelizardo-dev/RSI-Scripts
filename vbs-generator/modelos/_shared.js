// ─── VBS HEADER ────────────────────────────────────────────────────────────
const HDR = `If Not IsObject(application) Then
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
End If`;

// ─── HELPERS ───────────────────────────────────────────────────────────────
function esc(s) { return (s || '').replace(/"/g, '""'); }
function len(s) { return (s || '').length; }
function cp(s)  { return len(s); }

function abapToVbs(code) {
  if (!(code || '').trim()) return '""';
  const lines = (code || '').split('\n');
  const parts = lines.map(l => `"${esc(l)}"`);
  return parts.join(' & vbCrLf & _\n    ');
}

// ─── REGISTRO DE MODELOS ────────────────────────────────────────────────────
window.MODELOS = {};
