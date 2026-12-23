export class Access {

  public isReadable = false;
  public isWritable = false;
  public isNotifiable = false;
  public isArgument = false;
  public isScene = false;

  static of(
    readable: boolean,
    writable: boolean,
    notifiable: boolean,
    argument = false,
    scene = false
  ): Access {
    const thiz = new Access();
    thiz.isReadable = readable;
    thiz.isWritable = writable;
    thiz.isNotifiable = notifiable;
    thiz.isArgument = argument;
    thiz.isScene = scene;
    return thiz;
  }

  static create(access: Array<string>): Access {
    const thiz = new Access();

    for (const v of access) {
      switch (v) {
        case 'read':
          thiz.isReadable = true;
          break;

        case 'write':
          thiz.isWritable = true;
          break;

        case 'notify':
          thiz.isNotifiable = true;
          break;

        case 'argument':
          thiz.isArgument = true;
          break;

        case 'scene':
          thiz.isScene = true;
          break;
      }
    }

    return thiz;
  }

  toList(): Array<string> {
    const array = [];

    if (this.isReadable) {
      array.push('read');
    }

    if (this.isWritable) {
      array.push('write');
    }

    if (this.isNotifiable) {
      array.push('notify');
    }

    if (this.isArgument) {
      array.push('argument');
    }

    if (this.isScene) {
      array.push('scene');
    }

    return array;
  }

  toString(): string {
    const array = [];

    if (this.isReadable) {
      array.push('R');
    }

    if (this.isWritable) {
      array.push('W');
    }

    if (this.isNotifiable) {
      array.push('N');
    }

    if (this.isArgument) {
      array.push('A');
    }

    if (this.isScene) {
      array.push('S');
    }

    return array.join(' ');
  }

  toZhCNList(): string[] {
    const array = [];

    if (this.isReadable) {
      array.push('可读');
    }

    if (this.isWritable) {
      array.push('可写');
    }

    if (this.isNotifiable) {
      array.push('可通知');
    }

    if (this.isArgument) {
      array.push('参数');
    }

    if (this.isScene) {
      array.push('场景');
    }

    return array;
  }

  toListOptions(): any[] {
    const array = [];
    if (this.isReadable) {
      array.push({ key: 'read', value: '可读' });
    }

    if (this.isWritable) {
      array.push({ key: 'write', value: '可写' });
    }

    if (this.isNotifiable) {
      array.push({ key: 'notify', value: '可通知' });
    }

    if (this.isArgument) {
      array.push({ key: 'argument', value: '参数' });
    }

    if (this.isScene) {
      array.push({ key: 'scene', value: '场景' });
    }

    return array;
  }
}
