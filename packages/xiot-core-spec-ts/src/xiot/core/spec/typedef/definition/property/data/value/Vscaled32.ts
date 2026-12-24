import { DataValue } from '../DataValue';
import { DataFormat } from '../DataFormat';

export class Vscaled32 implements DataValue<number> {
  private value = 0;

  static create(value: Object): Vscaled32 {
    const type = typeof value;
    if (type === 'number') {
      const v = new Vscaled32();
      v.value = <number>value;
      return v;
    }

    throw new Error(`invalid value: ${value} typeof(value): ${type}`);
  }

  static fromString(value: string): Vscaled32 {
    const v = new Vscaled32();
    v.value = Number.parseInt(value);
    return v;
  }

  equals(other: DataValue<number>): boolean {
    return this.value === other.rawValue();
  }

  lessEquals(max: DataValue<number>): boolean {
    if (!(max instanceof Vscaled32)) {
      return false;
    }

    return this.value <= (<Vscaled32>max).value;
  }

  validate(min: DataValue<number>, max: DataValue<number>, step?: DataValue<number>): boolean {
    return step ? this.validate3(min, max, step) : this.validate2(min, max);
  }

  validate2(min: DataValue<number>, max: DataValue<number>): boolean {
    if (!(min instanceof Vscaled32) || !(max instanceof Vscaled32)) {
      return false;
    }

    if (this.value < (<Vscaled32>min).value || this.value > (<Vscaled32>max).value) {
      return false;
    }

    return true;
  }

  validate3(min: DataValue<number>, max: DataValue<number>, step: DataValue<number> | null): boolean {
    if (!(min instanceof Vscaled32) || !(max instanceof Vscaled32) || !(step instanceof Vscaled32)) {
      return false;
    }

    const minValue = (<Vscaled32>min).value;
    const maxValue = (<Vscaled32>max).value;
    const stepValue = (<Vscaled32>step).value;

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
    return DataFormat.SCALED32;
  }
}
