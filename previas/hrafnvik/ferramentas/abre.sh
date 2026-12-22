#!/bin/sh
# uso: abre.sh pedido.json
HV_Q="$1" exec "@HV@/hv.app/Contents/MacOS/Barathrum" 2>&1 | grep --line-buffered -v "GetUpdates\|Gtk\|CoreText\|IMKC\|TSM\|ViewBridge" 
