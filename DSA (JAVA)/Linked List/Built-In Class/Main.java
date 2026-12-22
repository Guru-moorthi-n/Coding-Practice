import java.util.LinkedList;

public class Main{
    public static void main(String[] args) {
        LinkedList<Integer> nums = new LinkedList<>();

        nums.add(6);
        nums.add(9);

        nums.addFirst(2);

        System.out.println(nums);
        
        System.out.println("Head element : " + nums.peek());
        System.out.println("Index of 6 is: " + nums.indexOf(6));
        System.out.println("Element at Index 2 is: " + nums.get(2));   
    }
}