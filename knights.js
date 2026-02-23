const length = 7;

function knightMoves(start, end) {
    const q = [[start, [start]]];
    const visited = Array.from({ length }, () => Array(length).fill(false));
    visited[start[0]][start[1]] = true;
    
    const moves = [
        [2, 1], [2, -1], [-2, 1], [-2, -1],
        [1, 2], [1, -2], [-1, 2], [-1, -2]
    ];

    while (q.length) {
        const [current, path] = q.shift();

        if (current[0] === end[0] && current[1] === end[1]) {
            console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
            path.forEach(move => console.log(move));
            return path;
        }

        for (const [dx, dy] of moves) {
            const newX = current[0] + dx;
            const newY = current[1] + dy;

            if (newX >= 0 && newX < length && newY >= 0 && newY < length && !visited[newX][newY]) {
                visited[newX][newY] = true;
                q.push([[newX, newY], [...path, [newX, newY]]]);
            }
        }
    }
    
};

knightMoves([3,3],[4,3]);

export default knightMoves;