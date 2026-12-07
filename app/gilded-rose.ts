export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (item.name === SULFURAS) {
        continue;
      }

      if (item.name === AGED_BRIE || item.name === BACKSTAGE_PASSES) {
        if (item.quality < 50) {
          item.quality = item.quality + 1;
          if (item.name === BACKSTAGE_PASSES && item.sellIn < 11 && item.quality < 50) {
            item.quality = item.quality + 1;
          }
          if (item.name === BACKSTAGE_PASSES && item.sellIn < 6 && item.quality < 50) {
            item.quality = item.quality + 1;
          }
        }
      } else if (item.quality > 0) {
        item.quality = item.quality - 1;
      }

      item.sellIn = item.sellIn - 1;

      if (item.sellIn < 0) {
        if (item.name === AGED_BRIE) {
          if (item.quality < 50) {
            item.quality = item.quality + 1;
          }
        } else if (item.name === BACKSTAGE_PASSES) {
          item.quality = 0;
        } else if (item.quality > 0) {
          item.quality = item.quality - 1;
        }
      }
    }

    return this.items;
  }
}
