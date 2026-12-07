import { Item, GildedRose } from '@/gilded-rose';

describe('Conjured item behavior', () => {
  function nextDay(item: Item): Item {
    const gildedRose = new GildedRose([item]);
    gildedRose.updateQuality();
    return gildedRose.items[0];
  }

  function runDays(item: Item, days: number): Item {
    const gildedRose = new GildedRose([item]);
    for (let i = 0; i < days; i++) {
      gildedRose.updateQuality();
    }
    return gildedRose.items[0];
  }

  it('degrades twice as fast as a normal item', () => {
    const conjured = nextDay(new Item('Conjured Mana Cake', 3, 6));
    const normal = nextDay(new Item('+5 Dexterity Vest', 3, 6));
    expect(conjured.quality).toBe(4);
    expect(normal.quality).toBe(5);
    expect(conjured.sellIn).toBe(2);
  });

  it('degrades four points in a day once sellIn has passed', () => {
    const item = nextDay(new Item('Conjured Mana Cake', 0, 10));
    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(6);
  });

  it('never lets quality drop below 0', () => {
    expect(nextDay(new Item('Conjured Mana Cake', 5, 1)).quality).toBe(0);
    expect(nextDay(new Item('Conjured Mana Cake', 0, 1)).quality).toBe(0);
  });

  it('applies to any item whose name starts with Conjured', () => {
    const item = nextDay(new Item('Conjured Cupcake', 10, 10));
    expect(item.quality).toBe(8);
  });

  it('matches the expected state after 3 days', () => {
    const item = runDays(new Item('Conjured Mana Cake', 3, 6), 3);
    expect(item.sellIn).toBe(0);
    expect(item.quality).toBe(0);
  });
});
