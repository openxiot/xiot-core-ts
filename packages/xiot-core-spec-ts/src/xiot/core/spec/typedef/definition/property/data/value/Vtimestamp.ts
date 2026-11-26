import { DataValue } from '../DataValue';
import { DataFormat } from '../DataFormat';

/**
 * 时间戳值：64 位毫秒数（epoch millis），JS 侧用 number 承载。
 */
export class Vtimestamp implements DataValue<number> {
  private value = 0;

  static create(value: Object): Vtimestamp {
    const type = typeof value;
    if (type === 'number') {
      const v = new Vtimestamp();
      v.value = <number>value;
      return v;
    }

    throw new Error(`invalid value: ${value} typeof(value): ${type}`);
  }

  static fromString(value: string): Vtimestamp {
    const v = new Vtimestamp();
    v.value = Number.parseInt(value);
    return v;
  }

  equals(other: DataValue<number>): boolean {
    return this.value === other.rawValue();
  }

  lessEquals(max: DataValue<number>): boolean {
    if (!(max instanceof Vtimestamp)) {
      return false;
    }

    return this.value <= (<Vtimestamp>max).value;
  }

  validate(min: DataValue<number>, max: DataValue<number>, step?: DataValue<number>): boolean {
    return step ? this.validate3(min, max, step) : this.validate2(min, max);
  }

  private validate2(min: DataValue<number>, max: DataValue<number>): boolean {
    if (!(min instanceof Vtimestamp) || !(max instanceof Vtimestamp)) {
      return false;
    }

    if (this.value < (<Vtimestamp>min).value || this.value > (<Vtimestamp>max).value) {
      return false;
    }

    return true;
  }

  private validate3(min: DataValue<number>, max: DataValue<number>, step: DataValue<number> | null): boolean {
    if (!(min instanceof Vtimestamp) || !(max instanceof Vtimestamp) || !(step instanceof Vtimestamp)) {
      return false;
    }

    const minValue = (<Vtimestamp>min).value;
    const maxValue = (<Vtimestamp>max).value;
    const stepValue = (<Vtimestamp>step).value;

    for (let v = minValue; v <= maxValue; v += stepValue) {
      if (v === this.value) {
        return true;
      }
    }

    return false;
  }

  rawValue(): number {
    return this.value;
  }

  getFormat(): DataFormat {
    return DataFormat.TIMESTAMP;
  }
}
