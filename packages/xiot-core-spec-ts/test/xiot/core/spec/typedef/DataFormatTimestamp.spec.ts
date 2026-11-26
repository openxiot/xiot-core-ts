import { expect } from 'chai'
import 'mocha'
import {
  DataFormat,
  DataFormatFromString,
  DataValueFactory,
  ValueRange,
  Vtimestamp
} from '../../../../../src';

describe('DataFormat.TIMESTAMP', () => {
  it('round-trips the format string', () => {
    expect(DataFormatFromString('timestamp')).to.equal(DataFormat.TIMESTAMP);
    expect(DataFormat.TIMESTAMP.toString()).to.equal('timestamp');
  })

  it('creates Vtimestamp values', () => {
    const value = DataValueFactory.create(DataFormat.TIMESTAMP, 1700000000000);
    expect(value).to.be.instanceOf(Vtimestamp);
    expect(value.rawValue()).to.equal(1700000000000);
    expect(value.getFormat()).to.equal(DataFormat.TIMESTAMP);

    const defaultValue = DataValueFactory.createDefaultValue(DataFormat.TIMESTAMP);
    expect(defaultValue).to.be.instanceOf(Vtimestamp);
    expect(defaultValue.rawValue()).to.equal(0);

    const fromString = DataValueFactory.createFromString(DataFormat.TIMESTAMP, '1700000000000');
    expect(fromString.rawValue()).to.equal(1700000000000);
  })

  it('validates value ranges', () => {
    const range = new ValueRange(DataFormat.TIMESTAMP, [0, 10, 2]);
    expect(range.validate(DataValueFactory.create(DataFormat.TIMESTAMP, 8))).to.equal(true);
    expect(range.validate(DataValueFactory.create(DataFormat.TIMESTAMP, 9))).to.equal(false);
  })
})
