import { DataValue } from './DataValue';
import { DataFormat } from './DataFormat';
import { Vbool } from './value/Vbool';
import { Vstring } from './value/Vstring';
import { Vfloat } from './value/Vfloat';
import { Vuint8 } from './value/Vuint8';
import { Vuint16 } from './value/Vuint16';
import { Vuint32 } from './value/Vuint32';
import { Vint8 } from './value/Vint8';
import { Vint16 } from './value/Vint16';
import { Vint32 } from './value/Vint32';
import { Vint64 } from './value/Vint64';
import { Vtimestamp } from './value/Vtimestamp';
import { Vbitmap8 } from './value/Vbitmap8';
import { Vbitmap16 } from './value/Vbitmap16';
import { Vbitmap32 } from './value/Vbitmap32';
import { Vbitmask8 } from './value/Vbitmask8';
import { Vbitmask16 } from './value/Vbitmask16';
import { Vscaled16 } from './value/Vscaled16';
import { Vscaled32 } from './value/Vscaled32';
import { Vhex } from './value/Vhex';
import { Vtlv8 } from './value/Vtlv8';
import { Vcombination } from './value/Vcombination';

export class DataValueFactory {
  static createDefaultValue(format: DataFormat): DataValue<any> {
    switch (format) {
      case DataFormat.BOOL:
        return new Vbool();

      case DataFormat.STRING:
        return new Vstring();

      case DataFormat.FLOAT:
        return new Vfloat();

      case DataFormat.UINT8:
        return new Vuint8();

      case DataFormat.UINT16:
        return new Vuint16();

      case DataFormat.UINT32:
        return new Vuint32();

      case DataFormat.INT8:
        return new Vint8();

      case DataFormat.INT16:
        return new Vint16();

      case DataFormat.INT32:
        return new Vint32();

      case DataFormat.INT64:
        return new Vint64();

      case DataFormat.TIMESTAMP:
        return new Vtimestamp();

      case DataFormat.BITMAP8:
        return new Vbitmap8();

      case DataFormat.BITMAP16:
        return new Vbitmap16();

      case DataFormat.BITMAP32:
        return new Vbitmap32();

      case DataFormat.BITMASK8:
        return new Vbitmask8();

      case DataFormat.BITMASK16:
        return new Vbitmask16();

      case DataFormat.SCALED16:
        return new Vscaled16();

      case DataFormat.SCALED32:
        return new Vscaled32();

      case DataFormat.HEX:
        return new Vhex();

      case DataFormat.TLV8:
        return new Vtlv8();

      case DataFormat.COMBINATION:
        return new Vcombination();

      default:
        throw new Error(`format invalid: ${format}`);
    }
  }

  static create(format: DataFormat, value: Object): DataValue<any> {
    switch (format) {
      case DataFormat.BOOL:
        return Vbool.create(value);

      case DataFormat.STRING:
        return Vstring.create(value);

      case DataFormat.FLOAT:
        return Vfloat.create(value);

      case DataFormat.UINT8:
        return Vuint8.create(value);

      case DataFormat.UINT16:
        return Vuint16.create(value);

      case DataFormat.UINT32:
        return Vuint32.create(value);

      case DataFormat.INT8:
        return Vint8.create(value);

      case DataFormat.INT16:
        return Vint16.create(value);

      case DataFormat.INT32:
        return Vint32.create(value);

      case DataFormat.INT64:
        return Vint64.create(value);

      case DataFormat.TIMESTAMP:
        return Vtimestamp.create(value);

      case DataFormat.BITMAP8:
        return Vbitmap8.create(value);

      case DataFormat.BITMAP16:
        return Vbitmap16.create(value);

      case DataFormat.BITMAP32:
        return Vbitmap32.create(value);

      case DataFormat.BITMASK8:
        return Vbitmask8.create(value);

      case DataFormat.BITMASK16:
        return Vbitmask16.create(value);

      case DataFormat.SCALED16:
        return Vscaled16.create(value);

      case DataFormat.SCALED32:
        return Vscaled32.create(value);

      case DataFormat.HEX:
        return Vhex.create(value);

      case DataFormat.TLV8:
        return Vtlv8.create(value);

      case DataFormat.COMBINATION:
        return Vcombination.create(value);

      default:
        throw new Error(`format invalid: ${format}`);
    }
  }

  static createFromString(format: DataFormat, value: string): DataValue<any> {
    switch (format) {
      case DataFormat.BOOL:
        return Vbool.fromString(value);

      case DataFormat.STRING:
        return Vstring.create(value);

      case DataFormat.FLOAT:
        return Vfloat.fromString(value);

      case DataFormat.UINT8:
        return Vuint8.fromString(value);

      case DataFormat.UINT16:
        return Vuint16.fromString(value);

      case DataFormat.UINT32:
        return Vuint32.fromString(value);

      case DataFormat.INT8:
        return Vint8.fromString(value);

      case DataFormat.INT16:
        return Vint16.fromString(value);

      case DataFormat.INT32:
        return Vint32.fromString(value);

      case DataFormat.INT64:
        return Vint64.fromString(value);

      case DataFormat.TIMESTAMP:
        return Vtimestamp.fromString(value);

      case DataFormat.BITMAP8:
        return Vbitmap8.fromString(value);

      case DataFormat.BITMAP16:
        return Vbitmap16.fromString(value);

      case DataFormat.BITMAP32:
        return Vbitmap32.fromString(value);

      case DataFormat.BITMASK8:
        return Vbitmask8.fromString(value);

      case DataFormat.BITMASK16:
        return Vbitmask16.fromString(value);

      case DataFormat.SCALED16:
        return Vscaled16.fromString(value);

      case DataFormat.SCALED32:
        return Vscaled32.fromString(value);

      case DataFormat.HEX:
        return Vhex.fromString(value);

      case DataFormat.TLV8:
        return Vtlv8.fromString(value);

      case DataFormat.COMBINATION:
      default:
        throw new Error(`format invalid: ${format}`);
    }
  }
}
