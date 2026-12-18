
window.addEventListener("DOMContentLoaded", () => {
    const inputs = [
        document.getElementById("scrambleMoves"),
        document.getElementById("solutionMoves")
    ].filter(Boolean);

    const validMove = /^[UDRLFB](?:'|2)?$/;

    let moveQueue = [];
    let isProcessing = false;

    async function processQueue() {
        if (isProcessing) return;

        isProcessing = true;

        while (moveQueue.length > 0) {
            const move = moveQueue.shift();
            await window.animateMove(move);
        }

        isProcessing = false;
    }

    inputs.forEach(input => {
        input.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;

            e.preventDefault();

            const moves = input.value.trim().toUpperCase().split(/\s+/);

            if (!input.value.trim()) return;

            const invalid = moves.filter(move => !validMove.test(move));

            if (invalid.length > 0) return;

            moveQueue.push(...moves);

            input.value = "";

            processQueue();
        });
    });
});
