import { DataValue } from '../DataValue';
import { DataFormat } from '../DataFormat';

export class Vbitmap16 implements DataValue<number> {
  private value = 0;

  static create(value: Object): Vbitmap16 {
    const type = typeof value;
    if (type === 'number') {
      const v = new Vbitmap16();
      v.value = <number>value;
      return v;
    }

    throw new Error(`invalid value: ${value} typeof(value): ${type}`);
  }

  static fromString(value: string): Vbitmap16 {
    const v = new Vbitmap16();
    v.value = Number.parseInt(value);
    return v;
  }

  equals(other: DataValue<number>): boolean {
    return this.value === other.rawValue();
  }

  lessEquals(max: DataValue<number>): boolean {
    if (!(max instanceof Vbitmap16)) {
      return false;
    }

    return this.value <= (<Vbitmap16>max).value;
  }

  validate(min: DataValue<number>, max: DataValue<number>, step?: DataValue<number>): boolean {
    return step ? this.validate3(min, max, step) : this.validate2(min, max);
  }

  private validate2(min: DataValue<number>, max: DataValue<number>): boolean {
    if (!(min instanceof Vbitmap16) || !(max instanceof Vbitmap16)) {
      return false;
    }

    if (this.value < (<Vbitmap16>min).value || this.value > (<Vbitmap16>max).value) {
      return false;
    }

    return true;
  }

  private validate3(min: DataValue<number>, max: DataValue<number>, step: DataValue<number> | null): boolean {
    if (!(min instanceof Vbitmap16) || !(max instanceof Vbitmap16) || !(step instanceof Vbitmap16)) {
      return false;
    }

    const minValue = (<Vbitmap16>min).value;
    const maxValue = (<Vbitmap16>max).value;
    const stepValue = (<Vbitmap16>step).value;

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
    return DataFormat.BITMAP16;
  }
}
