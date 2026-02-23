import knightMoves from './knights.js';

test('Knight moves method', () => {
    expect(knightMoves([3, 3], [4, 3]).length-1).toBe(3);
});