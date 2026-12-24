public class Main{
    public static void main(String[] args) {
        Stack nums = new Stack();

        nums.push(5);
        nums.push(6);
        System.out.println("Poped Item: " + nums.pop());
        nums.push(8);
        nums.push(4);
        nums.push(3); 
        nums.push(2);
        System.out.println("Last item inserted: " + nums.peek());

        nums.printStack();
    }
}

//Output:
// Poped Item: 6
// Last item inserted: 2
// 5 8 4 3 2  