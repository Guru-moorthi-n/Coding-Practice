public class Main {
    public static void main(String[] args) {
        int nums[] = {3,6,2,1,5};
        int size = nums.length;

        System.out.println("Before Sorting: ");
        for(int n: nums){
            System.out.print(n + " ");
        }

        for(int i=1; i<size; i++){
            int key = nums[i];
            int j = i-1;

            while(j>=0 && nums[j]>key){
                nums[j+1] = nums[j];
                j--;
            }
            nums[j+1] = key;
        }

        System.out.println();
        System.out.println("After Sorting: ");
        for(int n: nums){
            System.out.print(n + " ");
        }
    }
}