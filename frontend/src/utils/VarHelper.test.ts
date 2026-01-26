import VarHelper, { EMPTY_LINEUP } from './VarHelper';

const mockElements = require('../db/mock.json').elements;


describe('VarHelper', () => {
  describe('fillPicks', () => {

    it('should return EMPTY_LINEUP when picks array is empty', () => {
      const result = VarHelper.fillPicks([], mockElements);
      expect(result).toEqual(EMPTY_LINEUP);
    });

    it('should return picks with element_type when picks length is 15 or more', () => {
      const fullPicks = Array(15).fill(null).map((_, index) => ({
        element: index + 1,
        position: index + 1,
        multiplier: index < 11 ? 1 : 0,
        is_captain: false,
        is_vice_captain: false,
      }));
      const result = VarHelper.fillPicks(fullPicks, mockElements);
      expect(result).toHaveLength(15);
      expect(result[0].element_type).toBeDefined();
    });

    it('should fill missing picks to complete a 15-player lineup', () => {
      const partialPicks = [
        { element: 1, position: 1, multiplier: 1, is_captain: false, is_vice_captain: false },
        { element: 2, position: 2, multiplier: 1, is_captain: false, is_vice_captain: false },
        { element: 4, position: 6, multiplier: 1, is_captain: false, is_vice_captain: false },
      ];
      const result = VarHelper.fillPicks(partialPicks, mockElements);
      expect(result).toHaveLength(15);
      expect(result.filter(p => p.multiplier === 1)).toHaveLength(11);
      expect(result.filter(p => p.multiplier === 0)).toHaveLength(4);
    });

    it('should adjust substitutes if more than 4 are provided', () => {
      const fullPicks = [
        { element: 1, position: 1, multiplier: 1, is_captain: false, is_vice_captain: false },
        { element: 2, position: 2, multiplier: 1, is_captain: false, is_vice_captain: false },
        { element: 3, position: 3, multiplier: 0, is_captain: false, is_vice_captain: false },
        { element: 4, position: 4, multiplier: 0, is_captain: false, is_vice_captain: false },
        { element: 5, position: 5, multiplier: 0, is_captain: false, is_vice_captain: false },
        { element: 6, position: 6, multiplier: 0, is_captain: false, is_vice_captain: false },
        { element: 7, position: 7, multiplier: 0, is_captain: false, is_vice_captain: false },
      ];
      const result = VarHelper.fillPicks(fullPicks, mockElements);
      expect(result).toHaveLength(15);
      expect(result.filter(p => p.multiplier === 1)).toHaveLength(11);
      expect(result.filter(p => p.multiplier === 0)).toHaveLength(4);
    });

    it('should maintain the correct formation (1-4-4-2) for active players', () => {
      const partialPicks = [
        { element: 1, position: 1, multiplier: 1, is_captain: false, is_vice_captain: false }, // GK
        { element: 2, position: 2, multiplier: 1, is_captain: false, is_vice_captain: false }, // DEF
        { element: 4, position: 6, multiplier: 1, is_captain: false, is_vice_captain: false }, // MID
        { element: 6, position: 10, multiplier: 1, is_captain: false, is_vice_captain: false }, // FWD
      ];
      const result = VarHelper.fillPicks(partialPicks, mockElements);
      const activePlayers = result.filter(p => p.multiplier === 1);
      expect(activePlayers.filter(p => p.element_type === 1)).toHaveLength(1);
      expect(activePlayers.filter(p => p.element_type === 2)).toHaveLength(4);
      expect(activePlayers.filter(p => p.element_type === 3)).toHaveLength(4);
      expect(activePlayers.filter(p => p.element_type === 4)).toHaveLength(2);
    });

    it('should has 4 substitutes', () => {
      const newPicks = [
        {
          "element": 91,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 1,
          "position": 1
        },
        {
          "element": 18,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 2,
          "position": 2
        },
        {
          "element": 21,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 2,
          "position": 3
        },
        {
          "element": 50,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 2,
          "position": 4
        },
        {
          "element": 56,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 2,
          "position": 5
        },
        {
          "element": 601,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 3,
          "position": 6
        },
        {
          "element": 134,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 3,
          "position": 7
        },
        {
          "element": 349,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 3,
          "position": 8
        },
        {
          "element": 370,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 3,
          "position": 9
        },
        {
          "element": 58,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 4,
          "position": 10
        },
        {
          "element": 321,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 1,
          "element_type": 4,
          "position": 11
        },
        {
          "element": 369,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 0,
          "element_type": 2,
          "position": 12
        },
        {
          "element": 12,
          "is_captain": false,
          "is_vice_captain": false,
          "multiplier": 0,
          "element_type": 3,
          "position": 13
        }
      ]
      const result = VarHelper.fillPicks(newPicks, mockElements);
      const substitutes = result.filter(p => p.multiplier === 0);
      expect(substitutes).toHaveLength(4);
    });
  });

  describe('mapElementsToPicks', () => {
    it('should map exactly 15 elements correctly', () => {
      const elements = [
        { id: 1, element_type: 1 }, { id: 2, element_type: 1 },
        { id: 3, element_type: 2 }, { id: 4, element_type: 2 }, { id: 5, element_type: 2 }, { id: 6, element_type: 2 }, { id: 7, element_type: 2 },
        { id: 8, element_type: 3 }, { id: 9, element_type: 3 }, { id: 10, element_type: 3 }, { id: 11, element_type: 3 },
        { id: 12, element_type: 4 }, { id: 13, element_type: 4 }, { id: 14, element_type: 4 }, { id: 15, element_type: 4 }
      ];
      const result = VarHelper.mapElementsToPicks(elements);

      expect(result).toHaveLength(15);
      expect(result.filter(pick => pick.multiplier === 1)).toHaveLength(11);
      expect(result.filter(pick => pick.multiplier === 0)).toHaveLength(4);
      expect(result.every(pick => pick.element_type >= 1 && pick.element_type <= 4)).toBe(true);
    });

    it('should handle less than 15 elements', () => {
      const elements = [
        { id: 1, element_type: 1 }, { id: 2, element_type: 2 },
        { id: 3, element_type: 3 }, { id: 4, element_type: 4 }
      ];
      const result = VarHelper.mapElementsToPicks(elements);

      expect(result).toHaveLength(4);
      expect(result.every(pick => pick.multiplier === 1)).toBe(true);
    });

    it('should handle more than 15 elements', () => {
      const elements = Array(20).fill(null).map((_, index) => ({
        id: index + 1,
        element_type: (index % 4) + 1
      }));
      const result = VarHelper.mapElementsToPicks(elements);

      expect(result).toHaveLength(20);
      expect(result.filter(pick => pick.multiplier === 1)).toHaveLength(11);
      expect(result.filter(pick => pick.multiplier === 0)).toHaveLength(9);
    });

    it('should ensure at least one player of each element_type in the starting 11', () => {
      const elements = [
        { id: 1, element_type: 1 }, { id: 2, element_type: 1 },
        { id: 3, element_type: 2 }, { id: 4, element_type: 2 }, { id: 5, element_type: 2 }, { id: 6, element_type: 2 }, { id: 7, element_type: 2 },
        { id: 8, element_type: 3 }, { id: 9, element_type: 3 }, { id: 10, element_type: 3 }, { id: 11, element_type: 3 },
        { id: 12, element_type: 4 }, { id: 13, element_type: 4 }, { id: 14, element_type: 4 }, { id: 15, element_type: 4 }
      ];
      const result = VarHelper.mapElementsToPicks(elements);

      const starting11 = result.filter(pick => pick.multiplier === 1);
      const elementTypesInStarting11 = new Set(starting11.map(pick => pick.element_type));
      expect(elementTypesInStarting11.size).toBe(4);
    });

  });
});
