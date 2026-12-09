/* eslint react/jsx-no-undef:0 */
import chai, {expect} from 'chai'
import chaiDOM from 'chai-dom'

import {render} from '@testing-library/react'

chai.use(chaiDOM)

const json = {
  '@context': 'http://schema.org',
  '@type': 'AutoDealer',
  name: 'Dealer name',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Avda. Maresme, 133',
    postalCode: '08302',
    addressLocality: 'Mataró'
  },
  image: 'https://a.ccdn.es/coches/store_images_profesionales/123456_13032018103554.jpg',
  telephone: ['123456789'],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '41.53194',
    longitude: '2.442895'
  }
}

const getScript = container => container.querySelector('script[type="application/ld+json"]')

describe('ScriptJsonLD', () => {
  it('Render', () => {
    render(<ScriptJsonLD json={json} />)
    expect(true).to.be.true
  })

  it('should render the json as parseable JSON-LD', () => {
    const {container} = render(<ScriptJsonLD json={json} />)

    expect(JSON.parse(getScript(container).innerHTML)).to.deep.equal(json)
  })

  it('should not let a value close the script tag', () => {
    const {container} = render(<ScriptJsonLD json={{...json, name: '</script><script>alert(1)</script>'}} />)

    expect(getScript(container).innerHTML).to.not.match(/<\/script/i)
  })

  it('should not let a value open an HTML comment', () => {
    const {container} = render(<ScriptJsonLD json={{...json, name: '<!-- Dealer name -->'}} />)

    expect(getScript(container).innerHTML).to.not.include('<!--')
  })

  it('should keep the original values after parsing escaped characters', () => {
    const name = 'Pisos <nuevos> & </script>'
    const {container} = render(<ScriptJsonLD json={{...json, name}} />)

    expect(JSON.parse(getScript(container).innerHTML).name).to.equal(name)
  })
})
