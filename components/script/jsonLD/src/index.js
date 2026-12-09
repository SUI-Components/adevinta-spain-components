import PropTypes from 'prop-types'

const HTML_SENSITIVE_CHARACTERS = /[<>&]/g
const ESCAPED_CHARACTERS = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026'
}

const serialize = json =>
  JSON.stringify(json).replace(HTML_SENSITIVE_CHARACTERS, character => ESCAPED_CHARACTERS[character])

function ScriptJsonLD({json}) {
  return <>{json && <script dangerouslySetInnerHTML={{__html: serialize(json)}} type="application/ld+json" />}</>
}

ScriptJsonLD.displayName = 'ScriptJsonLD'
ScriptJsonLD.propTypes = {
  json: PropTypes.object.isRequired
}

export default ScriptJsonLD
