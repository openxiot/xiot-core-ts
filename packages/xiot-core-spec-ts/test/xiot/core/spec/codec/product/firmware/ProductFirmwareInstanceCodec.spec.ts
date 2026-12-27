import { expect } from 'chai'
import 'mocha'
import { ProductFirmwareInstanceCodec } from "../../../../../../../src";

describe('ProductFirmwareInstanceCodec', () => {
  it('preserves simple.sha256', () => {
    const raw = {
      lifecycle: 'released',
      version: { name: '1.0.0', code: 10 },
      minUpgradeVersionCode: 6,
      type: 'simple',
      simple: {
        url: 'https://smart-h.bin',
        size: 1220352,
        memo: '正式版本v1.0.0',
        md5: '55b5a6620a84ac1146b96ee421cc1ef5',
        sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      },
      creator: { id: 'xxx', name: 'xxx', timestamp: 0 },
      updater: { id: 'xxx', name: 'xxx', timestamp: 0 },
    };

    const instance = ProductFirmwareInstanceCodec.decode(raw);
    expect(instance.simple?.sha256).to.equal(raw.simple.sha256);
    expect(ProductFirmwareInstanceCodec.encode(instance)).to.deep.equal(raw);
  });

  it('omits simple.sha256 when absent', () => {
    const raw = {
      lifecycle: 'development',
      version: { name: '0.1.0', code: 1 },
      minUpgradeVersionCode: 1,
      type: 'simple',
      simple: {
        url: 'https://smart-h.bin',
        size: 1220352,
        memo: 'legacy',
        md5: '55b5a6620a84ac1146b96ee421cc1ef5',
      },
      creator: { id: 'xxx', name: 'xxx', timestamp: 0 },
      updater: { id: 'xxx', name: 'xxx', timestamp: 0 },
    };

    const encoded = ProductFirmwareInstanceCodec.encode(ProductFirmwareInstanceCodec.decode(raw));
    expect(encoded.simple).to.not.have.property('sha256');
    expect(encoded).to.deep.equal(raw);
  });
});
