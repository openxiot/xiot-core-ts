import {Spec} from '../../typedef/constant/Spec';
import {ValueList} from '../../typedef/definition/property/ValueList';
import {ValueDefinition} from '../../typedef/definition/property/ValueDefinition';
import {DescriptionCodec} from './DescriptionCodec';
import {DataFormat} from '../../typedef/definition/property/data/DataFormat';

export class ValueListCodec {
  static decode(format: DataFormat, array: any[]): ValueList {
    const list = new ValueList();

    if (array != null) {
      for (const v of array) {
        if ((v.hasOwnProperty(Spec.VALUE) || v.hasOwnProperty(Spec.BIT)) && v.hasOwnProperty(Spec.DESCRIPTION)) {
          const value = v.hasOwnProperty(Spec.VALUE) ? v[Spec.VALUE] : v[Spec.BIT];
          list.values.push(new ValueDefinition(format, value, DescriptionCodec.decode(v[Spec.DESCRIPTION])));
        }
      }
    }

    return list;
  }

  static encode(list: ValueList): any[] {
    const array: any[] = [];

    for (const v of list.values) {
      const o: any = {};
      const format = v.value.getFormat();
      if (format === DataFormat.BITMAP8 || format === DataFormat.BITMAP16 || format === DataFormat.BITMAP32 ||
          format === DataFormat.BITMASK8 || format === DataFormat.BITMASK16) {
        o[Spec.BIT] = v.value.rawValue();
      } else {
        o[Spec.VALUE] = v.value.rawValue();
      }
      o[Spec.DESCRIPTION] = DescriptionCodec.encode(v.description);
      array.push(o);
    }

    return array;
  }
}
