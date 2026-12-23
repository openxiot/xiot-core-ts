import { expect } from 'chai'
import 'mocha'
import {
  DataFormat,
  DataFormatFromString,
  DataValueFactory,
  PropertyDefinitionCodec,
  ValueList,
  Vbitmap8,
  Vbitmap16,
  Vbitmap32
} from '../../../../../src'

describe('DataFormat.BITMAP', () => {
  it('round-trips the format strings', () => {
    expect(DataFormatFromString('8-bitmap')).to.equal(DataFormat.BITMAP8)
    expect(DataFormatFromString('16-bitmap')).to.equal(DataFormat.BITMAP16)
    expect(DataFormatFromString('32-bitmap')).to.equal(DataFormat.BITMAP32)
    expect(DataFormat.BITMAP8.toString()).to.equal('8-bitmap')
    expect(DataFormat.BITMAP16.toString()).to.equal('16-bitmap')
    expect(DataFormat.BITMAP32.toString()).to.equal('32-bitmap')
  })

  it('creates Vbitmap values', () => {
    const b8 = DataValueFactory.create(DataFormat.BITMAP8, 255)
    expect(b8).to.be.instanceOf(Vbitmap8)
    expect(b8.rawValue()).to.equal(255)
    expect(b8.getFormat()).to.equal(DataFormat.BITMAP8)

    const b16 = DataValueFactory.create(DataFormat.BITMAP16, 65535)
    expect(b16).to.be.instanceOf(Vbitmap16)
    expect(b16.rawValue()).to.equal(65535)

    const b32 = DataValueFactory.create(DataFormat.BITMAP32, 4294967295)
    expect(b32).to.be.instanceOf(Vbitmap32)
    expect(b32.rawValue()).to.equal(4294967295)

    expect(DataValueFactory.createDefaultValue(DataFormat.BITMAP8)).to.be.instanceOf(Vbitmap8)
    expect(DataValueFactory.createFromString(DataFormat.BITMAP16, '12').rawValue()).to.equal(12)
  })

  it('decodes and encodes bitmap property definitions', () => {
    const json = {
      type: 'urn:xiot-spec:property:fault-list:00000001',
      description: 'Fault List',
      format: '8-bitmap',
      access: ['read', 'notify'],
      'value-list': [
        { bit: 0, description: 'Temperature sensor fault' },
        { bit: 2, description: 'Fan fault' }
      ]
    }
    const definition = PropertyDefinitionCodec.decode(json)
    expect(definition.format).to.equal(DataFormat.BITMAP8)
    expect(PropertyDefinitionCodec.encode(definition)).to.deep.equal(json)

    const valueList = definition.valueList() as ValueList
    expect(valueList.validate(DataValueFactory.create(DataFormat.BITMAP8, 5))).to.equal(true)
    expect(valueList.validate(DataValueFactory.create(DataFormat.BITMAP8, 3))).to.equal(false)
  })
})
