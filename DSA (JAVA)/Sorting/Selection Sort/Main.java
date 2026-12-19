public class Main{
    public static void main(String[] args) {
        int nums[] = {6,5,2,8,3,7};
        int size = nums.length;

        System.out.println("Before Sorting:");
        for(int n: nums){
            System.out.print(n + " ");
        }

        int temp = 0;
        for(int i=0; i<size-1; i++){  // the size-1 is because we can skip the last iteration for the last element (already sorted).
            int minInd = i;

            for(int j=i+1; j<size; j++){  //This inner loop finds minimum value index on unsorted side for every iteration.
                if(nums[minInd] > nums[j]){
                    minInd = j;
                }
            }

            //Swapping the minimun value with the first element of unsorted side.
            temp = nums[minInd];
            nums[minInd] = nums[i];
            nums[i] = temp;
        }

        System.out.println();
        System.out.println("After Sorting:");
        for(int n: nums){
            System.out.print(n + " ");
        }
    }
}