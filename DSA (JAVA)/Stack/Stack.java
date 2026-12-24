public class Stack {
    private int arr[] = new int[5];
    int top;
    int size;

    public Stack(){
        size = arr.length;
        top = -1;
    }

    public void push(int data){
        if(top<size){
            arr[++top] = data;
        }
        else{
            System.out.println("Stack Overflow error: inserting at index: "+top);
        }
    }

    public int pop(){
        if(top>-1){
            return arr[top--];
        }
        else{
            System.out.println("Stack Underflow error");
        }
        return 0;
    }

    public int peek(){
        if(top>-1){
            return arr[top];
        }
        return 0;
    }

    public void printStack(){
        for(int n: arr){
            System.out.print(n + " ");
        }
        System.out.println();
    }
}
