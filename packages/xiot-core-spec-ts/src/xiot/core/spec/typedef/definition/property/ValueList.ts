import { ConstraintValue } from './ConstraintValue';
import { ValueDefinition } from './ValueDefinition';
import { DataValue } from './data/DataValue';
import { DataFormat } from './data/DataFormat';

export class ValueList implements ConstraintValue {
  public values: ValueDefinition[] = [];

  validate(value: DataValue<any>): boolean {
    if (this.isBitmap(value)) {
      const raw = Number(value.rawValue()) >>> 0;
      let defined = 0;
      for (const v of this.values) {
        const bit = Number(v.value.rawValue());
        if (Number.isInteger(bit) && bit >= 0 && bit < 32) {
          defined = (defined | (1 << bit)) >>> 0;
        }
      }
      return (raw & ((~defined) >>> 0)) === 0;
    }

    for (const v of this.values) {
      if (v.value.equals(value)) {
        return true;
      }
    }

    return false;
  }

  private isBitmap(value: DataValue<any>): boolean {
    const format = value.getFormat();
    return format === DataFormat.BITMAP8 || format === DataFormat.BITMAP16 || format === DataFormat.BITMAP32 ||
      format === DataFormat.BITMASK8 || format === DataFormat.BITMASK16;
  }

  public toString(): string {
    const v = this.values.map(x => x.value.rawValue());
    return v.join(",");
  }
}
