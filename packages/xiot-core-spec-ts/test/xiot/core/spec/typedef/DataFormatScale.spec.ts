import { expect } from 'chai'
import 'mocha'
import {
  DataFormat,
  DataFormatFromString,
  DataValueFactory,
  PropertyDefinitionCodec,
  Vscale16,
  Vscale32
} from '../../../../../src'

describe('DataFormat.SCALE', () => {
  it('round-trips the format strings', () => {
    expect(DataFormatFromString('scale16')).to.equal(DataFormat.SCALE16)
    expect(DataFormatFromString('scale32')).to.equal(DataFormat.SCALE32)
    expect(DataFormat.SCALE16.toString()).to.equal('scale16')
    expect(DataFormat.SCALE32.toString()).to.equal('scale32')
  })

  it('creates Vscale values', () => {
    const s16 = DataValueFactory.create(DataFormat.SCALE16, 2000)
    expect(s16).to.be.instanceOf(Vscale16)
    expect(s16.rawValue()).to.equal(2000)
    expect(s16.getFormat()).to.equal(DataFormat.SCALE16)

    const s32 = DataValueFactory.create(DataFormat.SCALE32, 5)
    expect(s32).to.be.instanceOf(Vscale32)
    expect(s32.rawValue()).to.equal(5)
    expect(s32.getFormat()).to.equal(DataFormat.SCALE32)

    expect(DataValueFactory.createDefaultValue(DataFormat.SCALE16)).to.be.instanceOf(Vscale16)
    expect(DataValueFactory.createFromString(DataFormat.SCALE32, '5').rawValue()).to.equal(5)
  })

  it('decodes and encodes scale property definitions', () => {
    const json = {
      type: 'urn:xiot-spec:property:temperature:00000002',
      description: { 'en-US': 'Temperature', 'zh-CN': '温度' },
      format: 'scale16',
      access: ['read', 'notify'],
      scale: 0.01
    }
    const definition = PropertyDefinitionCodec.decode(json)
    expect(definition.format).to.equal(DataFormat.SCALE16)
    expect(definition.scale).to.equal(0.01)
    expect(PropertyDefinitionCodec.encode(definition)).to.deep.equal(json)

    const json32 = {
      type: 'urn:xiot-spec:property:temperature:00000003',
      description: { 'en-US': 'Temperature', 'zh-CN': '温度' },
      format: 'scale32',
      access: ['read', 'notify'],
      scale: 1000
    }
    const definition32 = PropertyDefinitionCodec.decode(json32)
    expect(definition32.format).to.equal(DataFormat.SCALE32)
    expect(definition32.scale).to.equal(1000)
    expect(PropertyDefinitionCodec.encode(definition32)).to.deep.equal(json32)
  })

  it('requires scale for scale16 and scale32', () => {
    for (const format of ['scale16', 'scale32']) {
      const json = {
        type: 'urn:xiot-spec:property:temperature:00000004',
        description: { 'en-US': 'Temperature' },
        format,
        access: []
      }
      expect(() => PropertyDefinitionCodec.decode(json)).to.throw(/scale/)
    }
  })
})
