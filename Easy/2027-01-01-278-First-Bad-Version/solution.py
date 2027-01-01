# The API isBadVersion is already defined for you.
# You should not implement it, but instead, you should call it.

def firstBadVersion(n: int) -> int:
    left, right = 1, n
    while left < right:
        mid = left + (right - left) // 2
        if isBadVersion(mid):
            right = mid
        else:
            left = mid + 1
    return left