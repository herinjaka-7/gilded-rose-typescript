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
const CONJURED = 'Conjured';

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
      if (item.name === AGED_BRIE) {
        this.updateAgedBrie(item);
      } else if (item.name === BACKSTAGE_PASSES) {
        this.updateBackstagePasses(item);
      } else if (item.name.indexOf(CONJURED) === 0) {
        this.updateConjuredItem(item);
      } else {
        this.updateNormalItem(item);
      }
    }

    return this.items;
  }

  private updateNormalItem(item: Item) {
    this.decreaseQuality(item);
    item.sellIn = item.sellIn - 1;
    if (item.sellIn < 0) {
      this.decreaseQuality(item);
    }
  }

  private updateAgedBrie(item: Item) {
    this.increaseQuality(item);
    item.sellIn = item.sellIn - 1;
    if (item.sellIn < 0) {
      this.increaseQuality(item);
    }
  }

  private updateBackstagePasses(item: Item) {
    this.increaseQuality(item);
    if (item.sellIn < 11) {
      this.increaseQuality(item);
    }
    if (item.sellIn < 6) {
      this.increaseQuality(item);
    }
    item.sellIn = item.sellIn - 1;
    if (item.sellIn < 0) {
      item.quality = 0;
    }
  }

  private updateConjuredItem(item: Item) {
    this.decreaseQuality(item);
    this.decreaseQuality(item);
    item.sellIn = item.sellIn - 1;
    if (item.sellIn < 0) {
      this.decreaseQuality(item);
      this.decreaseQuality(item);
    }
  }

  private decreaseQuality(item: Item) {
    if (item.quality > 0) {
      item.quality = item.quality - 1;
    }
  }

  private increaseQuality(item: Item) {
    if (item.quality < 50) {
      item.quality = item.quality + 1;
    }
  }
}
