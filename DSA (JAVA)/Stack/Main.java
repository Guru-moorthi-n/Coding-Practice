public class Main{
    public static void main(String[] args) {
        Stack nums = new Stack();

        nums.push(5);
        nums.push(6);
        // nums.pop();
        nums.push(8);
        nums.push(4);
        nums.push(3); 
        nums.push(2); 

        nums.printStack();
    }
}

//Output:
// Stack Overflow error: inserting at index: 5
// 5 6 8 4 3 