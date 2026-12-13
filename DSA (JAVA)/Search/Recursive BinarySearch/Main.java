// Time Complexity = O(log n)

public class Main {
    public static int recursiveBinarySearch(int[] nums, int target, int left, int right) {
        if (left <= right) {
            int mid = (left+right) / 2;

            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                return recursiveBinarySearch(nums, target, mid+1, right);
            } else {
                return recursiveBinarySearch(nums, target, left, mid-1);
            }
        }
        return -1;
    }

    public static void main(String[] args) {

        int nums[] = {1,2,3,4,5,6,7,8,9,10,11,12,13 };
        int target = 9;

        int result = recursiveBinarySearch(nums, target, 0, nums.length - 1);

        if (result != -1) {
            System.out.println("Element found at Index: " +result);
        } else {
            System.out.println("Element not found.");
        }
    }
}