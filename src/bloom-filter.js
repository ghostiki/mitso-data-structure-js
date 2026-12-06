// Hash formulas compatible with the assignment's reference values:
// https://github.com/trekhleb/javascript-algorithms/blob/master/src/data-structures/bloom-filter/BloomFilter.js
export default class BloomFilter {
  constructor(size = 100) {
    if (!Number.isSafeInteger(size) || size <= 0) {
      throw new RangeError('Filter size must be a positive integer');
    }
    this.size = size;
    this.storage = this.createStore(size);
  }

  insert(item) {
    for (const index of this.getHashValues(item)) {
      this.storage.setValue(index);
    }
  }

  mayContain(item) {
    return this.getHashValues(item).every(index => this.storage.getValue(index));
  }

  createStore(size) {
    const bytes = new Uint8Array(Math.ceil(size / 8));
    return {
      getValue(index) {
        const mask = 1 << (index % 8);
        return (bytes[Math.floor(index / 8)] & mask) !== 0;
      },
      setValue(index) {
        const mask = 1 << (index % 8);
        bytes[Math.floor(index / 8)] |= mask;
      },
    };
  }

  hash1(item) {
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash = Math.abs((Math.imul(hash, 33) + item.charCodeAt(i)) | 0);
    }
    return hash % this.size;
  }

  hash2(item) {
    let hash = 5381;
    for (let i = 0; i < item.length; i++) {
      hash = (hash << 5) + hash + item.charCodeAt(i);
    }
    return Math.abs(hash % this.size);
  }

  hash3(item) {
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash = (Math.imul(hash, 31) + item.charCodeAt(i)) | 0;
    }
    return Math.abs(hash % this.size);
  }

  getHashValues(item) {
    return [this.hash1(item), this.hash2(item), this.hash3(item)];
  }
}
