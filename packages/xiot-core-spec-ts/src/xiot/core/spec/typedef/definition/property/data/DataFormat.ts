import {DataValue} from "./DataValue";

export enum DataFormat {
  UNKNOWN = 'unknown',
  BOOL = 'bool',
  UINT8 = 'uint8',
  UINT16 = 'uint16',
  UINT32 = 'uint32',
  INT8 = 'int8',
  INT16 = 'int16',
  INT32 = 'int32',
  INT64 = 'int64',
  FLOAT = 'float',
  STRING = 'string',
  HEX = 'hex',
  TLV8 = 'tlv8',
  COMBINATION = 'combination',
  TIMESTAMP = 'timestamp',
  BITMAP8 = '8-bitmap',
  BITMAP16 = '16-bitmap',
  BITMAP32 = '32-bitmap',
  BITMASK8 = 'bitmask8',
  BITMASK16 = 'bitmask16',
  SCALED16 = 'scaled16',
  SCALED32 = 'scaled32',
}

export function requiresScale(format: DataFormat): boolean {
  return format === DataFormat.SCALED16 || format === DataFormat.SCALED32;
}

export function DataFormatCheck(format: DataFormat, value: DataValue<any>): boolean {
  return format == value.getFormat()
}

export function DataFormatToString(format: DataFormat): string {
  return format.toString();
}

export function DataFormatFromString(format: string): DataFormat {
  const keys: (keyof typeof DataFormat)[] = <(keyof typeof DataFormat)[]>Object.keys(DataFormat);

  for (const key of keys) {
    const s = DataFormatToString(DataFormat[key]);
    if (s === format) {
      return DataFormat[key];
    }
  }

  return DataFormat.UNKNOWN;
}

export function getFormatJSBase(format: string) {
  switch (format) {
    case 'bool':
      return 'boolean';

    case 'uint8':
    case 'uint16':
    case 'unit32':
    case 'int8':
    case 'int16':
    case 'int32':
    case 'int64':
    case 'timestamp':
    case '8-bitmap':
    case '16-bitmap':
    case '32-bitmap':
    case 'bitmask8':
    case 'bitmask16':
    case 'scaled16':
    case 'scaled32':
    case 'float':
      return 'number';

    case 'string':
    case 'hex':
    case 'tlv8':
      return 'string';

    case 'object':
      return 'object';

    default:
      return 'unknown';
  }
}

export function getValueRangeEnabled(format: DataFormat): boolean {
  switch (format) {
    case DataFormat.UINT8:
    case DataFormat.UINT16:
    case DataFormat.UINT32:
    case DataFormat.INT8:
    case DataFormat.INT16:
    case DataFormat.INT32:
    case DataFormat.INT64:
    case DataFormat.TIMESTAMP:
    case DataFormat.FLOAT:
    case DataFormat.SCALED16:
    case DataFormat.SCALED32:
    case DataFormat.HEX:
      return true;

    default:
      return false;
  }
}

export function getValueListEnabled(format: DataFormat): boolean {
  switch (format) {
    case DataFormat.UINT8:
    case DataFormat.UINT16:
    case DataFormat.UINT32:
    case DataFormat.INT8:
    case DataFormat.INT16:
    case DataFormat.INT32:
    case DataFormat.INT64:
    case DataFormat.TIMESTAMP:
    case DataFormat.BITMAP8:
    case DataFormat.BITMAP16:
    case DataFormat.BITMAP32:
    case DataFormat.BITMASK8:
    case DataFormat.BITMASK16:
    case DataFormat.SCALED16:
    case DataFormat.SCALED32:
    case DataFormat.HEX:
      return true;

    default:
      return false;
  }
}
