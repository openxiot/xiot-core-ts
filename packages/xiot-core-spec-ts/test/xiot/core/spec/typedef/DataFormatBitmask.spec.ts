import { expect } from 'chai'
import 'mocha'
import {
  DataFormat,
  DataFormatFromString,
  DataValueFactory,
  PropertyDefinitionCodec,
  ValueList,
  Vbitmask8,
  Vbitmask16
} from '../../../../../src'

describe('DataFormat.BITMASK', () => {
  it('round-trips the format strings', () => {
    expect(DataFormatFromString('bitmask8')).to.equal(DataFormat.BITMASK8)
    expect(DataFormatFromString('bitmask16')).to.equal(DataFormat.BITMASK16)
    expect(DataFormat.BITMASK8.toString()).to.equal('bitmask8')
    expect(DataFormat.BITMASK16.toString()).to.equal('bitmask16')
  })

  it('creates Vbitmask values', () => {
    const b8 = DataValueFactory.create(DataFormat.BITMASK8, 255)
    expect(b8).to.be.instanceOf(Vbitmask8)
    expect(b8.rawValue()).to.equal(255)
    expect(b8.getFormat()).to.equal(DataFormat.BITMASK8)

    const b16 = DataValueFactory.create(DataFormat.BITMASK16, 65535)
    expect(b16).to.be.instanceOf(Vbitmask16)
    expect(b16.rawValue()).to.equal(65535)
    expect(b16.getFormat()).to.equal(DataFormat.BITMASK16)

    expect(DataValueFactory.createDefaultValue(DataFormat.BITMASK8)).to.be.instanceOf(Vbitmask8)
    expect(DataValueFactory.createFromString(DataFormat.BITMASK16, '12').rawValue()).to.equal(12)
  })

  it('decodes and encodes bitmask property definitions', () => {
    const json = {
      type: 'urn:xiot-spec:property:fault-list:00000001',
      description: { 'en-US': 'Fault List', 'zh-CN': '故障列表' },
      format: 'bitmask8',
      access: ['read', 'notify'],
      'value-list': [
        { bit: 0, description: 'Temperature sensor fault' },
        { bit: 2, description: 'Fan fault' }
      ]
    }
    const definition = PropertyDefinitionCodec.decode(json)
    expect(definition.format).to.equal(DataFormat.BITMASK8)
    expect(PropertyDefinitionCodec.encode(definition)).to.deep.equal(json)

    const valueList = definition.valueList() as ValueList
    expect(valueList.validate(DataValueFactory.create(DataFormat.BITMASK8, 5))).to.equal(true)
    expect(valueList.validate(DataValueFactory.create(DataFormat.BITMASK8, 3))).to.equal(false)
  })
})
