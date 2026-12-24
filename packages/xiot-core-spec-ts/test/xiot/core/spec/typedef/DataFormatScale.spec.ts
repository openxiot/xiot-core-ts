import { expect } from 'chai'
import 'mocha'
import {
  DataFormat,
  DataFormatFromString,
  DataValueFactory,
  PropertyDefinitionCodec,
  Vscaled16,
  Vscaled32
} from '../../../../../src'

describe('DataFormat.SCALE', () => {
  it('round-trips the format strings', () => {
    expect(DataFormatFromString('scaled16')).to.equal(DataFormat.SCALED16)
    expect(DataFormatFromString('scaled32')).to.equal(DataFormat.SCALED32)
    expect(DataFormat.SCALED16.toString()).to.equal('scaled16')
    expect(DataFormat.SCALED32.toString()).to.equal('scaled32')
  })

  it('creates Vscale values', () => {
    const s16 = DataValueFactory.create(DataFormat.SCALED16, 2000)
    expect(s16).to.be.instanceOf(Vscaled16)
    expect(s16.rawValue()).to.equal(2000)
    expect(s16.getFormat()).to.equal(DataFormat.SCALED16)

    const s32 = DataValueFactory.create(DataFormat.SCALED32, 5)
    expect(s32).to.be.instanceOf(Vscaled32)
    expect(s32.rawValue()).to.equal(5)
    expect(s32.getFormat()).to.equal(DataFormat.SCALED32)

    expect(DataValueFactory.createDefaultValue(DataFormat.SCALED16)).to.be.instanceOf(Vscaled16)
    expect(DataValueFactory.createFromString(DataFormat.SCALED32, '5').rawValue()).to.equal(5)
    expect(DataValueFactory.createFromString(DataFormat.SCALED16, '-550').rawValue()).to.equal(-550)

    const s16Negative = DataValueFactory.create(DataFormat.SCALED16, -550)
    expect(s16Negative.rawValue()).to.equal(-550)
    expect(s16Negative.rawValue() * 0.01).to.be.closeTo(-5.5, 0.000001)

    const s32Negative = DataValueFactory.create(DataFormat.SCALED32, -5)
    expect(s32Negative.rawValue()).to.equal(-5)
    expect(s32Negative.rawValue() * 1000).to.equal(-5000)
  })

  it('decodes and encodes scale property definitions', () => {
    const json = {
      type: 'urn:xiot-spec:property:temperature:00000002',
      description: { 'en-US': 'Temperature', 'zh-CN': '温度' },
      format: 'scaled16',
      access: ['read', 'notify'],
      scale: 0.01
    }
    const definition = PropertyDefinitionCodec.decode(json)
    expect(definition.format).to.equal(DataFormat.SCALED16)
    expect(definition.scale).to.equal(0.01)
    expect(PropertyDefinitionCodec.encode(definition)).to.deep.equal(json)

    const json32 = {
      type: 'urn:xiot-spec:property:temperature:00000003',
      description: { 'en-US': 'Temperature', 'zh-CN': '温度' },
      format: 'scaled32',
      access: ['read', 'notify'],
      scale: 1000
    }
    const definition32 = PropertyDefinitionCodec.decode(json32)
    expect(definition32.format).to.equal(DataFormat.SCALED32)
    expect(definition32.scale).to.equal(1000)
    expect(PropertyDefinitionCodec.encode(definition32)).to.deep.equal(json32)
  })

  it('requires scale for scaled16 and scaled32', () => {
    for (const format of ['scaled16', 'scaled32']) {
      const json = {
        type: 'urn:xiot-spec:property:temperature:00000004',
        description: { 'en-US': 'Temperature' },
        format,
        access: []
      }
      expect(() => PropertyDefinitionCodec.decode(json)).to.throw(/scale/)

      const jsonZeroScale = { ...json, scale: 0 }
      expect(() => PropertyDefinitionCodec.decode(jsonZeroScale)).to.throw(/scale/)
    }
  })
})
