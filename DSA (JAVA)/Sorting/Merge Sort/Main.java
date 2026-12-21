public class Main{
    public static void mergeSort(int[] arr, int l, int r){
        if(l<r){
            int mid = (l+r)/2;

            mergeSort(arr, l, mid);
            mergeSort(arr, mid+1, r);

            merge(arr, l, mid, r);
        }
    }

    public static void merge(int[] arr, int l, int mid, int r){
        int s1 = mid - l + 1;
        int s2 = r - mid;

        int lArr[] = new int[s1];
        int rArr[] = new int[s2];

        // Copying values
        for(int x=0; x<s1; x++){
            lArr[x] = arr[l+x];
        }

        for(int y=0; y<s2; y++){
            rArr[y] = arr[mid+1+y];
        }

        // Merging based on condition
        int i=0, j=0, k=l;
        
        while(i<s1 && j<s2){
            if(lArr[i] <= rArr[j]){
                arr[k] = lArr[i];
                i++;
            }
            else{
                arr[k] = rArr[j];
                j++;
            }
            k++;
        }

        //Merging for last values that remaining
        while(i<s1){
            arr[k] =lArr[i];
            i++;
            k++;
        }
        
        while(j<s2){
            arr[k] = rArr[j];
            j++;
            k++;
        }
    }

    public static void main(String[] args) {
        int[] arr = {8,5,9,1,6,7};
        
        System.out.println("Before Sorting:");
        for(int n: arr){
            System.out.print(n + " ");
        }
        System.out.println();

        mergeSort(arr, 0, arr.length-1);
        
        System.out.println("After Sorting:");
        for(int n: arr){
            System.out.print(n + " ");
        }
    }
}