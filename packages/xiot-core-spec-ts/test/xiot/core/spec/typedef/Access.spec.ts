import { expect } from 'chai'
import 'mocha'
import {
  Access,
  PropertyDefinitionCodec
} from '../../../../../src'

describe('Access', () => {
  it('creates and serializes argument and scene flags', () => {
    const access = Access.create(['read', 'write', 'notify', 'argument', 'scene'])
    expect(access.isReadable).to.equal(true)
    expect(access.isWritable).to.equal(true)
    expect(access.isNotifiable).to.equal(true)
    expect(access.isArgument).to.equal(true)
    expect(access.isScene).to.equal(true)
    expect(access.toList()).to.deep.equal(['read', 'write', 'notify', 'argument', 'scene'])
    expect(access.toString()).to.equal('R W N A S')
    expect(access.toZhCNList()).to.deep.equal(['可读', '可写', '可通知', '参数', '场景'])
    expect(access.toListOptions()).to.deep.equal([
      { key: 'read', value: '可读' },
      { key: 'write', value: '可写' },
      { key: 'notify', value: '可通知' },
      { key: 'argument', value: '参数' },
      { key: 'scene', value: '场景' }
    ])
  })

  it('creates and serializes timed-write flags', () => {
    const access = Access.create(['read', 'timed-write', 'notify', 'argument', 'scene'])
    expect(access.isReadable).to.equal(true)
    expect(access.isWritable).to.equal(true)
    expect(access.isTimedWrite).to.equal(true)
    expect(access.isNotifiable).to.equal(true)
    expect(access.isArgument).to.equal(true)
    expect(access.isScene).to.equal(true)
    expect(access.toList()).to.deep.equal(['read', 'timed-write', 'notify', 'argument', 'scene'])
    expect(access.toString()).to.equal('R T N A S')
    expect(access.toZhCNList()).to.deep.equal(['可读', '限时可写', '可通知', '参数', '场景'])
    expect(access.toListOptions()).to.deep.equal([
      { key: 'read', value: '可读' },
      { key: 'timed-write', value: '限时可写' },
      { key: 'notify', value: '可通知' },
      { key: 'argument', value: '参数' },
      { key: 'scene', value: '场景' }
    ])

    expect(() => Access.create(['write', 'timed-write'])).to.throw(/mutually exclusive/)

    const fromOf = Access.of(false, false, false, false, false, true)
    expect(fromOf.isWritable).to.equal(true)
    expect(fromOf.isTimedWrite).to.equal(true)
    expect(fromOf.toList()).to.deep.equal(['timed-write'])
  })

  it('round-trips timed-write property definitions', () => {
    const json = {
      type: 'urn:xiot-spec:property:timed-write:00000001',
      description: 'Timed Write Property',
      format: 'string',
      access: ['read', 'timed-write', 'notify']
    }
    const definition = PropertyDefinitionCodec.decode(json)
    expect(definition.access.isWritable).to.equal(true)
    expect(definition.access.isTimedWrite).to.equal(true)
    expect(definition.access.toList()).to.deep.equal(json.access)
    expect(PropertyDefinitionCodec.encode(definition)).to.deep.equal(json)

    const conflict = { ...json, access: ['write', 'timed-write'] }
    expect(() => PropertyDefinitionCodec.decode(conflict)).to.throw(/mutually exclusive/)
  })

  it('keeps backwards-compatible defaults in Access.of', () => {
    const access = Access.of(false, true, false)
    expect(access.toList()).to.deep.equal(['write'])
    expect(access.isArgument).to.equal(false)
    expect(access.isScene).to.equal(false)

    const extended = Access.of(false, false, false, true, true)
    expect(extended.toList()).to.deep.equal(['argument', 'scene'])
  })

  it('round-trips argument and scene property definitions', () => {
    for (const access of [['argument'], ['scene']]) {
      const json = {
        type: `urn:xiot-spec:property:${access[0]}:00000001`,
        description: `${access[0]} Property`,
        format: 'string',
        access
      }
      const definition = PropertyDefinitionCodec.decode(json)
      expect(definition.access.toList()).to.deep.equal(access)
      expect(PropertyDefinitionCodec.encode(definition)).to.deep.equal(json)
    }
  })
})
