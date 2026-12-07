import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose characterization', () => {
  function nextDay(item: Item): Item {
    const gildedRose = new GildedRose([item]);
    gildedRose.updateQuality();
    return gildedRose.items[0];
  }

  function runDays(items: Item[], days: number): Item[] {
    const gildedRose = new GildedRose(items);
    for (let i = 0; i < days; i++) {
      gildedRose.updateQuality();
    }
    return gildedRose.items;
  }

  describe('normal items', () => {
    it('decreases quality by 1 and sellIn by 1 each day', () => {
      const item = nextDay(new Item('+5 Dexterity Vest', 10, 20));
      expect(item.sellIn).toBe(9);
      expect(item.quality).toBe(19);
    });

    it('never lets quality drop below 0', () => {
      expect(nextDay(new Item('Elixir of the Mongoose', 5, 0)).quality).toBe(0);
      expect(nextDay(new Item('Elixir of the Mongoose', -1, 1)).quality).toBe(0);
    });

    it('degrades twice as fast once sellIn has passed', () => {
      const item = nextDay(new Item('+5 Dexterity Vest', 0, 10));
      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(8);
    });
  });

  describe('Aged Brie', () => {
    it('increases in quality as it ages', () => {
      const item = nextDay(new Item('Aged Brie', 2, 0));
      expect(item.sellIn).toBe(1);
      expect(item.quality).toBe(1);
    });

    it('increases twice as fast once sellIn has passed', () => {
      const item = nextDay(new Item('Aged Brie', 0, 10));
      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(12);
    });

    it('never lets quality rise above 50', () => {
      expect(nextDay(new Item('Aged Brie', 10, 50)).quality).toBe(50);
      expect(nextDay(new Item('Aged Brie', 0, 49)).quality).toBe(50);
    });
  });

  describe('Sulfuras', () => {
    it('never changes quality or sellIn', () => {
      const fresh = nextDay(new Item('Sulfuras, Hand of Ragnaros', 0, 80));
      expect(fresh.sellIn).toBe(0);
      expect(fresh.quality).toBe(80);

      const expired = nextDay(new Item('Sulfuras, Hand of Ragnaros', -1, 80));
      expect(expired.sellIn).toBe(-1);
      expect(expired.quality).toBe(80);
    });
  });

  describe('Backstage passes', () => {
    it('increases quality by 1 when more than 10 days remain', () => {
      const item = nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20));
      expect(item.sellIn).toBe(14);
      expect(item.quality).toBe(21);
    });

    it('increases quality by 2 when 10 days or fewer remain', () => {
      expect(nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20)).quality).toBe(22);
      expect(nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', 6, 20)).quality).toBe(22);
    });

    it('increases quality by 3 when 5 days or fewer remain', () => {
      expect(nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20)).quality).toBe(23);
      expect(nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', 1, 20)).quality).toBe(23);
    });

    it('drops quality to 0 after the concert', () => {
      const concertDay = nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', 0, 49));
      expect(concertDay.sellIn).toBe(-1);
      expect(concertDay.quality).toBe(0);

      const afterConcert = nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', -1, 30));
      expect(afterConcert.quality).toBe(0);
    });

    it('never lets quality rise above 50', () => {
      expect(nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49)).quality).toBe(50);
      expect(nextDay(new Item('Backstage passes to a TAFKAL80ETC concert', 10, 50)).quality).toBe(50);
    });
  });

  describe('multi-day simulation', () => {
    it('matches the expected states after 5 days', () => {
      const items = runDays([
        new Item('+5 Dexterity Vest', 10, 20),
        new Item('Aged Brie', 2, 0),
        new Item('Sulfuras, Hand of Ragnaros', 0, 80),
        new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
        new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
        new Item('Conjured Mana Cake', 3, 6),
      ], 5);

      expect(items.map(i => [i.name, i.sellIn, i.quality])).toEqual([
        ['+5 Dexterity Vest', 5, 15],
        ['Aged Brie', -3, 8],
        ['Sulfuras, Hand of Ragnaros', 0, 80],
        ['Backstage passes to a TAFKAL80ETC concert', 10, 25],
        ['Backstage passes to a TAFKAL80ETC concert', 0, 50],
        ['Conjured Mana Cake', -2, 0],
      ]);
    });
  });
});
