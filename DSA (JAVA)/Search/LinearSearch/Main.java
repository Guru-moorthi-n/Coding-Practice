// Time Complexity = O(n)

public class Main {
    public static int linearSearch(int[] nums, int target){
        int steps = 0;

        for(int i=0; i<nums.length; i++){
            steps++;
            if(nums[i] ==  target){
                System.out.println("Steps taken by Linear Search: " +steps);
                return i;
            }
        }
        System.out.println("Steps taken by Linear Search: " +steps);
        return -1;
    }
    
    public static void main(String[] args) {
        int nums[] = {1,2,3,4,5,6,7,8,9,10,11,12,13};
        int target = 11;

        int result = linearSearch(nums, target);
        
        if(result != -1){
            System.out.println("Element found at Index: "+ result);
        }
        else{
            System.out.println("Element not found.");
        }
    }
}