import { DemoComponent } from './demo.component';

describe('DemoComponent', () => {
  let component: DemoComponent;

  beforeEach(() => {
    component = new DemoComponent();
  });

  describe('Component Initialization', () => {
    it('should create component with default values', () => {
      expect(component).toBeTruthy();
      expect(component.title).toBe('Demo Component');
      expect(component.message).toBe('Welcome to the demo section!');
      expect(component.counter).toBe(0);
      expect(component.items).toEqual(['Item 1', 'Item 2', 'Item 3']);
      expect(component.newItem).toBe('');
      expect(component.showDetails).toBe(false);
    });
  });

  describe('Counter Operations', () => {
    it('should increment counter when increment is called', () => {
      const initialValue = component.counter;
      
      component.increment();
      
      expect(component.counter).toBe(initialValue + 1);
    });

    it('should increment counter multiple times correctly', () => {
      component.counter = 5;
      
      component.increment();
      component.increment();
      
      expect(component.counter).toBe(7);
    });

    it('should decrement counter when decrement is called', () => {
      component.counter = 5;
      
      component.decrement();
      
      expect(component.counter).toBe(4);
    });

    it('should decrement counter to negative values', () => {
      component.counter = 1;
      
      component.decrement();
      component.decrement();
      
      expect(component.counter).toBe(-1);
    });

    it('should reset counter to zero when reset is called', () => {
      component.counter = 42;
      
      component.reset();
      
      expect(component.counter).toBe(0);
    });

    it('should reset counter from negative value to zero', () => {
      component.counter = -10;
      
      component.reset();
      
      expect(component.counter).toBe(0);
    });
  });

  describe('Item Management', () => {
    beforeEach(() => {
      component.items = ['Item 1', 'Item 2', 'Item 3'];
    });

    it('should add new item when addItem is called with valid input', () => {
      component.newItem = 'New Test Item';
      const initialLength = component.items.length;
      
      component.addItem();
      
      expect(component.items.length).toBe(initialLength + 1);
      expect(component.items).toContain('New Test Item');
      expect(component.newItem).toBe('');
    });

    it('should add item with trimmed whitespace', () => {
      component.newItem = '  Trimmed Item  ';
      
      component.addItem();
      
      expect(component.items).toContain('Trimmed Item');
      expect(component.newItem).toBe('');
    });

    it('should not add item when newItem is empty string', () => {
      component.newItem = '';
      const initialLength = component.items.length;
      const initialItems = [...component.items];
      
      component.addItem();
      
      expect(component.items.length).toBe(initialLength);
      expect(component.items).toEqual(initialItems);
      expect(component.newItem).toBe('');
    });

    it('should not add item when newItem contains only whitespace', () => {
      component.newItem = '   ';
      const initialLength = component.items.length;
      const initialItems = [...component.items];
      
      component.addItem();
      
      expect(component.items.length).toBe(initialLength);
      expect(component.items).toEqual(initialItems);
      expect(component.newItem).toBe('   '); // newItem is not cleared when only whitespace
    });

    it('should not add item when newItem is null after trim', () => {
      component.newItem = '\t\n\r ';
      const initialLength = component.items.length;
      
      component.addItem();
      
      expect(component.items.length).toBe(initialLength);
      expect(component.newItem).toBe('\t\n\r '); // newItem is not cleared when only whitespace
    });

    it('should remove item at specified index', () => {
      const initialLength = component.items.length;
      const itemToRemove = component.items[1];
      
      component.removeItem(1);
      
      expect(component.items.length).toBe(initialLength - 1);
      expect(component.items).not.toContain(itemToRemove);
    });

    it('should remove first item when index is 0', () => {
      const firstItem = component.items[0];
      const secondItem = component.items[1];
      
      component.removeItem(0);
      
      expect(component.items[0]).toBe(secondItem);
      expect(component.items).not.toContain(firstItem);
    });

    it('should remove last item when index is last position', () => {
      const lastIndex = component.items.length - 1;
      const lastItem = component.items[lastIndex];
      
      component.removeItem(lastIndex);
      
      expect(component.items).not.toContain(lastItem);
      expect(component.items.length).toBe(2);
    });

    it('should handle removal from single item array', () => {
      component.items = ['Only Item'];
      
      component.removeItem(0);
      
      expect(component.items.length).toBe(0);
      expect(component.items).toEqual([]);
    });
  });

  describe('Toggle Details Functionality', () => {
    it('should toggle showDetails from false to true', () => {
      component.showDetails = false;
      
      component.toggleDetails();
      
      expect(component.showDetails).toBe(true);
    });

    it('should toggle showDetails from true to false', () => {
      component.showDetails = true;
      
      component.toggleDetails();
      
      expect(component.showDetails).toBe(false);
    });

    it('should toggle showDetails multiple times correctly', () => {
      component.showDetails = false;
      
      component.toggleDetails();
      expect(component.showDetails).toBe(true);
      
      component.toggleDetails();
      expect(component.showDetails).toBe(false);
      
      component.toggleDetails();
      expect(component.showDetails).toBe(true);
    });
  });

  describe('Time Functionality', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should return current time as localized string', () => {
      const mockDate = new Date('2023-10-08T14:30:45');
      jest.setSystemTime(mockDate);
      
      const result = component.getCurrentTime();
      
      expect(result).toBe(mockDate.toLocaleTimeString());
    });

    it('should return different times when called at different moments', () => {
      const mockDate1 = new Date('2023-10-08T14:30:45');
      const mockDate2 = new Date('2023-10-08T15:45:30');
      
      jest.setSystemTime(mockDate1);
      const time1 = component.getCurrentTime();
      
      jest.setSystemTime(mockDate2);
      const time2 = component.getCurrentTime();
      
      expect(time1).not.toBe(time2);
      expect(time1).toBe(mockDate1.toLocaleTimeString());
      expect(time2).toBe(mockDate2.toLocaleTimeString());
    });

    it('should handle edge case times correctly', () => {
      const midnightDate = new Date('2023-10-08T00:00:00');
      jest.setSystemTime(midnightDate);
      
      const result = component.getCurrentTime();
      
      expect(result).toBe(midnightDate.toLocaleTimeString());
    });
  });

  describe('Mathematical Operations', () => {
    describe('add method', () => {
      it('should return 4 when adding 2 + 2', () => {
        const result = component.add();
        
        expect(result).toBe(4);
      });

      it('should consistently return same result', () => {
        const result1 = component.add();
        const result2 = component.add();
        
        expect(result1).toBe(result2);
        expect(result1).toBe(4);
      });
    });

    describe('multiply method', () => {
      it('should return 6 when multiplying 2 * 3', () => {
        const result = component.multiply();
        
        expect(result).toBe(6);
      });

      it('should consistently return same result', () => {
        const result1 = component.multiply();
        const result2 = component.multiply();
        
        expect(result1).toBe(result2);
        expect(result1).toBe(6);
      });
    });

    describe('subtract method', () => {
      it('should return 2 when subtracting 5 - 3', () => {
        const result = component.subtract();
        
        expect(result).toBe(2);
      });

      it('should consistently return same result', () => {
        const result1 = component.subtract();
        const result2 = component.subtract();
        
        expect(result1).toBe(result2);
        expect(result1).toBe(2);
      });
    });
  });

  describe('Edge Cases and State Combinations', () => {
    it('should handle empty items array correctly', () => {
      component.items = [];
      
      component.removeItem(0); // Should not throw error
      
      expect(component.items).toEqual([]);
    });

    it('should maintain component state integrity during complex operations', () => {
      // Perform multiple operations
      component.increment();
      component.addItem(); // Should not add empty item
      component.toggleDetails();
      component.decrement();
      component.newItem = 'Test Item';
      component.addItem();
      component.toggleDetails();
      
      // Verify final state
      expect(component.counter).toBe(0);
      expect(component.items).toContain('Test Item');
      expect(component.showDetails).toBe(false);
      expect(component.newItem).toBe('');
    });

    it('should handle rapid successive operations correctly', () => {
      // Rapid increments
      for (let i = 0; i < 10; i++) {
        component.increment();
      }
      expect(component.counter).toBe(10);
      
      // Rapid decrements
      for (let i = 0; i < 5; i++) {
        component.decrement();
      }
      expect(component.counter).toBe(5);
      
      // Multiple toggles
      const initialShowDetails = component.showDetails;
      component.toggleDetails();
      component.toggleDetails();
      expect(component.showDetails).toBe(initialShowDetails);
    });

    it('should handle item operations with special characters', () => {
      component.newItem = '!@#$%^&*()_+-=[]{}|;:,.<>?';
      
      component.addItem();
      
      expect(component.items).toContain('!@#$%^&*()_+-=[]{}|;:,.<>?');
    });

    it('should handle unicode and emoji characters in items', () => {
      component.newItem = 'Unicode: αβγ Emoji: 🚀🎉✨';
      
      component.addItem();
      
      expect(component.items).toContain('Unicode: αβγ Emoji: 🚀🎉✨');
    });

    it('should maintain array integrity after multiple add/remove operations', () => {
      const initialCount = component.items.length;
      
      // Add items
      component.newItem = 'Item A';
      component.addItem();
      component.newItem = 'Item B';
      component.addItem();
      
      // Remove items
      component.removeItem(0);
      component.removeItem(0);
      
      expect(component.items.length).toBe(initialCount);
    });
  });

  describe('Method Isolation and Pure Function Testing', () => {
    it('should not affect other properties when calling mathematical methods', () => {
      const originalCounter = component.counter;
      const originalItems = [...component.items];
      const originalShowDetails = component.showDetails;
      
      component.add();
      component.multiply();
      component.subtract();
      
      expect(component.counter).toBe(originalCounter);
      expect(component.items).toEqual(originalItems);
      expect(component.showDetails).toBe(originalShowDetails);
    });

    it('should not mutate component state during getCurrentTime calls', () => {
      const originalState = {
        counter: component.counter,
        items: [...component.items],
        showDetails: component.showDetails,
        newItem: component.newItem
      };
      
      component.getCurrentTime();
      
      expect(component.counter).toBe(originalState.counter);
      expect(component.items).toEqual(originalState.items);
      expect(component.showDetails).toBe(originalState.showDetails);
      expect(component.newItem).toBe(originalState.newItem);
    });
  });

  describe('Property Boundary Testing', () => {
    it('should handle very large counter values', () => {
      component.counter = Number.MAX_SAFE_INTEGER - 1;
      
      component.increment();
      
      expect(component.counter).toBe(Number.MAX_SAFE_INTEGER);
    });

    it('should handle very small counter values', () => {
      component.counter = Number.MIN_SAFE_INTEGER + 1;
      
      component.decrement();
      
      expect(component.counter).toBe(Number.MIN_SAFE_INTEGER);
    });

    it('should handle very long item names', () => {
      const longItem = 'a'.repeat(1000);
      component.newItem = longItem;
      
      component.addItem();
      
      expect(component.items).toContain(longItem);
    });

    it('should handle large numbers of items', () => {
      component.items = [];
      
      // Add many items
      for (let i = 0; i < 100; i++) {
        component.newItem = `Item ${i}`;
        component.addItem();
      }
      
      expect(component.items.length).toBe(100);
      expect(component.items[0]).toBe('Item 0');
      expect(component.items[99]).toBe('Item 99');
    });
  });

  describe('Component Behavior Consistency', () => {
    it('should maintain expected behavior after reset operations', () => {
      // Modify state
      component.counter = 100;
      component.items = ['Modified Item'];
      component.showDetails = true;
      component.newItem = 'Pending Item';
      
      // Reset counter only
      component.reset();
      
      // Verify only counter was reset
      expect(component.counter).toBe(0);
      expect(component.items).toEqual(['Modified Item']);
      expect(component.showDetails).toBe(true);
      expect(component.newItem).toBe('Pending Item');
    });

    it('should handle concurrent-like operations correctly', () => {
      // Simulate rapid user interactions
      component.increment();
      component.newItem = 'Quick Item';
      component.toggleDetails();
      component.addItem();
      component.decrement();
      component.removeItem(component.items.length - 1);
      component.toggleDetails();
      
      // Verify final consistent state
      expect(component.counter).toBe(0);
      expect(component.showDetails).toBe(false);
      expect(component.newItem).toBe('');
    });
  });
});