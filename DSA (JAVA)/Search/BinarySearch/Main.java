public class Main {
    public static int binarySearch(int[] nums, int target){
        int left = 0;
        int right = nums.length-1;

        int steps = 0;

        while(left <= right){
            steps++;
            int mid = (left+right) / 2;

            if(nums[mid] == target){
                System.out.println("Steps taken by Binary Search: " +steps);
                return mid;
            }
            else if(nums[mid] < target){
                left = mid+1;
            }
            else{
                right = mid-1;
            }
        }
        System.out.println("Steps taken by Binary Search: " +steps);
        return -1;
    }

    public static void main(String[] args) {
        int nums[] = {1,2,3,4,5,6,7,8,9,10,11,12,13};
        int target = 11;

        int result = binarySearch(nums, target);
        
        if(result != -1){
            System.out.println("Element found at Index: "+ result);
        }
        else{
            System.out.println("Element not found.");
        }
    }
}