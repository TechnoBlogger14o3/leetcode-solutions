class Solution {
    public int flipLights(int n, int presses) {
        if (presses == 0) return 1;
        if (n == 0) return 0;
        if (n == 1) return Math.min(presses, 1) + 1;
        if (n == 2) return Math.min(presses, 2) + 1;
        return presses == 1 ? 4 : (presses == 2 ? 6 : 8);
    }
}