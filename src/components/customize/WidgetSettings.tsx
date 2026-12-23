import { useApp } from '../../app/context'
import { WIDGET_INFO } from '../../home/catalog'
import { moveWidget, toggleWidget, type WidgetSetting } from '../../storage/preferences'
import { Icon } from '../ui/Icon'

function Row({ setting, index, total }: { readonly setting: WidgetSetting; readonly index: number; readonly total: number }) {
  const { updatePrefs } = useApp()
  const info = WIDGET_INFO[setting.id]
  return (
    <li className={setting.enabled ? 'setting-row' : 'setting-row is-off'}>
      <button
        type="button"
        role="switch"
        aria-checked={setting.enabled}
        className="switch-row"
        onClick={() => updatePrefs((prefs) => toggleWidget(prefs, setting.id))}
      >
        <span className="switch" aria-hidden="true" />
        <span className="setting-text">
          <strong>{info.label}</strong>
          <small>{info.description}</small>
        </span>
      </button>
      {setting.enabled && (
        <span className="order-buttons">
          <button type="button" className="icon-button small" aria-label={`Subir ${info.label}`} disabled={index === 0} onClick={() => updatePrefs((prefs) => moveWidget(prefs, setting.id, -1))}>
            <Icon name="cima" />
          </button>
          <button type="button" className="icon-button small" aria-label={`Descer ${info.label}`} disabled={index === total - 1} onClick={() => updatePrefs((prefs) => moveWidget(prefs, setting.id, 1))}>
            <Icon name="baixo" />
          </button>
        </span>
      )}
    </li>
  )
}

export function WidgetSettings() {
  const { prefs } = useApp()
  return (
    <ul className="settings-list">
      {prefs.widgets.map((setting, index) => (
        <Row key={setting.id} setting={setting} index={index} total={prefs.widgets.length} />
      ))}
    </ul>
  )
}
