import { expect } from 'chai'
import 'mocha'
import {
  DataFormat,
  DataValueFactory,
  PropertyDefinitionCodec,
  ValueList
} from '../../../../../src'

describe('DataFormat.BOOL value-list', () => {
  it('decodes, validates and encodes a bool property definition', () => {
    const json = {
      type: 'urn:xiot-spec:property:result:00000001',
      description: 'result',
      format: 'bool',
      access: ['read', 'notify'],
      'value-list': [
        { value: true, description: 'SUCCESS' },
        { value: false, description: 'FAILURE' }
      ]
    }
    const definition = PropertyDefinitionCodec.decode(json)
    expect(definition.format).to.equal(DataFormat.BOOL)
    expect(PropertyDefinitionCodec.encode(definition)).to.deep.equal(json)

    const valueList = definition.valueList() as ValueList
    expect(valueList.validate(DataValueFactory.create(DataFormat.BOOL, true))).to.equal(true)
    expect(valueList.validate(DataValueFactory.create(DataFormat.BOOL, false))).to.equal(true)
  })

  it('rejects a bool value that is not in the value-list', () => {
    const json = {
      type: 'urn:xiot-spec:property:enabled:00000001',
      description: 'Enabled',
      format: 'bool',
      access: ['read', 'notify'],
      'value-list': [
        { value: true, description: 'ON' }
      ]
    }
    const definition = PropertyDefinitionCodec.decode(json)
    const valueList = definition.valueList() as ValueList
    expect(valueList.validate(DataValueFactory.create(DataFormat.BOOL, true))).to.equal(true)
    expect(valueList.validate(DataValueFactory.create(DataFormat.BOOL, false))).to.equal(false)
  })
})
