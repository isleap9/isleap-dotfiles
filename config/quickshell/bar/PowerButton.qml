import QtQuick
import qs
import qs.components

// Power menu button
Pill {
    id: root
    active: Globals.powerMenuOpen
    onClicked: Globals.powerMenuOpen = !Globals.powerMenuOpen
    BarText {
        icon: true
        text: "power_settings_new"
        color: root.active ? BarConfig.accentColor : root.iconColor
    }
}
